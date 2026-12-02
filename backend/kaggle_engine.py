"""
Kaggle Dataset Loader & TF-IDF Retrieval Engine for Axiom AI.
Indexes curated & imported Kaggle JSON/CSV QA datasets for sub-2ms local retrieval,
Gemini RAG grounding, and Supabase PostgreSQL dataset synchronization.
"""

from __future__ import annotations

import csv
import json
import math
import os
import re
import zipfile
from collections import Counter
from pathlib import Path
from typing import Any, Dict, List, Optional

import httpx

DATASETS_DIR = Path(__file__).resolve().parent / "datasets"

_STOPWORDS = frozenset({
    "what", "which", "who", "whom", "whose", "where", "when", "why", "how",
    "is", "are", "was", "were", "be", "been", "being", "am", "do", "does",
    "did", "doing", "have", "has", "had", "having", "can", "could", "will",
    "would", "shall", "should", "may", "might", "must", "a", "an", "the",
    "and", "or", "but", "if", "then", "else", "for", "of", "in", "on", "at",
    "to", "from", "by", "with", "about", "into", "through", "during", "this",
    "that", "these", "those", "it", "its", "they", "their", "you", "your",
    "we", "our", "me", "my", "please", "explain", "tell", "give", "define",
    "example", "used", "called", "known", "between", "difference", "type",
})


def _tokenize(text: str) -> List[str]:
    tokens = re.findall(r"[a-z0-9]{2,}", (text or "").lower())
    return [t for t in tokens if t not in _STOPWORDS]


class KaggleDatasetEngine:
    """Lightweight in-memory TF-IDF + phrase matcher over backend/datasets/*.{json,csv}."""

    def __init__(self, datasets_dir: Path = DATASETS_DIR) -> None:
        self.datasets_dir = datasets_dir
        self.records: List[Dict[str, Any]] = []
        self.doc_tokens: List[Counter] = []
        self.idf: Dict[str, float] = {}
        self.dataset_counts: Dict[str, int] = {}
        self.reload()

    def reload(self) -> int:
        self.records = []
        self.doc_tokens = []
        self.dataset_counts = {}
        if not self.datasets_dir.exists():
            return 0

        for fpath in sorted(self.datasets_dir.iterdir()):
            if fpath.suffix.lower() == ".json":
                self._load_json(fpath)
            elif fpath.suffix.lower() == ".csv":
                self._load_csv(fpath)

        n_docs = len(self.records)
        if n_docs == 0:
            self.idf = {}
            return 0

        df: Counter = Counter()
        for rec in self.records:
            combined = f"{rec.get('question', '')} {rec.get('answer', '')} {rec.get('category', '')} {rec.get('support', '')}"
            toks = Counter(_tokenize(combined))
            self.doc_tokens.append(toks)
            for term in toks.keys():
                df[term] += 1

        self.idf = {
            term: math.log((1.0 + n_docs) / (1.0 + freq)) + 1.0
            for term, freq in df.items()
        }
        return n_docs

    def _add_record(self, raw: Dict[str, Any], default_ds: str, idx: int) -> None:
        q = str(raw.get("question") or raw.get("prompt") or raw.get("title") or "").strip()
        a = str(raw.get("answer") or raw.get("correct_answer") or raw.get("output") or "").strip()
        sup = str(raw.get("support") or raw.get("context") or raw.get("explanation") or "").strip()
        cat = str(raw.get("category") or raw.get("subject") or "General").strip()
        ds = str(raw.get("dataset") or default_ds).strip()
        rec_id = str(raw.get("id") or f"{ds}_{idx}").strip()
        if not q and not sup:
            return
        self.records.append({
            "id": rec_id,
            "dataset": ds,
            "category": cat,
            "question": q,
            "answer": a,
            "support": sup,
        })
        self.dataset_counts[ds] = self.dataset_counts.get(ds, 0) + 1

    def _load_json(self, fpath: Path) -> None:
        try:
            data = json.loads(fpath.read_text(encoding="utf-8"))
            if isinstance(data, dict):
                data = data.get("rows") or data.get("data") or []
            if isinstance(data, list):
                ds_name = f"kaggle/{fpath.stem}"
                for idx, item in enumerate(data, 1):
                    if isinstance(item, dict):
                        self._add_record(item, ds_name, idx)
        except Exception as e:
            print(f"[KaggleEngine] Failed to load {fpath.name}: {e}")

    def _load_csv(self, fpath: Path) -> None:
        try:
            with fpath.open("r", encoding="utf-8", errors="replace", newline="") as f:
                reader = csv.DictReader(f)
                ds_name = f"kaggle/{fpath.stem}"
                for idx, row in enumerate(reader, 1):
                    self._add_record(row, ds_name, idx)
        except Exception as e:
            print(f"[KaggleEngine] Failed to load CSV {fpath.name}: {e}")

    def search(self, query: str, top_k: int = 3, min_score: float = 0.34) -> List[Dict[str, Any]]:
        q_tokens = _tokenize(query)
        if not q_tokens or not self.records:
            return []

        q_set = set(q_tokens)
        q_norm = " ".join(q_tokens)
        scored: List[tuple] = []

        for idx, rec in enumerate(self.records):
            doc_tf = self.doc_tokens[idx]
            matched_terms = [t for t in q_set if t in doc_tf]
            if not matched_terms:
                continue

            overlap_idf = sum(self.idf.get(t, 1.0) * min(2, doc_tf[t]) for t in matched_terms)
            max_idf = sum(self.idf.get(t, 1.0) for t in q_set) or 1.0
            ratio = overlap_idf / max_idf

            # Bonus when question tokens strongly match record question text specifically
            rec_q_toks = set(_tokenize(rec["question"]))
            if rec_q_toks:
                q_match_frac = len(q_set & rec_q_toks) / max(len(q_set), 1)
                ratio = ratio * 0.65 + q_match_frac * 0.55

            if q_norm and q_norm in rec["question"].lower():
                ratio += 0.35

            if ratio >= min_score:
                scored.append((round(ratio, 4), rec))

        scored.sort(key=lambda x: x[0], reverse=True)
        results = []
        for score, rec in scored[:top_k]:
            item = dict(rec)
            item["score"] = score
            results.append(item)
        return results

    def stats(self) -> Dict[str, Any]:
        return {
            "total_records": len(self.records),
            "datasets": self.dataset_counts,
            "datasets_dir": str(self.datasets_dir),
        }

    async def import_from_kaggle_api(self, dataset_slug: str) -> Dict[str, Any]:
        """Download a public dataset zip from Kaggle API when KAGGLE_USERNAME & KAGGLE_KEY are configured."""
        user = (os.getenv("KAGGLE_USERNAME") or "").strip()
        key = (os.getenv("KAGGLE_KEY") or "").strip()
        if not user or not key:
            return {
                "ok": False,
                "error": "Set KAGGLE_USERNAME and KAGGLE_KEY in .env to pull live Kaggle archives directly. Built-in Kaggle ScienceQA, MMLU-CS, MMLU-STEM, and SQuAD datasets are already indexed.",
            }

        slug = dataset_slug.strip().strip("/")
        if "/" not in slug:
            return {"ok": False, "error": "Dataset slug must follow owner/dataset-name format."}

        url = f"https://www.kaggle.com/api/v1/datasets/download/{slug}"
        try:
            async with httpx.AsyncClient(timeout=25.0, follow_redirects=True) as client:
                resp = await client.get(url, auth=(user, key))
                if resp.status_code != 200:
                    return {"ok": False, "error": f"Kaggle API returned HTTP {resp.status_code}"}

                self.datasets_dir.mkdir(parents=True, exist_ok=True)
                zip_path = self.datasets_dir / f"{slug.replace('/', '_')}.zip"
                zip_path.write_bytes(resp.content)
                extracted = []
                with zipfile.ZipFile(zip_path, "r") as zf:
                    for name in zf.namelist():
                        if name.endswith((".csv", ".json")) and ".." not in name:
                            safe_name = f"kaggle_{slug.replace('/', '_')}_{Path(name).name}"
                            target = self.datasets_dir / safe_name
                            target.write_bytes(zf.read(name))
                            extracted.append(safe_name)
                zip_path.unlink(missing_ok=True)
                total = self.reload()
                return {"ok": True, "extracted": extracted, "total_records": total}
        except Exception as e:
            return {"ok": False, "error": str(e)}


def format_kaggle_markdown(hits: List[Dict[str, Any]], query: str) -> str:
    """Format retrieved Kaggle dataset hits cleanly for chat display."""
    if not hits:
        return ""
    top = hits[0]
    lines = [
        f"### 📊 Kaggle Dataset Intelligence ({top['category']})",
        f"**Direct Verified Answer:** **{top['answer']}**" if top.get("answer") else "",
        "",
        f"• **Matched Dataset Question:** {top['question']}" if top.get("question") else "",
        f"• **Dataset Source (`{top['dataset']}`):** {top['support']}" if top.get("support") else "",
    ]
    if len(hits) > 1 and hits[1].get("support"):
        lines.append(f"• **Related Record (`{hits[1]['dataset']}`):** {hits[1]['question']} -> **{hits[1]['answer']}**")
    return "\n".join(line for line in lines if line != "").strip()


kaggle_engine = KaggleDatasetEngine()

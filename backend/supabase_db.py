"""
Supabase PostgreSQL REST Database Adapter + Local SQLite Mirror for Axiom AI.
Uses async httpx against Supabase PostgREST (/rest/v1/*) when SUPABASE_URL & SUPABASE_KEY
are configured, with seamless SQLite persistence always active so chat history,
study notes, and Kaggle datasets work both connected to Supabase and offline.
"""

from __future__ import annotations

import os
import sqlite3
import time
import urllib.parse
from pathlib import Path
from typing import Any, Dict, List, Optional, Tuple

import httpx

LOCAL_DB_PATH = Path(__file__).resolve().parent / "axiom_local.db"


class SupabaseDatabase:
    """Async Supabase PostgREST client backed by local SQLite persistence."""

    def __init__(self, sqlite_path: Path = LOCAL_DB_PATH) -> None:
        self.sqlite_path = sqlite_path
        self._init_sqlite()

    def _init_sqlite(self) -> None:
        with sqlite3.connect(self.sqlite_path) as conn:
            conn.execute(
                """
                CREATE TABLE IF NOT EXISTS chat_messages (
                    id INTEGER PRIMARY KEY AUTOINCREMENT,
                    session_id TEXT NOT NULL DEFAULT 'default',
                    role TEXT NOT NULL,
                    content TEXT NOT NULL,
                    source TEXT DEFAULT 'Axiom Core',
                    subject TEXT DEFAULT 'General',
                    mode TEXT DEFAULT 'standard',
                    created_at REAL NOT NULL
                )
                """
            )
            conn.execute(
                """
                CREATE TABLE IF NOT EXISTS study_notes (
                    id INTEGER PRIMARY KEY AUTOINCREMENT,
                    session_id TEXT NOT NULL DEFAULT 'default',
                    title TEXT NOT NULL,
                    content TEXT NOT NULL,
                    subject TEXT DEFAULT 'General',
                    created_at REAL NOT NULL
                )
                """
            )
            conn.commit()

    def _is_valid_key(self, raw: Optional[str]) -> str:
        val = (raw or "").strip().strip('"').strip("'")
        if not val or "your_" in val.lower() or "your-" in val.lower() or "•" in val or "••••" in val:
            return ""
        return val

    def resolve_credentials(
        self,
        override_url: Optional[str] = None,
        override_key: Optional[str] = None,
    ) -> Tuple[Optional[str], Optional[str]]:
        url = (override_url or os.getenv("SUPABASE_URL") or "").strip().strip('"').strip("'").rstrip("/")
        key = ""
        for candidate in (
            override_key,
            os.getenv("SUPABASE_SECRET_KEY"),
            os.getenv("SUPABASE_SERVICE_ROLE_KEY"),
            os.getenv("SUPABASE_PUBLISHABLE_KEY"),
            os.getenv("SUPABASE_ANON_KEY"),
            os.getenv("SUPABASE_KEY"),
        ):
            clean = self._is_valid_key(candidate)
            if clean:
                key = clean
                break
        if url.startswith("https://") and key and "your-project" not in url.lower():
            return (url, key)
        return (None, None)

    def _headers(self, key: str, prefer: Optional[str] = None) -> Dict[str, str]:
        h = {
            "apikey": key,
            "Content-Type": "application/json",
        }
        if key.startswith("eyJ"):
            h["Authorization"] = f"Bearer {key}"
        if prefer:
            h["Prefer"] = prefer
        return h

    def is_configured(self) -> bool:
        url, key = self.resolve_credentials()
        return bool(url and key)

    async def test_connection(
        self,
        override_url: Optional[str] = None,
        override_key: Optional[str] = None,
        timeout: float = 8.0,
    ) -> Dict[str, Any]:
        url, key = self.resolve_credentials(override_url, override_key)
        if not url or not key:
            return {
                "connected": False,
                "backend": "sqlite_fallback",
                "error": "Enter both your Supabase Project URL (https://xxx.supabase.co) and Anon/Service Key.",
            }

        try:
            async with httpx.AsyncClient(timeout=timeout) as client:
                resp = await client.get(
                    f"{url}/rest/v1/chat_messages?select=id&limit=1",
                    headers=self._headers(key),
                )
                if resp.status_code in (200, 206):
                    return {
                        "connected": True,
                        "backend": "supabase",
                        "url": url,
                        "message": "Connected to Supabase PostgreSQL & tables verified!",
                    }
                if resp.status_code in (401, 403):
                    return {
                        "connected": False,
                        "backend": "supabase",
                        "error": f"Supabase authentication failed (HTTP {resp.status_code}). Check your API key or RLS policy.",
                    }
                if resp.status_code == 404 or "does not exist" in resp.text.lower():
                    return {
                        "connected": False,
                        "backend": "supabase",
                        "schema_missing": True,
                        "error": "Connected to Supabase project, but chat_messages table is missing. Run supabase_schema.sql in Supabase SQL Editor.",
                    }
                return {
                    "connected": False,
                    "backend": "supabase",
                    "error": f"Supabase HTTP {resp.status_code}: {resp.text[:160]}",
                }
        except Exception as e:
            return {"connected": False, "backend": "supabase", "error": str(e)}

    async def ping(self, timeout: float = 3.0) -> Dict[str, Any]:
        """Run an actual health ping against SQLite and configured Supabase backend."""
        sqlite_ok = False
        try:
            with sqlite3.connect(self.sqlite_path, timeout=2.0) as conn:
                conn.execute("SELECT 1").fetchone()
            sqlite_ok = True
        except Exception:
            sqlite_ok = False

        if not self.is_configured():
            return {
                "database_connected": sqlite_ok,
                "sqlite_connected": sqlite_ok,
                "supabase_connected": False,
                "backend": "sqlite_local" if sqlite_ok else "unavailable",
            }

        supa_res = await self.test_connection(timeout=timeout)
        supa_ok = bool(supa_res.get("connected"))
        return {
            "database_connected": supa_ok,
            "sqlite_connected": sqlite_ok,
            "supabase_connected": supa_ok,
            "backend": "supabase" if supa_ok else "supabase_degraded",
            "error": None if supa_ok else supa_res.get("error"),
        }

    async def save_chat_message(
        self,
        session_id: str,
        role: str,
        content: str,
        source: str = "Axiom Core",
        subject: str = "General",
        mode: str = "standard",
        supabase_url: Optional[str] = None,
        supabase_key: Optional[str] = None,
    ) -> None:
        if not content:
            return
        ts = time.time()
        with sqlite3.connect(self.sqlite_path) as conn:
            conn.execute(
                "INSERT INTO chat_messages (session_id, role, content, source, subject, mode, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)",
                (session_id or "default", role, content[:12000], source, subject, mode, ts),
            )
            conn.commit()

        url, key = self.resolve_credentials(supabase_url, supabase_key)
        if not url or not key:
            return
        try:
            async with httpx.AsyncClient(timeout=5.0) as client:
                await client.post(
                    f"{url}/rest/v1/chat_messages",
                    headers=self._headers(key, "return=minimal"),
                    json={
                        "session_id": session_id or "default",
                        "role": role,
                        "content": content[:12000],
                        "source": source,
                        "subject": subject,
                        "mode": mode,
                    },
                )
        except Exception:
            pass

    async def get_chat_history(
        self,
        session_id: str = "default",
        limit: int = 30,
        supabase_url: Optional[str] = None,
        supabase_key: Optional[str] = None,
    ) -> Dict[str, Any]:
        url, key = self.resolve_credentials(supabase_url, supabase_key)
        if url and key:
            try:
                async with httpx.AsyncClient(timeout=6.0) as client:
                    resp = await client.get(
                        f"{url}/rest/v1/chat_messages?session_id=eq.{session_id}&order=created_at.desc&limit={limit}",
                        headers=self._headers(key),
                    )
                    if resp.status_code == 200:
                        rows = list(reversed(resp.json()))
                        return {"backend": "supabase", "messages": rows}
            except Exception:
                pass

        with sqlite3.connect(self.sqlite_path) as conn:
            conn.row_factory = sqlite3.Row
            rows = conn.execute(
                "SELECT id, session_id, role, content, source, subject, mode, created_at FROM chat_messages WHERE session_id = ? ORDER BY id DESC LIMIT ?",
                (session_id or "default", limit),
            ).fetchall()
        return {"backend": "sqlite", "messages": [dict(r) for r in reversed(rows)]}

    async def delete_chat_history(
        self,
        session_id: str,
        supabase_url: Optional[str] = None,
        supabase_key: Optional[str] = None,
    ) -> Dict[str, Any]:
        sid = (session_id or "default").strip() or "default"
        with sqlite3.connect(self.sqlite_path) as conn:
            conn.execute("DELETE FROM chat_messages WHERE session_id = ?", (sid,))
            conn.commit()

        url, key = self.resolve_credentials(supabase_url, supabase_key)
        deleted_supabase = False
        if url and key:
            try:
                q_sid = urllib.parse.quote(sid, safe="")
                async with httpx.AsyncClient(timeout=6.0) as client:
                    resp = await client.delete(
                        f"{url}/rest/v1/chat_messages?session_id=eq.{q_sid}",
                        headers=self._headers(key, "return=minimal"),
                    )
                    deleted_supabase = resp.status_code in (200, 204)
            except Exception:
                pass
        return {"ok": True, "session_id": sid, "deleted_supabase": deleted_supabase}

    async def save_study_note(
        self,
        title: str,
        content: str,
        subject: str = "General",
        session_id: str = "default",
        supabase_url: Optional[str] = None,
        supabase_key: Optional[str] = None,
    ) -> Dict[str, Any]:
        ts = time.time()
        with sqlite3.connect(self.sqlite_path) as conn:
            cur = conn.execute(
                "INSERT INTO study_notes (session_id, title, content, subject, created_at) VALUES (?, ?, ?, ?, ?)",
                (session_id or "default", title, content, subject, ts),
            )
            conn.commit()
            note_id = cur.lastrowid

        url, key = self.resolve_credentials(supabase_url, supabase_key)
        synced_supabase = False
        if url and key:
            try:
                async with httpx.AsyncClient(timeout=6.0) as client:
                    resp = await client.post(
                        f"{url}/rest/v1/study_notes",
                        headers=self._headers(key, "return=minimal"),
                        json={"session_id": session_id or "default", "title": title, "content": content, "subject": subject},
                    )
                    synced_supabase = resp.status_code in (200, 201, 204)
            except Exception:
                pass
        return {"id": note_id, "title": title, "synced_supabase": synced_supabase}

    async def get_study_notes(
        self,
        session_id: str = "default",
        limit: int = 40,
        supabase_url: Optional[str] = None,
        supabase_key: Optional[str] = None,
    ) -> Dict[str, Any]:
        url, key = self.resolve_credentials(supabase_url, supabase_key)
        if url and key:
            try:
                async with httpx.AsyncClient(timeout=6.0) as client:
                    resp = await client.get(
                        f"{url}/rest/v1/study_notes?session_id=eq.{session_id}&order=created_at.desc&limit={limit}",
                        headers=self._headers(key),
                    )
                    if resp.status_code == 200:
                        return {"backend": "supabase", "notes": resp.json()}
            except Exception:
                pass

        with sqlite3.connect(self.sqlite_path) as conn:
            conn.row_factory = sqlite3.Row
            rows = conn.execute(
                "SELECT id, session_id, title, content, subject, created_at FROM study_notes WHERE session_id = ? ORDER BY id DESC LIMIT ?",
                (session_id or "default", limit),
            ).fetchall()
        return {"backend": "sqlite", "notes": [dict(r) for r in rows]}

    async def sync_kaggle_records(
        self,
        records: List[Dict[str, Any]],
        supabase_url: Optional[str] = None,
        supabase_key: Optional[str] = None,
    ) -> Dict[str, Any]:
        url, key = self.resolve_credentials(supabase_url, supabase_key)
        if not url or not key:
            return {"ok": False, "error": "Supabase URL & Key are not configured yet."}

        uploaded = 0
        batch_size = 100
        try:
            async with httpx.AsyncClient(timeout=18.0) as client:
                for i in range(0, len(records), batch_size):
                    batch = [
                        {
                            "id": r["id"],
                            "dataset": r["dataset"],
                            "category": r["category"],
                            "question": r["question"][:2000],
                            "answer": r["answer"][:2000],
                            "support": r.get("support", "")[:4000],
                        }
                        for r in records[i : i + batch_size]
                    ]
                    resp = await client.post(
                        f"{url}/rest/v1/kaggle_knowledge?on_conflict=id",
                        headers=self._headers(key, "resolution=merge-duplicates,return=minimal"),
                        json=batch,
                    )
                    if resp.status_code not in (200, 201, 204):
                        return {"ok": False, "uploaded": uploaded, "error": f"Supabase HTTP {resp.status_code}: {resp.text[:160]}"}
                    uploaded += len(batch)
            return {"ok": True, "uploaded": uploaded}
        except Exception as e:
            return {"ok": False, "uploaded": uploaded, "error": str(e)}

    async def query_supabase_kaggle(
        self,
        query: str,
        limit: int = 3,
        supabase_url: Optional[str] = None,
        supabase_key: Optional[str] = None,
    ) -> List[Dict[str, Any]]:
        url, key = self.resolve_credentials(supabase_url, supabase_key)
        if not url or not key:
            return []
        tokens = [t for t in query.lower().split() if len(t) >= 3][:3]
        if not tokens:
            return []
        try:
            q_tok = urllib.parse.quote(tokens[0], safe="")
            async with httpx.AsyncClient(timeout=4.0) as client:
                resp = await client.get(
                    f"{url}/rest/v1/kaggle_knowledge?or=(question.ilike.*{q_tok}*,answer.ilike.*{q_tok}*)&limit={limit}",
                    headers=self._headers(key),
                )
                if resp.status_code == 200:
                    return resp.json()
        except Exception:
            pass
        return []

    async def delete_study_note(
        self,
        note_id: int,
        session_id: str = "default",
        supabase_url: Optional[str] = None,
        supabase_key: Optional[str] = None,
    ) -> Dict[str, Any]:
        with sqlite3.connect(self.sqlite_path) as conn:
            conn.execute("DELETE FROM study_notes WHERE id = ? AND session_id = ?", (note_id, session_id or "default"))
            conn.commit()
        return {"ok": True, "deleted_id": note_id}

    def local_counts(self) -> Dict[str, int]:
        with sqlite3.connect(self.sqlite_path) as conn:
            msg_count = conn.execute("SELECT COUNT(*) FROM chat_messages").fetchone()[0]
            note_count = conn.execute("SELECT COUNT(*) FROM study_notes").fetchone()[0]
        return {"chat_messages": msg_count, "study_notes": note_count}


supabase_db = SupabaseDatabase()

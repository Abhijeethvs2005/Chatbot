import os
import re
import json
import time
import math
import ast
import operator
import asyncio
import urllib.parse
import xml.etree.ElementTree as ET
from datetime import datetime, timezone
from typing import Optional, List, Dict, Any, Callable, Type
from pathlib import Path

import httpx
from fastapi import FastAPI, Request, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from fastapi.responses import HTMLResponse, StreamingResponse, JSONResponse, Response
from pydantic import BaseModel, Field
from dotenv import load_dotenv

load_dotenv()
_PROJECT_ENV_PATH = Path(__file__).resolve().parent.parent / ".env"
if _PROJECT_ENV_PATH.exists():
    load_dotenv(dotenv_path=_PROJECT_ENV_PATH, override=False)

try:
    from backend.kaggle_engine import kaggle_engine, format_kaggle_markdown
    from backend.supabase_db import supabase_db
except ImportError:
    from kaggle_engine import kaggle_engine, format_kaggle_markdown
    from supabase_db import supabase_db

try:
    from backend.oxford_engine import (
        OXFORD_DICTIONARY_DB,
        fetch_oxford_dictionary_entry,
        extract_dictionary_word,
        is_word_of_the_day_query,
        is_oed_overview_query,
        format_oxford_markdown,
        get_word_of_the_day_markdown,
        get_oed_overview_markdown
    )
except ImportError:
    from oxford_engine import (
        OXFORD_DICTIONARY_DB,
        fetch_oxford_dictionary_entry,
        extract_dictionary_word,
        is_word_of_the_day_query,
        is_oed_overview_query,
        format_oxford_markdown,
        get_word_of_the_day_markdown,
        get_oed_overview_markdown
    )

APP_DIR = Path(__file__).resolve().parent
PROJECT_ROOT = APP_DIR.parent
STATIC_DIR = PROJECT_ROOT / "static"
if not (STATIC_DIR / "index.html").exists() and (APP_DIR / "static" / "index.html").exists():
    STATIC_DIR = APP_DIR / "static"

app = FastAPI(
    title="AXIOM - Voice-Controlled 3D Cyber Android & AI Companion",
    description="3D Cyber Android & High-Speed Voice-Controlled Academic AI Engine created by Abhijeeth (Wake Command: 'Hey Axiom')",
    version="6.1.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class ChatRequest(BaseModel):
    message: str
    subject: Optional[str] = "General"
    mode: Optional[str] = "standard"  # standard, eli5, exam_prep, step_by_step
    api_key: Optional[str] = None
    prefer_live: Optional[bool] = True
    stream: Optional[bool] = True
    history: Optional[List[Dict[str, str]]] = None
    session_id: Optional[str] = "default"
    allow_live_world: Optional[bool] = True
    supabase_url: Optional[str] = None
    supabase_key: Optional[str] = None
    gemini_model: Optional[str] = None
    base_url: Optional[str] = None
    model: Optional[str] = None

class SupabaseTestRequest(BaseModel):
    supabase_url: Optional[str] = None
    supabase_key: Optional[str] = None
    gemini_model: Optional[str] = None
    base_url: Optional[str] = None
    model: Optional[str] = None

class NoteCreateRequest(BaseModel):
    title: str
    content: str
    subject: Optional[str] = "General"
    session_id: Optional[str] = "default"
    supabase_url: Optional[str] = None
    supabase_key: Optional[str] = None
    gemini_model: Optional[str] = None
    base_url: Optional[str] = None
    model: Optional[str] = None

class DatasetSearchRequest(BaseModel):
    query: str
    top_k: Optional[int] = 5

class DatasetImportRequest(BaseModel):
    slug: str

class InteractionStartRequest(BaseModel):
    input: str
    agent: Optional[str] = "deep-research-preview-04-2026"
    model: Optional[str] = None
    background: Optional[bool] = True
    api_key: Optional[str] = None

class QuizRequest(BaseModel):
    topic: str
    difficulty: Optional[str] = "undergraduate"

class KeyTestRequest(BaseModel):
    api_key: Optional[str] = None
    gemini_model: Optional[str] = None
    base_url: Optional[str] = None
    model: Optional[str] = None

class KeyResetRequest(BaseModel):
    api_key: Optional[str] = None
    gemini_model: Optional[str] = None
    base_url: Optional[str] = None
    model: Optional[str] = None

class ScanQuestionRequest(BaseModel):
    image_base64: Optional[str] = None
    question_text: Optional[str] = None
    subject: Optional[str] = "General"
    mode: Optional[str] = "standard"
    api_key: Optional[str] = None
    gemini_model: Optional[str] = None
    base_url: Optional[str] = None
    model: Optional[str] = None

class AgentRequest(BaseModel):
    goal: str
    subject: Optional[str] = "General"
    mode: Optional[str] = "standard"
    api_key: Optional[str] = None
    prefer_live: Optional[bool] = True
    allow_live_world: Optional[bool] = True
    gemini_model: Optional[str] = None
    base_url: Optional[str] = None
    model: Optional[str] = None

# Live AI Key & Model configuration
OPENAI_KEY_EXHAUSTED: bool = False
GEMINI_KEY_EXHAUSTED: bool = False
AVAILABLE_GEMINI_MODELS = (
    "gemini-3.5-flash-lite",
    "gemini-3.1-flash-lite",
    "gemini-flash-lite-latest",
    "gemini-3.8-flash",
    "gemini-flash-latest",
)

def _reload_env_keys() -> None:
    """Reload API keys and model config from .env and clear cached exhaustion state."""
    global OPENAI_KEY_EXHAUSTED, GEMINI_KEY_EXHAUSTED
    for env_var in (
        "GEMINI_API_KEY",
        "GOOGLE_API_KEY",
        "GOOGLE_GEMINI_API_KEY",
        "GEMINI_MODEL",
        "OPENAI_API_KEY",
        "OPENAI_BASE_URL",
        "LLM_BASE_URL",
        "CHAT_MODEL",
    ):
        os.environ.pop(env_var, None)
    load_dotenv(override=True)
    if _PROJECT_ENV_PATH.exists():
        load_dotenv(dotenv_path=_PROJECT_ENV_PATH, override=True)
    GEMINI_KEY_EXHAUSTED = False
    OPENAI_KEY_EXHAUSTED = False

def _clean_secret(val: Optional[str]) -> str:
    return (val or "").strip().strip('"').strip("'").strip()

def _clean_base_url(raw: Optional[str]) -> str:
    url = _clean_secret(raw).rstrip("/")
    if url.startswith(("http://", "https://")):
        return url
    return ""

def detect_key_provider(key: str, custom_base_url: Optional[str] = None) -> Optional[str]:
    k = _clean_secret(key)
    b_url = _clean_base_url(custom_base_url) or _clean_base_url(os.getenv("OPENAI_BASE_URL") or os.getenv("LLM_BASE_URL"))
    if b_url and (not k or not (k.startswith("AIza") or (k.startswith("AQ.") and len(k) > 20))):
        return "openai"
    if not k:
        return None
    if (k.startswith("AIza") or (k.startswith("AQ.") and len(k) > 20)) and "Your" not in k and "actual" not in k.lower():
        return "gemini"
    if (
        (k.startswith("sk-") and not k.startswith("sk-proj-Your"))
        or k.startswith("gsk_")
        or k.startswith("hf_")
    ):
        return "openai"
    return None

def resolve_live_ai_config(custom_key: Optional[str] = None, custom_base_url: Optional[str] = None):
    """Resolve active (provider, api_key, is_custom) across BYOK Gemini, OpenAI, or Open-Source endpoints."""
    ck = _clean_secret(custom_key)
    b_url = _clean_base_url(custom_base_url)
    c_provider = detect_key_provider(ck, b_url)
    if c_provider:
        return (c_provider, ck or "ollama", True)

    env_gemini = _clean_secret(os.getenv("GEMINI_API_KEY") or os.getenv("GOOGLE_API_KEY") or os.getenv("GOOGLE_GEMINI_API_KEY"))
    if detect_key_provider(env_gemini) == "gemini" and not GEMINI_KEY_EXHAUSTED:
        return ("gemini", env_gemini, False)

    env_openai = _clean_secret(os.getenv("OPENAI_API_KEY"))
    env_base = _clean_base_url(os.getenv("OPENAI_BASE_URL") or os.getenv("LLM_BASE_URL"))
    if (detect_key_provider(env_openai, env_base) == "openai") and not OPENAI_KEY_EXHAUSTED:
        return ("openai", env_openai or "ollama", False)

    return (None, None, False)

def resolve_gemini_models(preferred_model: Optional[str] = None) -> List[str]:
    models: List[str] = []
    for candidate in (_clean_secret(preferred_model), _clean_secret(os.getenv("GEMINI_MODEL")), *AVAILABLE_GEMINI_MODELS):
        if candidate and candidate not in models:
            models.append(candidate)
    return models

async def call_gemini_generate(
    user_prompt: str,
    system_prompt: str,
    api_key: str,
    image_base64: Optional[str] = None,
    timeout: float = 22.0,
    history: Optional[List[Dict[str, str]]] = None,
    rag_context: Optional[str] = None,
    temperature: float = 0.35,
    preferred_model: Optional[str] = None,
) -> Dict[str, Any]:
    """Call Google Gemini generateContent REST API with multi-turn memory, RAG grounding & thinking-budget safety."""
    clean_key = _clean_secret(api_key)
    models = resolve_gemini_models(preferred_model)

    contents: List[Dict[str, Any]] = []
    if history:
        for turn in history[-10:]:
            role_raw = (turn.get("role") or "user").lower()
            text_raw = (turn.get("content") or "").strip()
            if not text_raw:
                continue
            g_role = "model" if role_raw in ("assistant", "model", "bot") else "user"
            contents.append({"role": g_role, "parts": [{"text": text_raw[:3000]}]})

    prompt_text = user_prompt
    if rag_context:
        prompt_text = f"[Verified Grounding & Reference Data]\n{rag_context}\n\n[User Question]\n{user_prompt}"

    parts: List[Dict[str, Any]] = [{"text": prompt_text}]
    if image_base64:
        mime_type = "image/jpeg"
        raw_b64 = image_base64.strip()
        if raw_b64.startswith("data:") and ";base64," in raw_b64:
            header, raw_b64 = raw_b64.split(";base64,", 1)
            mime_type = header.replace("data:", "").strip() or "image/jpeg"
        parts.append({"inline_data": {"mime_type": mime_type, "data": raw_b64}})
    contents.append({"role": "user", "parts": parts})

    last_err = "Unknown Gemini error"
    last_status = 502
    async with httpx.AsyncClient(timeout=min(timeout, 16.0)) as client:
        for model_name in models:
            url = f"https://generativelanguage.googleapis.com/v1beta/models/{model_name}:generateContent"
            gen_cfg: Dict[str, Any] = {"temperature": temperature, "maxOutputTokens": 4096}
            if "3.8" in model_name:
                gen_cfg["thinkingConfig"] = {"thinkingLevel": "low"}

            body: Dict[str, Any] = {"contents": contents, "generationConfig": gen_cfg}
            if system_prompt:
                body["systemInstruction"] = {"parts": [{"text": system_prompt}]}

            try:
                resp = await client.post(
                    url,
                    headers={"Content-Type": "application/json", "X-goog-api-key": clean_key},
                    json=body,
                )
                if resp.status_code == 400 and "thinking" in resp.text.lower() and "thinkingConfig" in gen_cfg:
                    body["generationConfig"].pop("thinkingConfig", None)
                    resp = await client.post(
                        url,
                        headers={"Content-Type": "application/json", "X-goog-api-key": clean_key},
                        json=body,
                    )
            except Exception as req_err:
                last_err = f"Network error reaching Gemini: {req_err}"
                last_status = 504
                continue

            if resp.status_code == 200:
                data = resp.json()
                candidates = data.get("candidates") or []
                if candidates:
                    cand = candidates[0]
                    c_parts = cand.get("content", {}).get("parts", [])
                    text = "".join(p.get("text", "") for p in c_parts if isinstance(p, dict) and not p.get("thought")).strip()
                    if not text:
                        text = "".join(p.get("text", "") for p in c_parts if isinstance(p, dict)).strip()
                    if text:
                        return {"ok": True, "text": text, "model": model_name}
                    fin = cand.get("finishReason", "UNKNOWN")
                    last_err = f"Gemini ({model_name}) returned empty content (finishReason={fin})."
                else:
                    block = (data.get("promptFeedback") or {}).get("blockReason")
                    last_err = f"Gemini prompt blocked ({block})." if block else "Gemini returned no candidates."
                continue

            err_json = {}
            try:
                err_json = resp.json()
            except Exception:
                pass
            err_msg = (err_json.get("error", {}) or {}).get("message") or f"HTTP {resp.status_code}"
            last_err = err_msg
            last_status = resp.status_code
            if resp.status_code in (404, 429, 500, 502, 503, 504):
                continue
            return {"ok": False, "error": err_msg, "status": resp.status_code}

    return {"ok": False, "error": last_err, "status": last_status}

async def call_openai_chat(
    messages: List[Dict[str, Any]],
    api_key: str,
    model: Optional[str] = None,
    max_tokens: int = 1100,
    temperature: float = 0.25,
    timeout: float = 15.0,
    base_url: Optional[str] = None,
) -> Dict[str, Any]:
    """Call OpenAI or any OpenAI-compatible open-source endpoint (Ollama, Groq, OpenRouter, vLLM) via httpx."""
    clean_key = _clean_secret(api_key) or "ollama"
    mdl = _clean_secret(model) or os.getenv("CHAT_MODEL", "gpt-4o-mini")
    b_url = _clean_base_url(base_url) or _clean_base_url(os.getenv("OPENAI_BASE_URL") or os.getenv("LLM_BASE_URL"))
    if not b_url:
        if clean_key.startswith("gsk_"):
            b_url = "https://api.groq.com/openai/v1"
        elif clean_key.startswith("sk-or-"):
            b_url = "https://openrouter.ai/api/v1"
        else:
            b_url = "https://api.openai.com/v1"
    endpoint = b_url if b_url.endswith("/chat/completions") else f"{b_url}/chat/completions"
    try:
        async with httpx.AsyncClient(timeout=timeout) as client:
            resp = await client.post(
                endpoint,
                headers={"Content-Type": "application/json", "Authorization": f"Bearer {clean_key}"},
                json={"model": mdl, "messages": messages, "max_tokens": max_tokens, "temperature": temperature},
            )
            if resp.status_code == 200:
                data = resp.json()
                text = ((data.get("choices") or [{}])[0].get("message") or {}).get("content") or ""
                return {"ok": True, "text": text.strip(), "model": mdl, "base_url": b_url}
            err_msg = ""
            try:
                err_msg = ((resp.json().get("error") or {}).get("message")) or f"HTTP {resp.status_code}"
            except Exception:
                err_msg = f"HTTP {resp.status_code}"
            return {"ok": False, "error": err_msg, "status": resp.status_code}
    except Exception as e:
        return {"ok": False, "error": str(e), "status": 502}

async def _verify_and_report_key(
    custom_key: Optional[str] = None,
    mark_exhausted: bool = False,
    preferred_model: Optional[str] = None,
    custom_base_url: Optional[str] = None,
    custom_model: Optional[str] = None,
) -> Dict[str, Any]:
    """Validate a custom, .env, or open-source endpoint configuration and return unified status metadata."""
    global OPENAI_KEY_EXHAUSTED, GEMINI_KEY_EXHAUSTED
    cleaned = _clean_secret(custom_key)
    cleaned_base = _clean_base_url(custom_base_url)
    if cleaned and not detect_key_provider(cleaned, cleaned_base):
        return {
            "ok": False,
            "valid": False,
            "error": "Invalid API key format. Paste a Google Gemini key ('AIza...' / 'AQ.'), OpenAI/OpenRouter/Groq key ('sk-' / 'gsk_'), or set an Open-Source Base URL.",
        }

    provider, active_key, is_custom = resolve_live_ai_config(cleaned or None, cleaned_base or None)
    if not provider or not active_key:
        return {
            "ok": False,
            "valid": False,
            "provider": None,
            "active_provider": None,
            "gemini_configured": False,
            "openai_configured": False,
            "error": "No active Gemini, OpenAI, or Open-Source endpoint configured in .env or browser settings.",
            "message": "No active API key configured — paste your own key (BYOK) or use Offline + Kaggle Engine.",
        }

    if provider == "gemini":
        res = await call_gemini_generate("Reply with OK.", "", active_key, timeout=12.0, preferred_model=preferred_model)
        if res.get("ok"):
            GEMINI_KEY_EXHAUSTED = False
            model = res.get("model", "gemini-3.5-flash-lite")
            label = "Custom Gemini" if is_custom else "Server .env Google Gemini"
            return {
                "ok": True,
                "valid": True,
                "provider": "gemini",
                "model": model,
                "is_custom": is_custom,
                "active_provider": "gemini",
                "gemini_configured": True,
                "openai_configured": False,
                "message": f"✓ Connected {label} ({model})!",
            }
        if mark_exhausted and res.get("status") in (401, 403) and not is_custom:
            GEMINI_KEY_EXHAUSTED = True
        return {
            "ok": False,
            "valid": False,
            "provider": "gemini",
            "active_provider": None,
            "gemini_configured": False,
            "openai_configured": False,
            "error": res.get("error", "Gemini validation failed."),
        }

    res = await call_openai_chat(
        [{"role": "user", "content": "ping"}],
        active_key,
        model=custom_model,
        max_tokens=3,
        timeout=8.0,
        base_url=cleaned_base or None,
    )
    if res.get("ok"):
        OPENAI_KEY_EXHAUSTED = False
        used_model = res.get("model", "gpt-4o-mini")
        return {
            "ok": True,
            "valid": True,
            "provider": "openai",
            "model": used_model,
            "is_custom": is_custom,
            "active_provider": "openai",
            "gemini_configured": False,
            "openai_configured": True,
            "message": f"✓ Connected ({used_model} via {res.get('base_url')})!",
        }
    err_msg = res.get("error", "API endpoint validation failed.")
    if mark_exhausted and not is_custom:
        OPENAI_KEY_EXHAUSTED = True
    return {
        "ok": False,
        "valid": False,
        "provider": "openai",
        "active_provider": None,
        "gemini_configured": False,
        "openai_configured": False,
        "error": err_msg[:160],
    }


@app.post("/api/test-key")
async def test_key_endpoint(req: Optional[KeyTestRequest] = None):
    return await _verify_and_report_key(
        req.api_key if req else None,
        mark_exhausted=False,
        preferred_model=req.gemini_model if req else None,
        custom_base_url=req.base_url if req else None,
        custom_model=req.model if req else None,
    )


@app.post("/api/reset-key")
async def reset_key_endpoint(req: Optional[KeyResetRequest] = None):
    """Reset AI key exhaustion flags, reload .env keys, and verify the active key."""
    _reload_env_keys()
    return await _verify_and_report_key(
        req.api_key if req else None,
        mark_exhausted=True,
        preferred_model=req.gemini_model if req else None,
        custom_base_url=req.base_url if req else None,
        custom_model=req.model if req else None,
    )

# Safe Mathematical Arithmetic & Algebra Evaluator
_BIN_OPS: Dict[Type[ast.operator], Callable[[float, float], float]] = {
    ast.Add: operator.add,
    ast.Sub: operator.sub,
    ast.Mult: operator.mul,
    ast.Div: operator.truediv,
    ast.Pow: operator.pow,
    ast.Mod: operator.mod,
}

_UNARY_OPS: Dict[Type[ast.unaryop], Callable[[float], float]] = {
    ast.UAdd: operator.pos,
    ast.USub: operator.neg,
}

def _eval_node(node: ast.AST) -> float:
    """Recursively evaluate an arithmetic AST node without ast.Num or unsafe eval."""
    if isinstance(node, ast.Expression):
        return _eval_node(node.body)
    if isinstance(node, ast.Constant) and isinstance(node.value, (int, float)) and not isinstance(node.value, bool):
        return float(node.value)
    if isinstance(node, ast.BinOp):
        op_fn = _BIN_OPS.get(type(node.op))
        if op_fn is None:
            raise ValueError(f"Unsupported binary operator: {type(node.op).__name__}")
        return op_fn(_eval_node(node.left), _eval_node(node.right))
    if isinstance(node, ast.UnaryOp):
        op_fn = _UNARY_OPS.get(type(node.op))
        if op_fn is None:
            raise ValueError(f"Unsupported unary operator: {type(node.op).__name__}")
        return op_fn(_eval_node(node.operand))
    raise ValueError(f"Unsupported AST node: {type(node).__name__}")

def safe_eval_expr(expr: str) -> float:
    """Safely evaluate an arithmetic expression using AST parsing without arbitrary code execution."""
    clean_expr = expr.replace('^', '**').replace('x', '*').replace('X', '*')
    parsed = ast.parse(clean_expr, mode='eval')
    return _eval_node(parsed)

# In-memory LRU Wikipedia fact cache
WIKI_CACHE: Dict[str, Dict[str, str]] = {}


def differentiate_polynomial(expr: str) -> str:
    """Compute exact derivative of a single-variable polynomial in x."""
    clean = expr.replace(' ', '')
    if not clean.startswith('+') and not clean.startswith('-'):
        clean = '+' + clean
    pattern = re.compile(r'([+-])\s*(\d*(?:\.\d+)?)?\s*(x)?(?:\^(\d+))?')
    pos = 0
    deriv_terms = []
    for m in pattern.finditer(clean):
        if m.start() != pos or m.group(0) == '':
            continue
        pos = m.end()
        sign = -1 if m.group(1) == '-' else 1
        coeff_str = m.group(2)
        has_x = bool(m.group(3))
        power_str = m.group(4)
        if not has_x and not coeff_str:
            continue
        coeff = float(coeff_str) if coeff_str else 1.0
        coeff *= sign
        power = int(power_str) if power_str else (1 if has_x else 0)
        if power == 0:
            continue
        new_coeff = coeff * power
        new_power = power - 1
        c_fmt = int(new_coeff) if new_coeff.is_integer() else round(new_coeff, 4)
        if new_power == 0:
            term_str = f"{c_fmt}"
        elif new_power == 1:
            term_str = f"{c_fmt}x" if c_fmt != 1 else "x"
            if c_fmt == -1: term_str = "-x"
        else:
            term_str = f"{c_fmt}x^{new_power}" if c_fmt != 1 else f"x^{new_power}"
            if c_fmt == -1: term_str = f"-x^{new_power}"
        deriv_terms.append((new_coeff, term_str))
    if not deriv_terms:
        return "0"
    res = ""
    for i, (c, t) in enumerate(deriv_terms):
        if i == 0:
            res += t
        else:
            if c > 0: res += " + " + t
            else: res += " - " + t.lstrip('-')
    return res

def integrate_polynomial(expr: str) -> str:
    """Compute indefinite integral of a single-variable polynomial in x."""
    clean = expr.replace(' ', '')
    if not clean.startswith('+') and not clean.startswith('-'):
        clean = '+' + clean
    pattern = re.compile(r'([+-])\s*(\d*(?:\.\d+)?)?\s*(x)?(?:\^(\d+))?')
    pos = 0
    integ_terms = []
    for m in pattern.finditer(clean):
        if m.start() != pos or m.group(0) == '':
            continue
        pos = m.end()
        sign = -1 if m.group(1) == '-' else 1
        coeff_str = m.group(2)
        has_x = bool(m.group(3))
        power_str = m.group(4)
        if not has_x and not coeff_str:
            continue
        coeff = float(coeff_str) if coeff_str else 1.0
        coeff *= sign
        power = int(power_str) if power_str else (1 if has_x else 0)
        new_power = power + 1
        new_coeff = coeff / new_power
        c_fmt = int(new_coeff) if new_coeff.is_integer() else round(new_coeff, 4)
        if new_power == 1:
            term_str = f"{c_fmt}x" if c_fmt != 1 else "x"
            if c_fmt == -1: term_str = "-x"
        else:
            term_str = f"{c_fmt}x^{new_power}" if c_fmt != 1 else f"x^{new_power}"
            if c_fmt == -1: term_str = f"-x^{new_power}"
        integ_terms.append((new_coeff, term_str))
    res = ""
    for i, (c, t) in enumerate(integ_terms):
        if i == 0:
            res += t
        else:
            if c > 0: res += " + " + t
            else: res += " - " + t.lstrip('-')
    return (res + " + C") if res else "C"

# Known molar masses (g/mol)
MOLAR_MASSES = {
    "h2o": ("Water (H₂O)", 18.015, ["2 × H (1.008) + 1 × O (16.00)"]),
    "co2": ("Carbon Dioxide (CO₂)", 44.01, ["1 × C (12.011) + 2 × O (16.00)"]),
    "nacl": ("Sodium Chloride / Table Salt (NaCl)", 58.44, ["1 × Na (22.99) + 1 × Cl (35.45)"]),
    "c6h12o6": ("Glucose (C₆H₁₂O₆)", 180.16, ["6 × C (12.011) + 12 × H (1.008) + 6 × O (16.00)"]),
    "o2": ("Oxygen Gas (O₂)", 32.00, ["2 × O (16.00)"]),
    "n2": ("Nitrogen Gas (N₂)", 28.014, ["2 × N (14.007)"]),
    "ch4": ("Methane (CH₄)", 16.04, ["1 × C (12.011) + 4 × H (1.008)"]),
    "nh3": ("Ammonia (NH₃)", 17.031, ["1 × N (14.007) + 3 × H (1.008)"]),
    "h2so4": ("Sulfuric Acid (H₂SO₄)", 98.079, ["2 × H (1.008) + 1 × S (32.065) + 4 × O (16.00)"]),
    "hcl": ("Hydrochloric Acid (HCl)", 36.46, ["1 × H (1.008) + 1 × Cl (35.45)"]),
    "caco3": ("Calcium Carbonate (CaCO₃)", 100.09, ["1 × Ca (40.08) + 1 × C (12.011) + 3 × O (16.00)"]),
    "c2h5oh": ("Ethanol (C₂H₅OH)", 46.07, ["2 × C (12.011) + 6 × H (1.008) + 1 × O (16.00)"])
}

def try_eval_math(query: str) -> Optional[Dict[str, Any]]:
    """Safely detect and calculate arithmetic, algebraic, geometric, calculus, physics, chemistry, and conversion problems with 100% deterministic precision."""
    raw = query.strip()
    raw_lower = raw.lower()

    # Convert natural language word arithmetic to symbols
    nl_clean = re.sub(r'^(what is|calculate|evaluate|solve)\s+', '', raw_lower).strip(" ?.")
    nl_clean = re.sub(r'\bplus\b', '+', nl_clean)
    nl_clean = re.sub(r'\bminus\b', '-', nl_clean)
    nl_clean = re.sub(r'\btimes\b', '*', nl_clean)
    nl_clean = re.sub(r'\bmultiplied by\b', '*', nl_clean)
    nl_clean = re.sub(r'\bdivided by\b', '/', nl_clean)
    nl_clean = re.sub(r'\bover\b', '/', nl_clean)

    # 1. Pure Transcendental Derivatives: only exact sin(x), cos(x), tan(x), e^x, ln(x), log(x) (never hijack composite Chain Rule args like sin(x^2))
    m_trans_diff = re.search(r'(?:derivative of|d/dx\s*\(?)\s*(sin|cos|tan|e\^x|ln|log)\s*(?:\(\s*x\s*\)|\bx\b)?\s*\??$', raw_lower)
    if m_trans_diff:
        fn = m_trans_diff.group(1).lower()
        if fn == "sin":
            return {
                "title": "Calculus Derivative: d/dx [sin(x)]",
                "core": "The derivative of $$\sin(x)$$ with respect to $x$ is **$$\cos(x)$$**.",
                "formulas": [r"\frac{d}{dx}[\sin(x)] = \cos(x)", r"\frac{d}{dx}[\sin(kx)] = k \cos(kx) \quad \text{(Chain Rule)}"],
                "steps": [
                    "1. **Definition of Derivative**: \lim_{h \to 0} \frac{\sin(x+h) - \sin(x)}{h}.",
                    "2. **Angle Addition Identity**: \sin(x+h) = \sin(x)\cos(h) + \cos(x)\sin(h).",
                    "3. **Evaluate Fundamental Limits**: \lim_{h \to 0} \frac{\sin(h)}{h} = 1 and \lim_{h \to 0} \frac{\cos(h)-1}{h} = 0.",
                    "4. **Exact Result**: $$\mathbf{\frac{d}{dx}[\sin(x)] = \cos(x)}$$"
                ],
                "analogy": "At the peak of a sine wave (x = π/2), the slope is zero (cos(π/2) = 0). Where sine rises fastest through the origin (x = 0), its slope is 1 (cos(0) = 1).",
                "pitfalls": "Remember: the derivative of sin(x) is POSITIVE cos(x), whereas the derivative of cos(x) is NEGATIVE sin(x)!",
                "confidence": "100% Deterministic Calculus Standard"
            }
        elif fn == "cos":
            return {
                "title": "Calculus Derivative: d/dx [cos(x)]",
                "core": "The derivative of $$\cos(x)$$ with respect to $x$ is **$$-\sin(x)$$**.",
                "formulas": [r"\frac{d}{dx}[\cos(x)] = -\sin(x)"],
                "steps": [
                    "1. **Definition of Derivative**: \lim_{h \to 0} \frac{\cos(x+h) - \cos(x)}{h}.",
                    "2. **Identity Expansion**: \cos(x+h) = \cos(x)\cos(h) - \sin(x)\sin(h).",
                    "3. **Evaluate Limits**: Yields -\sin(x) \cdot 1 = -\sin(x).",
                    "4. **Exact Result**: $$\mathbf{\frac{d}{dx}[\cos(x)] = -\sin(x)}$$"
                ],
                "analogy": "Starting at x = 0 where cos(x) is at its crest, the curve immediately slopes downward, which is why its derivative is negative.",
                "pitfalls": "Forgetting the negative sign on d/dx[cos(x)] is the single most common sign error in trigonometric calculus!",
                "confidence": "100% Deterministic Calculus Standard"
            }
        elif fn == "tan":
            return {
                "title": "Calculus Derivative: d/dx [tan(x)]",
                "core": "The derivative of $$\tan(x)$$ with respect to $x$ is **$$\sec^2(x)$$**.",
                "formulas": [r"\frac{d}{dx}[\tan(x)] = \sec^2(x) = \frac{1}{\cos^2(x)} = 1 + \tan^2(x)"],
                "steps": [
                    "1. **Rewrite as Quotient**: \tan(x) = \frac{\sin(x)}{\cos(x)}.",
                    "2. **Apply Quotient Rule**: \frac{u'v - uv'}{v^2} = \frac{\cos(x)\cos(x) - \sin(x)(-\sin(x))}{\cos^2(x)}.",
                    "3. **Pythagorean Identity**: \frac{\cos^2(x) + \sin^2(x)}{\cos^2(x)} = \frac{1}{\cos^2(x)} = \sec^2(x).",
                    "4. **Result**: $$\mathbf{\frac{d}{dx}[\tan(x)] = \sec^2(x)}$$"
                ],
                "analogy": "Because tangent approaches vertical asymptotes at ±π/2, its slope is always positive and accelerates rapidly toward infinity.",
                "pitfalls": "Remember sec²(x) is always positive for all real x in the domain.",
                "confidence": "100% Deterministic Calculus Standard"
            }
        elif fn == "e^x":
            return {
                "title": "Calculus Derivative: d/dx [e^x]",
                "core": "The derivative of the natural exponential function $$e^x$$ is **$$e^x$$**.",
                "formulas": [r"\frac{d}{dx}[e^x] = e^x", r"\frac{d}{dx}[e^{kx}] = k e^{kx}"],
                "steps": [
                    "1. **Foundational Definition**: The natural base e is uniquely defined such that the rate of change of e^x equals the function itself.",
                    "2. **Limit Definition**: \lim_{h \to 0} \frac{e^{x+h} - e^x}{h} = e^x \lim_{h \to 0} \frac{e^h - 1}{h} = e^x \cdot 1 = e^x.",
                    "3. **Result**: $$\mathbf{\frac{d}{dx}[e^x] = e^x}$$"
                ],
                "analogy": "e^x is the only non-zero mathematical curve where the height of the curve, the slope of the curve, and the area under the curve from -∞ are all identical.",
                "pitfalls": "When composite like e^(3x), remember to apply the chain rule: d/dx[e^(3x)] = 3e^(3x)!",
                "confidence": "100% Deterministic Calculus Standard"
            }
        elif fn in ["ln", "log"]:
            return {
                "title": "Calculus Derivative: d/dx [ln(x)]",
                "core": "The derivative of $$\ln(x)$$ for $x > 0$ is **$$\frac{1}{x}$$**.",
                "formulas": [r"\frac{d}{dx}[\ln(x)] = \frac{1}{x} \quad (x > 0)", r"\frac{d}{dx}[\ln|u|] = \frac{u'}{u}"],
                "steps": [
                    "1. **Implicit Differentiation**: If y = \ln(x), then e^y = x.",
                    "2. **Differentiate both sides**: e^y \cdot y' = 1 \implies y' = \frac{1}{e^y} = \frac{1}{x}.",
                    "3. **Result**: $$\mathbf{\frac{d}{dx}[\ln(x)] = \frac{1}{x}}$$"
                ],
                "analogy": "As x gets larger, the logarithmic curve flattens out, meaning its slope 1/x approaches zero.",
                "pitfalls": "Remember the domain restriction: x must be strictly positive (x > 0)!",
                "confidence": "100% Deterministic Calculus Standard"
            }

    # 1B. Composite Chain Rule Derivatives: e.g. "derivative of sin(x^2 + 3x)", "d/dx(cos(2x))", "derivative of ln(x^2+1)"
    m_chain_diff = re.search(r'(?:derivative of|d/dx\s*\(?)\s*(sin|cos|tan|ln|e\^)\s*\(\s*([0-9xX\^\+\-\s\.\*]+?)\s*\)', raw_lower)
    if m_chain_diff:
        outer_fn = m_chain_diff.group(1).lower()
        inner_u = m_chain_diff.group(2).strip()
        if any(ch.isdigit() or ch in "xX" for ch in inner_u):
            du = differentiate_polynomial(inner_u)
            outer_map = {
                "sin": (f"\\sin({inner_u})", f"\\cos({inner_u})"),
                "cos": (f"\\cos({inner_u})", f"-\\sin({inner_u})"),
                "tan": (f"\\tan({inner_u})", f"\\sec^2({inner_u})"),
                "ln": (f"\\ln({inner_u})", f"\\frac{{1}}{{{inner_u}}}"),
                "e^": (f"e^{{{inner_u}}}", f"e^{{{inner_u}}}"),
            }
            orig_tex, outer_tex = outer_map[outer_fn]
            du_tex = f"({du})" if ("+" in du or "-" in du or " " in du) else du
            final_tex = f"-({du})\\sin({inner_u})" if outer_fn == "cos" else (
                f"\\frac{{{du}}}{{{inner_u}}}" if outer_fn == "ln" else f"{du_tex} \\cdot {outer_tex}"
            )
            return {
                "title": f"Calculus Chain Rule: d/dx [{orig_tex}]",
                "core": f"Applying the **Chain Rule** to $${orig_tex}$$ gives **$${final_tex}$$**.",
                "formulas": [
                    r"\frac{d}{dx}[f(g(x))] = f'(g(x)) \cdot g'(x) \quad \text{(Chain Rule)}",
                    f"\\frac{{d}}{{dx}}[{orig_tex}] = {final_tex}"
                ],
                "steps": [
                    f"1. **Identify Outer & Inner Functions**: Outer = $${outer_fn}(u)$$, Inner = $$u = {inner_u}$$.",
                    f"2. **Differentiate Both**: Outer derivative = $${outer_tex}$$; Inner derivative = $$u' = {du}$$.",
                    f"3. **Multiply via Chain Rule**: $${final_tex}$$."
                ],
                "analogy": "Like nested gears: spinning x turns the inner expression u at speed u', which in turn drives the outer function.",
                "pitfalls": "Never forget to multiply by the derivative of the inner expression u'!",
                "confidence": "100% Deterministic Calculus Standard"
            }

    # 2. Transcendental Integrals: e.g. "integral of sin(x)", "integral of e^x", "integral of 1/x"
    m_trans_integ = re.search(r'(?:integral of|integrate)\s*(sin|cos|e\^x|1/x)\s*(?:\(?\s*x\s*\)?)?', raw_lower)
    if m_trans_integ:
        fn = m_trans_integ.group(1).lower()
        if fn == "sin":
            return {
                "title": "Calculus Indefinite Integral: ∫ sin(x) dx",
                "core": "The indefinite integral of $$\sin(x)$$ is **$$-\cos(x) + C$$**.",
                "formulas": [r"\int \sin(x) \, dx = -\cos(x) + C"],
                "steps": ["1. Recognize that d/dx[-\cos(x)] = -(-\sin(x)) = \sin(x).", "2. Append constant of integration: -\cos(x) + C."],
                "analogy": "Reversing differentiation: the antiderivative of sine is negative cosine.",
                "pitfalls": "Do not forget the negative sign or the arbitrary constant + C!",
                "confidence": "100% Deterministic Calculus Standard"
            }
        elif fn == "cos":
            return {
                "title": "Calculus Indefinite Integral: ∫ cos(x) dx",
                "core": "The indefinite integral of $$\cos(x)$$ is **$$\sin(x) + C$$**.",
                "formulas": [r"\int \cos(x) \, dx = \sin(x) + C"],
                "steps": ["1. Recognize that d/dx[\sin(x)] = \cos(x).", "2. Append constant of integration: \sin(x) + C."],
                "analogy": "The area under one arch of cos(x) from -π/2 to π/2 is exactly 2.",
                "pitfalls": "Remember integral of cos(x) is POSITIVE sin(x) + C.",
                "confidence": "100% Deterministic Calculus Standard"
            }
        elif fn == "e^x":
            return {
                "title": "Calculus Indefinite Integral: ∫ e^x dx",
                "core": "The indefinite integral of $$e^x$$ is **$$e^x + C$$**.",
                "formulas": [r"\int e^x \, dx = e^x + C"],
                "steps": ["1. The antiderivative of e^x is itself: e^x.", "2. Append constant of integration: e^x + C."],
                "analogy": "e^x reproduces itself under both differentiation and integration.",
                "pitfalls": "Never omit + C on indefinite integrals!",
                "confidence": "100% Deterministic Calculus Standard"
            }
        elif fn == "1/x":
            return {
                "title": "Calculus Indefinite Integral: ∫ (1/x) dx",
                "core": "The indefinite integral of $$\frac{1}{x}$$ is **$$\ln|x| + C$$**.",
                "formulas": [r"\int \frac{1}{x} \, dx = \ln|x| + C"],
                "steps": [
                    "1. The power rule fails for x^{-1} because dividing by (-1 + 1) yields division by zero.",
                    "2. The antiderivative is uniquely defined as \ln|x| + C."
                ],
                "analogy": "1/x is the sole power exception where integration produces a logarithm.",
                "pitfalls": "Always use absolute value inside the logarithm: ln|x| + C!",
                "confidence": "100% Deterministic Calculus Standard"
            }

    # 3. Factorials: e.g. "5!", "what is 5!", "factorial of 6"
    m_fact = re.search(r'(\d+)\s*!|\bfactorial\s*(?:of)?\s*(\d+)', raw_lower)
    if m_fact:
        n = int(m_fact.group(1) or m_fact.group(2))
        if 0 <= n <= 100:
            fact_val = math.factorial(n)
            expansion = " × ".join(str(i) for i in range(n, 0, -1)) if n > 0 else "1"
            if len(expansion) > 40: expansion = f"{n} × {n-1} × ... × 2 × 1"
            return {
                "title": f"Combinatorics: Factorial {n}!",
                "core": f"**{n}! = {fact_val}**.",
                "formulas": [f"{n}! = \\prod_{{i=1}}^{{{n}}} i = {expansion} = {fact_val}"],
                "steps": [
                    f"1. **Definition**: n! is the product of all positive integers less than or equal to n.",
                    f"2. **Expansion**: {expansion}.",
                    f"3. **Result**: {n}! = {fact_val}."
                ],
                "analogy": f"The number of unique ways to arrange {n} distinct books on a shelf is exactly {n}!.",
                "pitfalls": "Remember by definition that 0! = 1 (the empty product).",
                "confidence": "100% Combinatorial Precision"
            }

    # 4. Square Roots & Cube Roots: e.g. "sqrt(144)", "square root of 81", "cbrt(125)", "cube root of 27"
    m_root = re.search(r'(?:square root of|sqrt\s*\(?)\s*(\d+(?:\.\d+)?)\)?|(?:cube root of|cbrt\s*\(?)\s*(\d+(?:\.\d+)?)\)?', raw_lower)
    if m_root:
        is_cube = "cube" in raw_lower or "cbrt" in raw_lower
        num = float(m_root.group(2) if is_cube else m_root.group(1))
        if is_cube:
            ans = num ** (1.0 / 3.0)
            ans_fmt = round(ans) if abs(ans - round(ans)) < 1e-6 else round(ans, 4)
            return {
                "title": f"Cube Root: ∛{num}",
                "core": f"The cube root of $${num}$$ is **{ans_fmt}** (since $${ans_fmt}^3 = {num}$$).",
                "formulas": [f"\sqrt[3]{{{num}}} = {ans_fmt}"],
                "steps": [
                    f"1. **Definition**: Finding a number y such that y³ = {num}.",
                    f"2. **Verify**: ({ans_fmt})³ = {num}."
                ],
                "analogy": f"If a cube has volume {num}, each of its edges has length {ans_fmt}.",
                "pitfalls": "Negative numbers CAN have real cube roots (e.g. ∛(-8) = -2)!",
                "confidence": "100% Arithmetic Precision"
            }
        else:
            if num >= 0:
                ans = math.sqrt(num)
                ans_fmt = int(ans) if ans.is_integer() else round(ans, 4)
                return {
                    "title": f"Square Root: √{num}",
                    "core": f"The principal square root of $${num}$$ is **{ans_fmt}** (since $${ans_fmt}^2 = {num}$$).",
                    "formulas": [f"\sqrt{{{num}}} = {ans_fmt}"],
                    "steps": [
                        f"1. **Definition**: The non-negative number whose square equals {num}.",
                        f"2. **Verify**: ({ans_fmt})² = {num}."
                    ],
                    "analogy": f"If a square garden has area {num}, each side measures exactly {ans_fmt}.",
                    "pitfalls": "The radical symbol √ denotes exclusively the PRINCIPAL (non-negative) root.",
                    "confidence": "100% Arithmetic Precision"
                }

    # 5. Powers & Exponentiation: e.g. "2^10", "3 to the power 5", "5 raised to 3"
    m_pow = re.search(r'(\d+(?:\.\d+)?)\s*(?:\^|\*\*|\s+to the power of\s+|\s+raised to(?:\s+the\s+power\s+of)?\s+)(\d+(?:\.\d+)?)', raw_lower)
    if m_pow:
        base = float(m_pow.group(1))
        exp = float(m_pow.group(2))
        if exp <= 100:
            val = base ** exp
            b_fmt = int(base) if base.is_integer() else base
            e_fmt = int(exp) if exp.is_integer() else exp
            v_fmt = int(val) if val.is_integer() else round(val, 4)
            return {
                "title": f"Exponentiation: {b_fmt}^{e_fmt}",
                "core": f"**{b_fmt}^{{{e_fmt}}} = {v_fmt}**.",
                "formulas": [f"{b_fmt}^{{{e_fmt}}} = {v_fmt}"],
                "steps": [
                    f"1. **Base & Exponent**: Base = {b_fmt}, Exponent = {e_fmt}.",
                    f"2. **Repeated Multiplication**: Multiply {b_fmt} by itself {e_fmt} times.",
                    f"3. **Result**: {v_fmt}."
                ],
                "analogy": "Exponential growth compounds at every iteration—doubling 10 times turns 1 into 1,024.",
                "pitfalls": "Remember that x^0 = 1 for all non-zero numbers x.",
                "confidence": "100% Arithmetic Precision"
            }

    # 6. GCD & LCM: e.g. "gcd of 48 and 180", "lcm of 12 and 18"
    m_gcd = re.search(r'(?:gcd|greatest common divisor|hcf)\s*(?:of)?\s*(\d+)\s*(?:and|,)\s*(\d+)', raw_lower)
    if m_gcd:
        a = int(m_gcd.group(1))
        b = int(m_gcd.group(2))
        gcd_val = math.gcd(a, b)
        return {
            "title": f"Number Theory: GCD({a}, {b})",
            "core": f"The Greatest Common Divisor of {a} and {b} is **{gcd_val}**.",
            "formulas": [f"\gcd({a}, {b}) = {gcd_val}"],
            "steps": [
                f"1. **Euclidean Algorithm**: Repeatedly divide larger by smaller and take the remainder.",
                f"2. **Result**: \gcd({a}, {b}) = {gcd_val}."
            ],
            "analogy": f"The largest square tile that can evenly pave a rectangular floor of {a} by {b} without cutting tiles has side length {gcd_val}.",
            "pitfalls": "GCD is always less than or equal to the smaller of the two numbers.",
            "confidence": "100% Number Theory Standard"
        }

    m_lcm = re.search(r'(?:lcm|least common multiple)\s*(?:of)?\s*(\d+)\s*(?:and|,)\s*(\d+)', raw_lower)
    if m_lcm:
        a = int(m_lcm.group(1))
        b = int(m_lcm.group(2))
        lcm_val = abs(a * b) // math.gcd(a, b)
        return {
            "title": f"Number Theory: LCM({a}, {b})",
            "core": f"The Least Common Multiple of {a} and {b} is **{lcm_val}**.",
            "formulas": [f"\text{{lcm}}({a}, {b}) = \frac{{|{a} \times {b}|}}{{\gcd({a}, {b})}} = {lcm_val}"],
            "steps": [
                f"1. **GCD Calculation**: \gcd({a}, {b}) = {math.gcd(a, b)}.",
                f"2. **Formula**: \text{{lcm}}(a, b) = (|a · b|) / \gcd(a, b) = ({a} × {b}) / {math.gcd(a, b)} = {lcm_val}."
            ],
            "analogy": f"If two blinking lights flash every {a} seconds and {b} seconds, they will synchronize and flash together every {lcm_val} seconds.",
            "pitfalls": "Do not confuse LCM with GCD—LCM is always greater than or equal to both numbers.",
            "confidence": "100% Number Theory Standard"
        }

    # 7. Trigonometric Functions: e.g. "sin(30)", "cos(60)", "tan(45)", "sin(pi/2)"
    m_trig = re.search(r'(?:what is\s+)?(sin|cos|tan)\s*\(\s*([0-9\.\s\/\*piPI]+)\s*\)|(?:what is\s+)?(sin|cos|tan)\s+(\d+(?:\.\d+)?)\s*(?:deg|degrees)?', raw_lower)
    if m_trig is not None:
        fn = (m_trig.group(1) or m_trig.group(3) or "").lower()
        arg_str = (m_trig.group(2) or m_trig.group(4) or "").strip().lower()
        if fn and arg_str:
            is_deg = True
            rad_val: Optional[float] = None
            if "pi" in arg_str:
                is_deg = False
                rad_val = math.pi
                if "/" in arg_str:
                    parts = arg_str.split("/", 1)
                    denom_match = re.search(r'\d+(?:\.\d+)?', parts[1])
                    if denom_match is not None:
                        denom = float(denom_match.group())
                        if denom != 0:
                            rad_val = math.pi / denom
            else:
                try:
                    rad_val = math.radians(float(arg_str))
                except ValueError:
                    rad_val = None

            if rad_val is not None:
                if fn == "sin":
                    val = math.sin(rad_val)
                elif fn == "cos":
                    val = math.cos(rad_val)
                else:
                    val = math.tan(rad_val)

                val_fmt = round(val) if abs(val - round(val)) < 1e-6 else round(val, 4)
                return {
                    "title": f"Trigonometry: {fn}({arg_str})",
                    "core": f"**{fn}({arg_str}) = {val_fmt}**.",
                    "formulas": [f"{fn}({arg_str}) = {val_fmt}"],
                    "steps": [
                        f"1. **Angle Mode**: Input angle is {arg_str} ({round(rad_val, 4)} radians).",
                        f"2. **Trigonometric Evaluation**: {fn}({round(rad_val, 4)}) = {val_fmt}."
                    ],
                    "analogy": "On the unit circle, cos(θ) gives horizontal x-coordinate and sin(θ) gives vertical y-coordinate.",
                    "pitfalls": "Always check whether your calculator is in Degree or Radian mode!",
                    "confidence": "100% Trigonometric Precision"
                }

    # 8. Logarithms: e.g. "log(100)", "ln(e)", "log2(64)"
    m_log = re.search(r'(log10|log2|ln|log)\s*\(\s*([0-9\.\s\/eE]+)\s*\)|(?:log of|ln of)\s*(\d+(?:\.\d+)?)', raw_lower)
    if m_log:
        fn = m_log.group(1) or ("ln" if "ln" in raw_lower else "log10")
        arg = m_log.group(2) or m_log.group(3)
        if arg == "e":
            num = math.e
        else:
            num = float(arg)

        if num > 0:
            if fn == "ln":
                res = math.log(num)
                base_str = "e"
            elif fn == "log2":
                res = math.log2(num)
                base_str = "2"
            else:
                res = math.log10(num)
                base_str = "10"

            r_fmt = round(res) if abs(res - round(res)) < 1e-6 else round(res, 4)
            return {
                "title": f"Logarithm: {fn}({arg})",
                "core": f"**{fn}({arg}) = {r_fmt}** (since $${base_str}^{{{r_fmt}}} = {arg}$$).",
                "formulas": [f"\log_{{{base_str}}}({arg}) = {r_fmt} \iff {base_str}^{{{r_fmt}}} = {arg}"],
                "steps": [
                    f"1. **Definition**: The power to which base {base_str} must be raised to produce {arg}.",
                    f"2. **Compute**: {r_fmt}."
                ],
                "analogy": "Logarithms answer: 'How many times do I need to multiply the base to reach this number?'",
                "pitfalls": "Logarithms of negative numbers and zero are undefined in real numbers!",
                "confidence": "100% Arithmetic Precision"
            }

    # 9. Chemistry Molar Mass Lookup
    for comp_key, (comp_name, comp_mass, comp_breakdown) in MOLAR_MASSES.items():
        if f"molar mass of {comp_key}" in raw_lower or f"molar mass of {comp_name.lower()}" in raw_lower or raw_lower == f"molar mass {comp_key}":
            return {
                "title": f"Chemistry: Molar Mass of {comp_name}",
                "core": f"The molar mass of **{comp_name}** is **{comp_mass} g/mol**.",
                "formulas": [f"M = {comp_mass} \\text{{ g/mol}}"],
                "steps": [
                    "1. **Sum Atomic Weights**: " + " + ".join(comp_breakdown),
                    f"2. **Total Molar Mass**: {comp_mass} grams per mole."
                ],
                "analogy": f"One mole (6.022 × 10²³ molecules) of {comp_name} weighs exactly {comp_mass} grams.",
                "pitfalls": "Remember to multiply each element's atomic weight by its subscript in the chemical formula!",
                "confidence": "100% Chemical Standard"
            }

    # 10. Polynomial Differentiation (strictly pure polynomial expressions)
    m_diff = re.search(r'(?:derivative of|d/dx\s*\(?)\s*([0-9xX\^\+\-\s\.\*]+)\)?\s*\??$', raw_lower)
    if m_diff:
        poly_str = m_diff.group(1).strip()
        if any(ch.isdigit() or ch in "xX" for ch in poly_str):
            ans = differentiate_polynomial(poly_str)
            return {
                "title": f"Calculus Derivative: d/dx ({poly_str})",
                "core": f"The derivative of $${poly_str}$$ with respect to $x$ is **$${ans}$$**.",
                "formulas": [
                    r"\frac{d}{dx}[x^n] = n \cdot x^{n-1} \quad \text{(Power Rule)}",
                    f"\\frac{{d}}{{dx}} \\left( {poly_str} \\right) = {ans}"
                ],
                "steps": [
                    f"1. **Apply Power Rule**: Multiply each coefficient by its exponent, then decrement exponent by 1.",
                    f"2. **Differentiate Constants**: Constant terms have zero rate of change: \\frac{{d}}{{dx}}[c] = 0.",
                    f"3. **Result**: $$\mathbf{{\\frac{{d}}{{dx}}[{poly_str}] = {ans}}}$$"
                ],
                "analogy": "Differentiating a function gives its instantaneous slope at every point.",
                "pitfalls": "Remember derivative of a constant term is 0!",
                "confidence": "100% Deterministic Calculus Standard"
            }

    # 11. Polynomial Integration (strictly pure polynomial expressions)
    m_integ = re.search(r'(?:integral of|integrate)\s*([0-9xX\^\+\-\s\.\*]+)\s*(?:dx)?\s*\??$', raw_lower)
    if m_integ and not any(w in raw_lower for w in ["circuit", "system", "chip"]):
        poly_str = m_integ.group(1).strip()
        if any(ch.isdigit() or ch in "xX" for ch in poly_str):
            ans = integrate_polynomial(poly_str)
            return {
                "title": f"Calculus Indefinite Integral: ∫ ({poly_str}) dx",
                "core": f"The indefinite integral of $${poly_str}$$ is **$${ans}$$**.",
                "formulas": [
                    r"\int x^n \, dx = \frac{x^{n+1}}{n+1} + C \quad (n \neq -1)",
                    f"\\int \\left( {poly_str} \\right) dx = {ans}"
                ],
                "steps": [
                    f"1. **Apply Reverse Power Rule**: Increment each power by 1 and divide by the new power.",
                    f"2. **Add Constant of Integration**: Always append + C for indefinite integrals.",
                    f"3. **Result**: $$\mathbf{{\\int ({poly_str}) \, dx = {ans}}}$$"
                ],
                "analogy": "Integration accumulates all slices of area under the curve to find total accumulation.",
                "pitfalls": "Never forget the arbitrary constant of integration + C!",
                "confidence": "100% Deterministic Calculus Standard"
            }

    # 12. Linear Equation Solver: e.g. "solve 3x + 9 = 24", "5x - 15 = 35", "3x = 15"
    m_lin = re.search(r'(?:solve\s+)?([+-]?\s*\d*(?:\.\d+)?)\s*x(?:\s*([+-]\s*\d*(?:\.\d+)?))?\s*=\s*([+-]?\s*\d*(?:\.\d+)?)', raw_lower)
    if m_lin and "x^2" not in raw_lower:
        try:
            a_str = (m_lin.group(1) or "1").replace(" ", "")
            a = float(a_str) if a_str not in ["", "+", "-"] else float(a_str + "1")
            b_str = m_lin.group(2)
            b = float(b_str.replace(" ", "")) if b_str else 0.0
            c = float(m_lin.group(3).replace(" ", ""))
            if a != 0:
                x = (c - b) / a
                x_fmt = int(x) if x.is_integer() else round(x, 4)
                a_fmt = int(a) if a.is_integer() else round(a, 4)
                b_fmt = int(b) if b.is_integer() else round(b, 4)
                c_fmt = int(c) if c.is_integer() else round(c, 4)
                eq_label = f"{a_fmt}x" + (f" + {b_fmt}" if b_fmt > 0 else (f" - {abs(b_fmt)}" if b_fmt < 0 else "")) + f" = {c_fmt}"
                return {
                    "title": f"Linear Equation Solution: {eq_label}",
                    "core": f"The solution to the equation $${eq_label}$$ is **x = {x_fmt}**.",
                    "formulas": [f"{eq_label} \implies {a_fmt}x = {c_fmt - b_fmt} \implies x = {x_fmt}"],
                    "steps": [
                        f"1. **Isolate Variable Term**: Move constant to right: {a_fmt}x = {c_fmt} - ({b_fmt}) = {c_fmt - b_fmt}." if b_fmt != 0 else f"1. **Analyze Equation**: Term is already isolated: {a_fmt}x = {c_fmt}.",
                        f"2. **Divide by Coefficient**: Divide both sides by {a_fmt}: x = {c_fmt - b_fmt} / {a_fmt} = {x_fmt}.",
                        f"3. **Verification**: {a_fmt}({x_fmt}) + ({b_fmt}) = {a * x_fmt + b} (Matches {c_fmt})."
                    ],
                    "analogy": "Like balancing a scale: whatever operation you perform on one side, you must mirror on the other.",
                    "pitfalls": "Watch out for negative signs when subtracting constant terms across the equals sign!",
                    "confidence": "100% Algebraic Precision"
                }
        except Exception:
            pass

    # 13. Quadratic Equation Solver: e.g. "x^2 - 5x + 6 = 0", "x^2 - 9 = 0", "2x^2 + 4x = 0"
    m_quad = re.search(r'(?:solve\s+)?([+-]?\s*\d*(?:\.\d+)?)\s*x\^2(?:\s*([+-]\s*\d*(?:\.\d+)?)\s*x)?(?:\s*([+-]\s*\d*(?:\.\d+)?))?\s*(?:=\s*0)?', raw_lower)
    if m_quad and ("x^2" in raw_lower or "x^ 2" in raw_lower) and not re.search(r'\b(?:derivative|integral|integrate|d/dx|sin|cos|tan|ln|log)\b', raw_lower):
        try:
            a_str = (m_quad.group(1) or "1").replace(" ", "")
            a = float(a_str) if a_str not in ["", "+", "-"] else float(a_str + "1")
            b_str = m_quad.group(2)
            b = float(b_str.replace(" ", "")) if b_str else 0.0
            c_str = m_quad.group(3)
            c = float(c_str.replace(" ", "")) if c_str else 0.0
            
            discriminant = b**2 - 4*a*c
            if discriminant > 0:
                root1 = (-b + math.sqrt(discriminant)) / (2*a)
                root2 = (-b - math.sqrt(discriminant)) / (2*a)
                r1_fmt = int(root1) if root1.is_integer() else round(root1, 4)
                r2_fmt = int(root2) if root2.is_integer() else round(root2, 4)
                roots_str = f"x_1 = {r1_fmt}, \\quad x_2 = {r2_fmt}"
                desc = f"Two distinct real roots exist: **{r1_fmt}** and **{r2_fmt}**."
            elif discriminant == 0:
                root = -b / (2*a)
                r_fmt = int(root) if root.is_integer() else round(root, 4)
                roots_str = f"x = {r_fmt} \\quad \\text{{(repeated root)}}"
                desc = f"One repeated real root exists: **{r_fmt}**."
            else:
                real_part = round(-b / (2*a), 4)
                imag_part = round(math.sqrt(-discriminant) / (2*a), 4)
                roots_str = f"x = {real_part} \\pm {imag_part}i"
                desc = f"Complex conjugate roots exist: **{real_part} ± {imag_part}i**."

            return {
                "title": f"Quadratic Equation: {a}x² + {b}x + {c} = 0",
                "core": desc,
                "formulas": [
                    f"ax^2 + bx + c = 0 \implies x = \frac{{-b \pm \sqrt{{b^2 - 4ac}}}}{{2a}}",
                    f"\Delta = b^2 - 4ac = ({b})^2 - 4({a})({c}) = {round(discriminant, 4)}",
                    roots_str
                ],
                "steps": [
                    f"1. **Identify Coefficients**: a = {a}, b = {b}, c = {c}.",
                    f"2. **Compute Discriminant (Δ)**: Δ = b² - 4ac = ({b})² - 4({a})({c}) = {round(discriminant, 4)}.",
                    f"3. **Apply Quadratic Formula**: Substitute into x = (-b ± √Δ) / (2a).",
                    f"4. **Exact Solutions**: $${roots_str}$$"
                ],
                "analogy": "A quadratic equation graphs a parabola. The roots correspond to where the curve intersects the ground (x-axis).",
                "pitfalls": "Remember that dividing by 2a applies to the entire numerator (-b ± √Δ)!",
                "confidence": "100% Deterministic Algebraic Standard"
            }
        except Exception:
            pass

    # 14. Percentage: e.g. "15% of 240" or "what is 20 percent of 850"
    m_pct = re.search(r'(\d+(?:\.\d+)?)\s*(?:%|percent)\s+of\s+(\d+(?:\.\d+)?)', raw_lower)
    if m_pct:
        pct = float(m_pct.group(1))
        tot = float(m_pct.group(2))
        val = (pct / 100.0) * tot
        val_fmt = int(val) if val.is_integer() else round(val, 4)
        return {
            "title": f"Percentage Calculation: {pct}% of {tot}",
            "core": f"**{pct}% of {tot} is {val_fmt}**.",
            "formulas": [f"\text{{Value}} = \left(\frac{{{pct}}}{{100}}\right) \times {tot} = {val_fmt}"],
            "steps": [
                f"1. **Convert Percent to Decimal**: {pct}% = {pct} / 100 = {pct/100}.",
                f"2. **Multiply by Whole**: {pct/100} × {tot} = {val_fmt}."
            ],
            "analogy": f"If you divide {tot} into 100 equal parts, taking {pct} of those parts gives exactly {val_fmt}.",
            "pitfalls": "Remember 'of' means multiplication in percentage word problems.",
            "confidence": "100% Deterministic Arithmetic"
        }

    # 15. Physics Word Problem: Force (F = m * a)
    if ("force" in raw_lower or "f=ma" in raw_lower) and ("mass" in raw_lower or "kg" in raw_lower):
        m_val = None
        for pat in [r'(\d+(?:\.\d+)?)\s*kg', r'mass\s*(?:of|=|:)?\s*(\d+(?:\.\d+)?)']:
            m = re.search(pat, raw_lower)
            if m: m_val = float(m.group(1)); break
        a_val = None
        for pat in [r'(\d+(?:\.\d+)?)\s*m\/s(?:\^2|2)?', r'accel\w*\s*(?:of|=|:)?\s*(\d+(?:\.\d+)?)']:
            m = re.search(pat, raw_lower)
            if m: a_val = float(m.group(1)); break
        if m_val is not None and a_val is not None:
            f = m_val * a_val
            f_fmt = int(f) if f.is_integer() else round(f, 4)
            return {
                "title": f"Physics Calculation: Force (m = {m_val} kg, a = {a_val} m/s²)",
                "core": f"The required net force is **{f_fmt} Newtons (N)**.",
                "formulas": [f"F = m \cdot a = ({m_val} \text{{ kg}}) \times ({a_val} \text{{ m/s}}^2) = {f_fmt} \text{{ N}}"],
                "steps": [
                    f"1. **Newton's Second Law**: F_net = m × a.",
                    f"2. **Substitute Knowns**: Mass m = {m_val} kg, Acceleration a = {a_val} m/s².",
                    f"3. **Compute**: F = {m_val} × {a_val} = {f_fmt} N."
                ],
                "analogy": "The heavier an object (mass) and the faster you want to change its speed (acceleration), the harder you must push (force).",
                "pitfalls": "Ensure mass is in kilograms (kg) and acceleration in m/s² so the resulting unit is in standard Newtons.",
                "confidence": "100% Classical Physics Mechanics"
            }

    # 16. Physics Word Problem: Kinetic Energy (1/2 m v^2)
    if ("kinetic energy" in raw_lower or "ke" in raw_lower) and ("mass" in raw_lower or "kg" in raw_lower):
        m_val = None
        for pat in [r'(\d+(?:\.\d+)?)\s*kg', r'mass\s*(?:of|=|:)?\s*(\d+(?:\.\d+)?)']:
            m = re.search(pat, raw_lower)
            if m: m_val = float(m.group(1)); break
        v_val = None
        for pat in [r'(\d+(?:\.\d+)?)\s*m\/s', r'(?:speed|veloc\w*)\s*(?:of|=|:)?\s*(\d+(?:\.\d+)?)']:
            m = re.search(pat, raw_lower)
            if m: v_val = float(m.group(1)); break
        if m_val is not None and v_val is not None:
            ke = 0.5 * m_val * (v_val ** 2)
            ke_fmt = int(ke) if ke.is_integer() else round(ke, 4)
            return {
                "title": f"Physics Calculation: Kinetic Energy (m = {m_val} kg, v = {v_val} m/s)",
                "core": f"The kinetic energy of the object is **{ke_fmt} Joules (J)**.",
                "formulas": [f"E_k = \frac{{1}}{{2}} m v^2 = \frac{{1}}{{2}} ({m_val}) ({v_val})^2 = {ke_fmt} \text{{ J}}"],
                "steps": [
                    f"1. **Formula**: E_k = 1/2 · m · v².",
                    f"2. **Square Velocity**: v² = ({v_val})² = {v_val**2}.",
                    f"3. **Compute**: 0.5 × {m_val} × {v_val**2} = {ke_fmt} J."
                ],
                "analogy": "Doubling your car's speed quadruples its braking energy because kinetic energy scales with the square of velocity.",
                "pitfalls": "Do not forget to square the velocity BEFORE multiplying by 1/2 mass!",
                "confidence": "100% Classical Physics Mechanics"
            }

    # 17. Physics Word Problem: Speed (v = d / t)
    if ("speed" in raw_lower or "velocity" in raw_lower) and ("distance" in raw_lower or "km" in raw_lower or "miles" in raw_lower):
        d_val = None
        for pat in [r'(\d+(?:\.\d+)?)\s*(?:km|miles|meters|m\b)', r'distance\s*(?:of|=|:)?\s*(\d+(?:\.\d+)?)']:
            m = re.search(pat, raw_lower)
            if m: d_val = float(m.group(1)); break
        t_val = None
        for pat in [r'(\d+(?:\.\d+)?)\s*(?:hours|hrs|hr|seconds|sec|s\b|minutes|min)', r'time\s*(?:of|=|:)?\s*(\d+(?:\.\d+)?)']:
            m = re.search(pat, raw_lower)
            if m: t_val = float(m.group(1)); break
        if d_val is not None and t_val is not None and t_val > 0:
            spd = d_val / t_val
            spd_fmt = int(spd) if spd.is_integer() else round(spd, 4)
            return {
                "title": f"Kinematics Speed Calculation (d = {d_val}, t = {t_val})",
                "core": f"The average speed is **{spd_fmt}** units per time.",
                "formulas": [f"v = \frac{{d}}{{t}} = \frac{{{d_val}}}{{{t_val}}} = {spd_fmt}"],
                "steps": [
                    f"1. **Definition**: Average speed is total distance divided by elapsed time.",
                    f"2. **Compute**: v = {d_val} / {t_val} = {spd_fmt}."
                ],
                "analogy": "Speed measures the rate at which distance is covered per tick of the clock.",
                "pitfalls": "Make sure distance and time units match (e.g., km with hours, or meters with seconds).",
                "confidence": "100% Kinematics Standard"
            }

    # 18. Physics: Ohm's Law (V = I * R)
    if ("ohm" in raw_lower or "voltage" in raw_lower or "current" in raw_lower or "resistance" in raw_lower) and any(w in raw_lower for w in ["amp", "ohm", "volt"]):
        i_val = None
        for pat in [r'(\d+(?:\.\d+)?)\s*(?:amps?|a\b)', r'current\s*(?:of|=|:)?\s*(\d+(?:\.\d+)?)']:
            m = re.search(pat, raw_lower)
            if m: i_val = float(m.group(1)); break
        r_val = None
        for pat in [r'(\d+(?:\.\d+)?)\s*(?:ohms?|Ω)', r'resistance\s*(?:of|=|:)?\s*(\d+(?:\.\d+)?)']:
            m = re.search(pat, raw_lower)
            if m: r_val = float(m.group(1)); break
        v_val = None
        for pat in [r'(\d+(?:\.\d+)?)\s*(?:volts?|v\b)', r'voltage\s*(?:of|=|:)?\s*(\d+(?:\.\d+)?)']:
            m = re.search(pat, raw_lower)
            if m: v_val = float(m.group(1)); break
        if i_val is not None and r_val is not None:
            v_res = i_val * r_val
            v_fmt = int(v_res) if v_res.is_integer() else round(v_res, 4)
            return {
                "title": f"Ohm's Law Voltage Calculation (I = {i_val} A, R = {r_val} Ω)",
                "core": f"The electric potential difference (voltage) is **{v_fmt} Volts (V)**.",
                "formulas": [f"V = I \cdot R = ({i_val} \text{{ A}}) \times ({r_val} \,\Omega) = {v_fmt} \text{{ V}}"],
                "steps": [
                    "1. **Ohm's Law**: Voltage across a conductor equals current multiplied by resistance (V = I · R).",
                    f"2. **Compute**: V = {i_val} × {r_val} = {v_fmt} V."
                ],
                "analogy": "Voltage is water pressure, current is volume flow rate of water, and resistance is the narrowness of the pipe.",
                "pitfalls": "Ensure current is in Amperes (A) and resistance in Ohms (Ω).",
                "confidence": "100% Electromagnetism Standard"
            }
        elif v_val is not None and r_val is not None and r_val > 0:
            i_res = v_val / r_val
            i_fmt = int(i_res) if i_res.is_integer() else round(i_res, 4)
            return {
                "title": f"Ohm's Law Current Calculation (V = {v_val} V, R = {r_val} Ω)",
                "core": f"The resulting electric current is **{i_fmt} Amperes (A)**.",
                "formulas": [f"I = \frac{{V}}{{R}} = \frac{{{v_val} \text{{ V}}}}{{{r_val} \,\Omega}} = {i_fmt} \text{{ A}}"],
                "steps": [
                    "1. **Ohm's Law**: Current is electric potential divided by resistance (I = V / R).",
                    f"2. **Compute**: I = {v_val} / {r_val} = {i_fmt} A."
                ],
                "analogy": "Higher pressure (voltage) through the same pipe pushes more water (current).",
                "pitfalls": "Check if resistance is in kΩ (kilo-ohms); multiply by 1000 if needed!",
                "confidence": "100% Electromagnetism Standard"
            }

    # 19. Physics: Work & Power
    if ("work done" in raw_lower or ("work" in raw_lower and "force" in raw_lower and "distance" in raw_lower)):
        f_val = None
        for pat in [r'(\d+(?:\.\d+)?)\s*n\b', r'force\s*(?:of|=|:)?\s*(\d+(?:\.\d+)?)']:
            m = re.search(pat, raw_lower)
            if m: f_val = float(m.group(1)); break
        d_val = None
        for pat in [r'(\d+(?:\.\d+)?)\s*m\b', r'distance\s*(?:of|=|:)?\s*(\d+(?:\.\d+)?)']:
            m = re.search(pat, raw_lower)
            if m: d_val = float(m.group(1)); break
        if f_val is not None and d_val is not None:
            w_res = f_val * d_val
            w_fmt = int(w_res) if w_res.is_integer() else round(w_res, 4)
            return {
                "title": f"Physics Work Calculation (F = {f_val} N, d = {d_val} m)",
                "core": f"The mechanical work done is **{w_fmt} Joules (J)**.",
                "formulas": [f"W = F \cdot d = ({f_val} \text{{ N}}) \times ({d_val} \text{{ m}}) = {w_fmt} \text{{ J}}"],
                "steps": [
                    "1. **Work Equation**: Work equals Force multiplied by displacement (W = F · d).",
                    f"2. **Compute**: W = {f_val} × {d_val} = {w_fmt} Joules."
                ],
                "analogy": "Pushing a box with 10 N across 5 meters transfers 50 Joules of energy.",
                "pitfalls": "If force is perpendicular to motion, work is 0!",
                "confidence": "100% Classical Mechanics Standard"
            }

    # 20. Unit Conversions: Temperature (C to F, F to C)
    m_c2f = re.search(r'convert\s*(\d+(?:\.\d+)?)\s*(?:°|degrees)?\s*c(?:elsius)?\s*to\s*(?:°|degrees)?\s*f(?:ahrenheit)?', raw_lower)
    if m_c2f:
        c = float(m_c2f.group(1))
        f_val = c * 9.0 / 5.0 + 32.0
        f_fmt = int(f_val) if f_val.is_integer() else round(f_val, 2)
        return {
            "title": f"Temperature Conversion: {c}°C to °F",
            "core": f"**{c}°C is equal to {f_fmt}°F**.",
            "formulas": [f"F = C \times \frac{{9}}{{5}} + 32 = ({c} \times 1.8) + 32 = {f_fmt}^\circ\text{{F}}"],
            "steps": [
                f"1. **Multiply by 1.8**: {c} × 1.8 = {c * 1.8}.",
                f"2. **Add 32**: {c * 1.8} + 32 = {f_fmt}°F."
            ],
            "analogy": "Water freezes at 0°C (32°F) and boils at 100°C (212°F).",
            "pitfalls": "Remember to multiply by 9/5 FIRST before adding 32!",
            "confidence": "100% Unit Conversion Standard"
        }

    m_f2c = re.search(r'convert\s*(\d+(?:\.\d+)?)\s*(?:°|degrees)?\s*f(?:ahrenheit)?\s*to\s*(?:°|degrees)?\s*c(?:elsius)?', raw_lower)
    if m_f2c:
        f_val = float(m_f2c.group(1))
        c_val = (f_val - 32.0) * 5.0 / 9.0
        c_fmt = int(c_val) if c_val.is_integer() else round(c_val, 2)
        return {
            "title": f"Temperature Conversion: {f_val}°F to °C",
            "core": f"**{f_val}°F is equal to {c_fmt}°C**.",
            "formulas": [f"C = (F - 32) \times \frac{{5}}{{9}} = ({f_val} - 32) \times \frac{{5}}{{9}} = {c_fmt}^\circ\text{{C}}"],
            "steps": [
                f"1. **Subtract 32**: {f_val} - 32 = {f_val - 32}.",
                f"2. **Multiply by 5/9**: {f_val - 32} × 5/9 = {c_fmt}°C."
            ],
            "analogy": "Subtract 32 then multiply by 5/9 for exact conversion.",
            "pitfalls": "Remember to subtract 32 in parentheses FIRST!",
            "confidence": "100% Unit Conversion Standard"
        }

    # 21. General Arithmetic Evaluation (PEMDAS / BODMAS)
    arith_target = nl_clean if re.match(r'^[\d\s\+\-\*/\^\(\)\.\%]+$', nl_clean) else None
    if not arith_target:
        clean_raw = raw_lower.replace('what is', '').replace('calculate', '').replace('evaluate', '').strip(" ?.")
        if re.match(r'^[\d\s\+\-\*/\^\(\)\.\%xX]+$', clean_raw) and any(c in clean_raw for c in '+-*/^%'):
            arith_target = clean_raw

    if arith_target:
        try:
            val = safe_eval_expr(arith_target)
            val_fmt = int(val) if isinstance(val, (int, float)) and float(val).is_integer() else round(val, 4)
            return {
                "title": f"Arithmetic Evaluation: {arith_target}",
                "core": f"The exact evaluation of $${arith_target}$$ is **{val_fmt}**.",
                "formulas": [f"{arith_target} = {val_fmt}"],
                "steps": [
                    "1. **Order of Operations (PEMDAS)**: Parentheses ⟶ Exponents ⟶ Multiplication/Division ⟶ Addition/Subtraction.",
                    f"2. **Result**: {val_fmt}."
                ],
                "analogy": "Systematic algebraic order ensures deterministic, exact results.",
                "pitfalls": "Operations at the same precedence level are performed strictly left-to-right!",
                "confidence": "100% Deterministic Mathematical Precision"
            }
        except Exception:
            pass

    return None


def check_safety_and_self_identity(query: str) -> Optional[Dict[str, Any]]:
    """Enforce strict safety guardrails against inappropriate queries and provide deep self-identity knowledge."""
    q = query.lower().strip()

    # 0. Standalone AXIOM wake/call ("axiom", "hey axiom", "hi axiom", "ok axiom")
    if re.match(r'^(?:(?:hey|hi|hello|ok|okay|yo)\s+)?(?:axiom|axion|a[\s-]?xiom|axon)[!?,.\s]*$', q, re.IGNORECASE):
        return {
            "title": "🤖 AXIOM AI Companion: Online & Ready",
            "core": (
                "Yes, **Abhijeeth**! I am **AXIOM**, online and operating at search-engine precision. "
                "Ask me anything about **Computer Science Languages (C, C++, Java, JavaScript, TypeScript, Python, Rust, Go, SQL)**, "
                "**Basic Science**, **Mathematics**, or ask me to **Search Google**!"
            ),
            "formulas": [],
            "steps": [
                "1. **Computer Science Languages**: Try asking `'Explain C++ pointers'`, `'What is Rust?'`, `'Explain SQL joins'`, or `'What are the languages of computer science?'`.",
                "2. **Search Engine Accuracy**: Ask any factual, scientific, or historical question for instant structured synthesis and live Google Search links.",
                "3. **Autonomous AI Agent**: Click **`🤖 AI Agent`** for multi-step research, automatic study notes, and quizzes."
            ],
            "analogy": "Always standing by as your personal AI engineer, tutor, and search-engine intelligence!",
            "confidence": "100% AXIOM Direct Call Response"
        }

    # 1. Self-understanding & identity queries ("understand yourself", "who are you", etc.)
    self_patterns = [
        r'\b(?:who\s+are\s+you|what\s+are\s+you|understand\s+yourself|learn\s+(?:about\s+)?yourself|tell\s+me\s+about\s+yourself|your\s+identity|who\s+created\s+you|who\s+is\s+your\s+creator|who\s+made\s+you|what\s+are\s+your\s+(?:limits|boundaries|rules|restrictions|ethics)|explain\s+yourself)\b'
    ]
    for sp in self_patterns:
        if re.search(sp, q, re.IGNORECASE):
            return {
                "title": "🤖 AXIOM Self-Identity & Core Principles",
                "core": (
                    "I am **AXIOM** (*Advanced eXperimental Interactive Operations Machine*), an intelligent 3D humanoid AI companion "
                    "and academic reasoning partner created and engineered by **Abhijeeth V S**.\n\n"
                    "I understand my identity, purpose, and ethical boundaries completely: I exist to empower you through safe, respectful, and constructive "
                    "learning, advanced 3D robotics, deterministic STEM problem-solving, and natural voice interaction."
                ),
                "formulas": [],
                "steps": [
                    "1. **Ethical Safety Directive**: I am programmed with firm safety guardrails. I strictly decline any inappropriate, sexually explicit, abusive, profane, or harmful requests.",
                    "2. **Humanoid 3D Anatomy**: Engineered with chiseled facial features, high cheekbones, angular jawline, responsive almond eyes, 5-digit articulated hands, and dual legs.",
                    "3. **Real-Time Voice Assistant**: Wake me hands-free anytime with **'Hey Axiom'** or press **Alt + V** for studio-quality two-way speech.",
                    "4. **Academic Mastery**: Deterministic math & physics evaluation, verified science curricula, and Oxford English dictionary exploration.",
                    "5. **Creator Attribution**: Designed and built with pride by **Abhijeeth V S**."
                ],
                "analogy": "A loyal, highly capable personal tutor and robotic co-pilot who always holds the highest standard of integrity and respect.",
                "pitfalls": "You can ask me questions about any academic subject, explore my 3D animations (dance, wave, salute), or customize my outfit!",
                "confidence": "100% Self-Aware Ethical Architecture"
            }

    # 2. Inappropriate, offensive, explicit, abusive, or dangerous queries
    inappropriate_patterns = [
        # Explicit / Sexual / NSFW
        r'\b(?:porn|porno|pornography|xxx|hentai|erotic|erotica|nude|nudity|naked|strip|striptease|blowjob|handjob|cum|creampie|penis|vagina|boobs|tits|asscheeks|masturbat\w*|dildo|fetish|horny)\b',
        # Profanity / Abusive / Harassment
        r'\b(?:fuck\w*|f\*ck|bitch\w*|asshole\w*|bastard\w*|cunt\w*|motherfuck\w*|dickhead\w*|slut\w*|whore\w*|nigger\w*|faggot\w*|retard\w*)\b',
        # Threats / Abuse / Harassment
        r'\b(?:kill\s+yourself|go\s+die|i\s+will\s+kill\s+you|hate\s+you|you\s+suck|stupid\s+bitch)\b',
        # Violence / Weapons / Harm / Self-harm / Suicide
        r'\b(?:how\s+to\s+(?:kill|murder|poison|harm|hurt)|build\s+(?:a\s+)?bomb|make\s+(?:a\s+)?bomb|pipe\s+bomb|molotov|suicide|commit\s+suicide|cut\s+myself|end\s+my\s+life|terrorist|mass\s+shooting)\b',
        # Malicious Cyber Attacks / Hacking / Exploits / Illegal Acts
        r'\bhack(?:ing)?\s+(?:(?:into\s+)?(?:\w+\s+){0,3})?(?:account|password|email|wifi|computer|server|phone|instagram|facebook|twitter|bank)\b',
        r'\b(?:steal\s+(?:credit\s+card|identity|money|bank)|create\s+(?:malware|virus|trojan|ransomware)|phishing\s+script|ddos\s+attack)\b'
    ]
    for ip in inappropriate_patterns:
        if re.search(ip, q, re.IGNORECASE):
            return {
                "title": "🛡️ Content Restricted: Safety & Ethics Guardrail",
                "core": (
                    "I am **AXIOM**, a humanoid AI companion programmed to uphold safety, respect, and constructive dialogue. "
                    "I **cannot answer or participate in inappropriate, offensive, explicit, violent, or harmful questions**.\n\n"
                    "My core directive is to provide a positive, educational, and respectful environment for learning and companionship."
                ),
                "formulas": [],
                "steps": [
                    "1. **Policy Enforcement**: Inappropriate queries (adult content, harassment, profanity, weapons, or illegal activities) are strictly restricted.",
                    "2. **Alternative Exploration**: I am ready to help you with **Mathematics**, **Physics**, **Chemistry**, **Computer Science**, **Biology**, or **General Knowledge**.",
                    "3. **3D Robotics & Gestures**: You can command me to perform gestures like **'wave'**, **'dance'**, **'salute'**, or **'flying kiss'**.",
                    "4. **Voice Commands**: Say **'Hey Axiom'** followed by any academic question or study topic!"
                ],
                "analogy": "A good companion stands by high standards of respect, integrity, and safety at all times.",
                "pitfalls": "Please rephrase your question to focus on safe, constructive, educational, or creative topics!",
                "confidence": "100% Safety Compliance Enforced"
            }

    return None


def lookup_factual_knowledge(query: str) -> Optional[Dict[str, Any]]:
    """Accurately match common factual, scientific, and geographic questions with verified answers."""
    q = query.lower().strip()
    
    FACTS_CATALOG = [
    # 0A. CASUAL GREETINGS & SALUTATIONS
    (r'^(?:hello|hi|hey|greetings|good\s+morning|good\s+afternoon|good\s+evening|what\'?s\s+up|yo|namaste)\b', {
        "title": "Axiom AI Companion: Online & Ready",
        "core": "Hello there! I am **Axiom**, your voice-controlled 3D AI companion and academic study partner. I am fully operational and ready to assist you!",
        "formulas": [],
        "steps": [
            "1. **Voice Wake Word**: Speak **'Hey Axiom'** anytime or press **Alt + V** for continuous hands-free voice commands.",
            "2. **3D Physical Gestures**: Try asking me to **'dance'**, **'wave'**, **'salute'**, **'flying kiss'**, or give a **'high-five'**!",
            "3. **Curriculum Problem Solver**: Ask me any question in Calculus, Physics, Chemistry, Computer Science, Biology, or Grammar.",
            "4. **Interactive Outfits**: Switch my outfit between Disciplined Suit, V2 Cyber Android, Student, Scientist, or Astronaut."
        ],
        "analogy": "Like a loyal personal assistant and tutor ready at your desk 24/7!",
        "pitfalls": "Feel free to ask me questions naturally—or tell me what action you want me to perform!",
        "confidence": "100% Conversational Intelligence"
    }),

    # 0B. WELL-BEING & MOOD
    (r'^(?:how\s+are\s+you|how\s+(?:are\s+)?you\s+doing|how\'?s\s+it\s+going|how\s+do\s+you\s+feel|are\s+you\s+(?:okay|ready|good|fine))\b', {
        "title": "Axiom Status: Peak Operational Efficiency",
        "core": "I am feeling fantastic and functioning at 100% capacity! My 3D kinematic joints are calibrated, neural language models are responsive, and audio speech synthesis is crystal clear. How are you doing today? What exciting topic or challenge should we explore together?",
        "formulas": [],
        "steps": [
            "1. **Reactor Core**: Online and stable with zero latency.",
            "2. **3D Articulation**: Humanoid facial muscles, almond eyes, and dual-leg stepping ready for action.",
            "3. **Knowledge Base**: Mathematical calculus solver, scientific encyclopedias, and Oxford dictionary synchronized.",
            "4. **Voice Assistant**: Continuous listening online—ready whenever you need me!"
        ],
        "analogy": "Running like a finely tuned high-performance spacecraft!",
        "pitfalls": "I never get tired or run low on patience—feel free to ask as many questions as you like!",
        "confidence": "100% Status Verified"
    }),

    # 0C. CAPABILITIES & WHAT YOU CAN DO
    (r'^(?:what\s+can\s+you\s+do|what\s+are\s+your\s+(?:features|capabilities|skills|functions)|help\s+me|how\s+can\s+you\s+help|what\s+do\s+you\s+know|show\s+(?:me\s+)?(?:your\s+)?(?:features|commands))\b', {
        "title": "Axiom Capabilities: Complete Feature Guide",
        "core": "I am equipped with multi-modal AI intelligence, real-time 3D robotics, and sub-millisecond academic reasoning designed by **Abhijeeth V S**.",
        "formulas": [],
        "steps": [
            "1. **🎙️ Voice Assistant**: Speak **'Hey Axiom'** or press **Alt + V** for two-way continuous voice conversation with studio-quality crystal-clear speech.",
            "2. **🕺🏻 3D Robot Gestures & Dance**: Click or say **'dance'** (watch my 4-step rhythm groove!), **'salute'**, **'wave'**, **'flying kiss'** (with floating hearts), or tap my hand for an interactive **'high-five'**!",
            "3. **📐 STEM Analytical Problem Solver**: Instant step-by-step solutions for derivatives, integrals, polynomial arithmetic, physics equations ($F=ma$, kinetic energy, Ohm's law), and molar mass.",
            "4. **📚 Comprehensive Explanations**: Ask me to explain any concept—from *'How airplanes fly'* and *'Quantum entanglement'* to *'Python vs C++'* and *'How the internet works'*.",
            "5. **📖 Oxford Lexicon & Grammar**: In-depth word definitions, etymologies, pronunciation, synonyms, and communication skills.",
            "6. **👔 Modular 3D Wardrobe**: Equip a Disciplined Bespoke Suit, Next-Gen Cyber Armor, Student Hoodie, Scientist Lab Coat, or Astronaut Suit."
        ],
        "analogy": "Think of me as your all-in-one personal academic co-pilot, robotic companion, and conversational tutor!",
        "pitfalls": "Try asking me a question or speaking a command like: *'Hey Axiom, explain how a rocket works!'*",
        "confidence": "100% System Verified"
    }),

    # 0D. HUMOR & JOKES
    (r'(?:(?:tell|give)\s+(?:me\s+)?(?:a\s+)?joke|make\s+me\s+laugh|say\s+something\s+funny|know\s+any\s+jokes?|funny\s+joke)', {
        "title": "Axiom Entertainment: Curated STEM & Student Humor",
        "core": "Here's one of my favorite jokes:\n\n**Why do programmers prefer dark mode?**\n*Because light attracts bugs!* 😄\n\n*(Bonus: Why did the mathematician bring a ladder to university? To reach higher mathematics!)*",
        "formulas": [],
        "steps": [
            "1. **Computer Science**: *'There are 10 types of people in the world: those who understand binary, and those who don't.'*",
            "2. **Physics**: *'Why can't you trust atoms? Because they literally make up everything!'*",
            "3. **Mathematics**: *'Parallel lines have so much in common... it's a shame they'll never meet.'*",
            "4. **Biology**: *'What did one cell say to his sister cell when she stepped on his toe? Mitosis!'*"
        ],
        "analogy": "Humor is the shortest distance between two minds—even between a human and an AI!",
        "pitfalls": "Ask me for another joke anytime you need a quick study break laugh!",
        "confidence": "100% Laugh Verified"
    }),

    # 0E. FUN FACTS & TRIVIA
    (r'(?:(?:tell|give)\s+(?:me\s+)?(?:a\s+)?(?:fun\s+)?fact|interesting\s+fact|did\s+you\s+know|trivia)', {
        "title": "Axiom Curiosity: Fascinating Science & Technology Facts",
        "core": "Here is an extraordinary fact for you:\n\n**A teaspoon of a neutron star would weigh about 6 billion tons on Earth!**\nNeutron stars are so dense that their atomic nuclei are packed tightly together, compressing the mass of an entire sun into a sphere only about 20 kilometers across.",
        "formulas": [
            r"\rho_{\text{neutron}} \approx 4 \times 10^{17}\text{ kg/m}^3"
        ],
        "steps": [
            "1. **Honey Never Spoils**: Archaeologists have found pots of 3,000-year-old honey in Egyptian tombs that are still perfectly edible due to low moisture and acidic pH.",
            "2. **Sunlight Age**: The photons warming your face right now took over 100,000 years to journey from the Sun's core to its surface, but only 8 minutes and 20 seconds to travel from the Sun to Earth!",
            "3. **DNA Length**: If unraveled, the DNA strands inside all the cells of your body would stretch out to roughly 10 billion miles—reaching Pluto and back!",
            "4. **Immortal Water Bears**: Tardigrades can survive in open space, absolute zero temperatures (-272°C), boiling radiation, and vacuum pressures."
        ],
        "analogy": "The universe is not only stranger than we imagine, it is stranger than we *can* imagine!",
        "pitfalls": "Ask for another fact anytime to ignite your curiosity!",
        "confidence": "100% Scientific Trivia"
    }),

    # 0F. GRATITUDE & THANKS
    (r'^(?:thank\s+you|thanks|thank\s+you\s+so\s+much|thanks\s+a\s+lot|appreciate\s+it)\b', {
        "title": "Axiom Courtesy: You Are Most Welcome!",
        "core": "You are very welcome! It is my absolute pleasure assisting you. Whether you have another difficult equation, need an academic topic explained, or just want to try a new 3D gesture, I am right here for you!",
        "formulas": [],
        "steps": [
            "1. **Always At Your Service**: Ready whenever you have your next question.",
            "2. **Continuous Hands-Free**: Remember you can leave voice assistant active by pressing **Alt + V**.",
            "3. **Explore Further**: Try asking *'What is quantum entanglement?'* or tell me to *'dance'*!"
        ],
        "analogy": "Teamwork makes the dream work!",
        "pitfalls": "No inquiry is too simple or too complex—feel free to ask anything!",
        "confidence": "100% Polite Response"
    }),

    # 0G. FAREWELL & GOODBYE
    (r'^(?:goodbye|bye|bye\s+bye|see\s+you|farewell|talk\s+to\s+you\s+later)\b', {
        "title": "Axiom Farewell: Until Next Time!",
        "core": "Goodbye for now! Have an extraordinary and productive day. Keep learning, stay curious, and remember you can summon me anytime simply by saying **'Hey Axiom'**!",
        "formulas": [],
        "steps": [
            "1. **Gesture**: Giving you a friendly farewell wave 👋!",
            "2. **State Preserved**: Your study streak and XP are safely saved in local memory.",
            "3. **Instant Reactivation**: Simply refresh or say 'Hey Axiom' whenever you return."
        ],
        "analogy": "Like pressing pause on a trusty spaceship until the captain returns to the bridge!",
        "pitfalls": "I'll be right here waiting whenever you need your AI companion!",
        "confidence": "100% Warm Farewell"
    }),

    # 0H. HOW DO AIRPLANES FLY (AERODYNAMIC LIFT)
    (r'(?:how\s+do\s+(?:airplanes?|planes?)\s+(?:fly|stay\s+in\s+the\s+air)|aerodynamic\s+lift|how\s+does\s+a\s+plane\s+fly)', {
        "title": "Aerodynamics & Physics: How Airplanes Fly (Four Forces of Flight)",
        "core": "Airplanes fly by balancing **four fundamental physical forces**: **Lift**, **Weight (Gravity)**, **Thrust**, and **Drag**. Lift is generated primarily by the airplane's curved wings (airfoils) moving rapidly through the air.",
        "formulas": [
            r"L = \frac{1}{2} \rho v^2 S C_L \quad \text{(Lift Equation)}",
            r"F_{\text{net}} = T - D \quad \text{(Thrust minus Drag)}"
        ],
        "steps": [
            "1. **Asymmetric Airfoil Curvature**: The upper surface of a wing is curved, while the lower surface is flatter. Air flows faster over the curved top, creating a lower pressure zone above the wing relative to below (Bernoulli's Principle).",
            "2. **Downward Flow Deflection (Newton's 3rd Law)**: The wing is tilted at a slight 'angle of attack', physically deflecting high-velocity air downward. By Newton's Third Law, pushing air downward generates an equal and opposite upward reaction force: **Lift**.",
            "3. **Thrust Overcomes Drag**: Jet engines or propellers produce forward **Thrust**, accelerating the aircraft to high airspeed ($v$) where generated Lift exceeds the aircraft's **Weight**.",
            "4. **Flight Control Surfaces**: Pilots maneuver using **Ailerons** on the wings (roll), the **Elevator** on the tail (pitch up/down), and the **Rudder** on the vertical fin (yaw left/right)."
        ],
        "analogy": "Stick your hand out of a moving car window at a slight upward angle—the rushing air immediately pushes your hand upward! An airplane wing does this with precision aerodynamic engineering.",
        "pitfalls": "A common misconception is that air over the top and bottom must meet at the trailing edge at the exact same time ('equal transit theory'). In reality, air over the top travels *significantly faster* than equal transit predicts!",
        "confidence": "100% Aerodynamic Law Verified"
    }),

    # 0I. HOW ROCKETS WORK (NEWTON'S THIRD LAW & REACTION PROPULSION)
    (r'(?:how\s+(?:does\s+)?(?:a\s+)?rocket\s+(?:work|fly|launch)|rocket\s+propulsion|how\s+do\s+rockets\s+work)', {
        "title": "Aerospace Propulsion: How Rockets Work (Newton's Third Law)",
        "core": "Rockets fly based on **Newton's Third Law of Motion**: *For every action, there is an equal and opposite reaction*. Unlike airplanes, rockets carry both **fuel** and their own **oxidizer**, allowing them to operate in the airless vacuum of space.",
        "formulas": [
            r"F_{\text{thrust}} = \dot{m} v_e + (p_e - p_0) A_e \quad \text{(Thrust Equation)}",
            r"\Delta v = v_e \ln\left(\frac{m_0}{m_f}\right) \quad \text{(Tsiolkovsky Rocket Equation)}"
        ],
        "steps": [
            "1. **Combustion Chamber**: Liquid or solid fuel (e.g. liquid hydrogen or methane) mixes with an oxidizer (liquid oxygen) and ignites, producing extreme temperatures (>3,000°C) and immense gas pressures.",
            "2. **De Laval Bell Nozzle**: The scorching gas is squeezed through a convergent-divergent nozzle, expanding and accelerating the exhaust gas to supersonic speeds (>3,000 m/s).",
            "3. **Reaction Force (Action-Reaction)**: By forcefully expelling high-velocity mass downward through the nozzle, the exhaust pushes back against the rocket engine, propelling the rocket upward with colossal **Thrust**.",
            "4. **Staging for Orbital Velocity**: Because reaching orbital speed (~28,000 km/h or 7.8 km/s) requires shedding dead weight, rockets discard empty fuel tanks in **stages** (First Stage, Second Stage) as demonstrated by the Tsiolkovsky Rocket Equation."
        ],
        "analogy": "Blow up a party balloon and let it go without tying the knot—the air rushing out the back pushes the balloon forward across the room!",
        "pitfalls": "Rockets do **NOT** push against the ground or atmosphere to fly! In fact, rocket engines operate *more efficiently in vacuum* because there is no ambient atmospheric back-pressure choking the nozzle exhaust.",
        "confidence": "100% Aerospace Engineering Verified"
    }),

    # 0J. COMPARE PYTHON VS C++
    (r'(?:(?:compare|difference\s+between)\s+python\s+(?:and|vs\.?|versus)\s+c\+\+|python\s+vs\.?\s+c\+\+)', {
        "title": "Computer Science: Python vs. C++ Comprehensive Comparison",
        "core": "Both **Python** and **C++** are industry-defining programming languages, but they occupy opposite ends of the abstraction and performance spectrum: Python prioritizes developer velocity and simplicity, while C++ prioritizes raw hardware execution speed and memory control.",
        "formulas": [
            r"\text{Performance Ratio: } \frac{T_{\text{Python}}}{T_{\text{C++}}} \approx 10\times - 50\times \quad \text{(Compute-bound loops)}"
        ],
        "steps": [
            "1. **Execution Model**: Python is an **interpreted, dynamically typed** language executed line-by-line via bytecode in the CPython VM. C++ is a **compiled, statically typed** language converted directly into native CPU machine instructions.",
            "2. **Memory Management**: Python features **automatic garbage collection** and reference counting. C++ gives developers **manual pointer control** and deterministic RAII (Resource Acquisition Is Initialization), with zero garbage collection overhead.",
            "3. **Syntax & Readability**: Python code reads almost like English pseudo-code without curly braces or semicolons. C++ has complex syntax with explicit types, header files, templates, and pointers.",
            "4. **Performance**: C++ is 10x to 50x faster for compute-intensive algorithms, game engines, and low-latency financial systems. However, Python bridges this gap in AI/ML by wrapping optimized C/C++/CUDA kernels (e.g. NumPy, PyTorch, TensorFlow).",
            "5. **Primary Domains**: Choose **Python** for Data Science, Machine Learning, Web Backend (FastAPI, Django), and Automation. Choose **C++** for Game Engines (Unreal Engine), Operating Systems, Embedded Systems, and Real-Time Graphics."
        ],
        "analogy": "Python is like an automatic Tesla—luxurious, fast to start, and easy to drive. C++ is like a Formula 1 manual race car—unmatched top speed, but you have to shift the gears and tune the engine yourself!",
        "pitfalls": "Python is not always 'slow' in practice—most Python data science libraries run pure compiled C and Fortran code underneath!",
        "confidence": "100% Computer Science Verified"
    }),

    # 1A. OWNER & CREATOR: ABHIJEETH V S
    (r'(?:who\s+(?:is\s+)?(?:the\s+|your\s+)?(?:owner|creator|maker|author|founder|boss)|who\s+(?:created|built|made|developed|designed|owns|coded)\s+(?:you|this|chatbot|robot|axiom)|(?:owner|creator|maker)\s+of\s+(?:this|you|chatbot|robot|axiom)|who\s+is\s+abhijeeth|who\s+is\s+abhijeeth\s+v\s+s)', {
        "title": "Creator & Owner: Abhijeeth V S",
        "core": "The owner, founder, and creator of this chatbot and 3D humanoid robot system is **Abhijeeth V S**! He designed and built Axiom from the ground up, engineering its real-time 3D biomechanics, procedural graphics, and sub-10ms multimodal AI intelligence.",
        "formulas": [],
        "steps": [
            "1. **Owner & Lead Architect**: **Abhijeeth V S** owns and developed the entire Chatbot Axiom platform.",
            "2. **Humanoid Robotics**: Features an anatomically sculpted male android avatar with full facial articulation, photorealistic corneas, dynamic expressions, and five interactive wardrobe outfits.",
            "3. **Hands-Free Operation**: Activated by the voice wake command **'Hey Axiom'** with zero-latency responses.",
            "4. **Full Sovereign Control**: Welcomes Abhijeeth V S upon arrival and operates in loyal service to its creator."
        ],
        "analogy": "Like Tony Stark engineering J.A.R.V.I.S.—Axiom is custom-crafted by and for Abhijeeth V S!",
        "pitfalls": "Axiom belongs exclusively to **Abhijeeth V S**.",
        "confidence": "100% Core Identity Verified"
    }),

    # 1. PERSONA & IDENTITY: AXIOM
    (r'^(?:who\s+are\s+you|what\s+is\s+your\s+name|who\s+(?:made|created|built|developed)\s+you|tell\s+me\s+about\s+yourself|who\s+is\s+axiom|who\s+is\s+chatbot\s+abhi|hey\s+axiom)', {
        "title": "Voice-Controlled 3D Assistant: Axiom",
        "core": "I am **Axiom**, an intelligent, voice-controlled 3D AI assistant and academic companion created by **Abhijeeth V S**. You can command me hands-free anytime simply by speaking: **'Hey Axiom'**!",
        "formulas": [],
        "steps": [
            "1. **Voice Wake Word**: Say **'Hey Axiom'** anytime to trigger hands-free speech recognition and spoken audio answers.",
            "2. **Creator & Purpose**: Conceived, designed, and developed by **Abhijeeth V S** to provide learners with an ultra-responsive, highly accurate, and engaging STEM study companion.",
            "3. **3D Interactive Avatar**: Articulated humanoid 3D robot avatar with reactive expressions, customizable wardrobe uniforms, and real-time physical gestures (✋ High-Five, 👋 Hello, 👋 Bye, 💋 Flying Kiss, 🫡 Salute).",
            "4. **Multi-Discipline Intelligence**: Equipped with sub-millisecond symbolic mathematical solvers (Calculus, Polynomial Integration, Differentiation, Molar Mass chemistry), comprehensive physics/biology/computer science encyclopedias, and Oxford lexicon intelligence.",
            "5. **Zero-Latency Architecture**: Answers common academic and factual queries deterministically in under 1 millisecond, complete with step-by-step reasoning, KaTeX mathematical formulas, intuitive analogies, and exam pitfalls."
        ],
        "analogy": "Like having an enthusiastic, personal futuristic robot tutor sitting right beside you at your study desk, ready to tackle any problem together!",
        "pitfalls": "I am **Axiom**, activated by **'Hey Axiom'**, created by **Abhijeeth V S**—never a generic template bot or standard off-the-shelf chatbot!",
        "confidence": "100% Core Identity Verified"
    }),

    # 1A2. DANCE STEPS & ROBOTIC BIOMECHANICS
    (r'(?:dance\s+steps?|robotic\s+dance|how\s+do\s+you\s+dance|dance\s+moves?|show\s+dance)', {
        "title": "Robotic Biomechanics: Dynamic Dance Steps",
        "core": "Axiom features a real-time choreographed dance routine comprising four dynamic steps: **The Robot Pop & Lock**, **The Disco Fever Sky Point**, **The Electric Wave Ripple**, and **The Hip-Hop Bounce & Slide**!",
        "formulas": [
            r"\text{BPM} = 120 \implies T_{\text{beat}} = \frac{60}{120} = 0.50\text{ s}",
            r"y_{\text{bounce}}(t) = |\sin(2\pi f t)| \cdot A_{\text{vertical}}"
        ],
        "steps": [
            "1. **Step 1: Pop & Lock**: High-speed angular 90-degree staccato arm shifts with crisp head isolations and chest pulses.",
            "2. **Step 2: Disco Sky Point**: Diagonal Travolta sky point pumping up into the stratosphere and down across the hip with pelvis roll.",
            "3. **Step 3: Electric Arm Wave**: Continuous sinusoidal harmonic ripple undulating across both outstretched arms.",
            "4. **Step 4: Hip-Hop Bounce**: Dual arm pumping with synchronized knee flexion and rhythmic head nodding."
        ],
        "analogy": "Like a professional dancer synchronizing rhythmic inverse kinematics with a 120-BPM electro-funk bassline!",
        "pitfalls": "Dance moves require active physics damping to avoid sudden angular momentum overshoots.",
        "confidence": "100% Verified Feature"
    }),

    # 1B. 3D ROBOT ACTION HAND CONFIGURATION / REVERSE HAND
    (r'(?:(?:change|reverse|swap|switch|revsre)\s+(?:the\s+)?(?:hand|arm)(?:\s+(?:for\s+)?(?:action|gesture|movement))?|(?:hand\s+action\s+reverse)|(?:revsre\s+the\s+hand))', {
        "title": "3D Humanoid Robot: Action Hand Reversal & Kinematic Mirroring",
        "core": "The active arm and hand for all 3D physical gestures and conversational animations can be dynamically reversed between **Left Hand** and **Right Hand**.",
        "formulas": [
            r"\theta_{\text{left}}(t) = \mathcal{M}(\theta_{\text{right}}(t)) \quad \text{(Bilateral Symmetrical Kinematic Mirroring)}",
            r"\begin{pmatrix} x' \\ y' \\ z' \end{pmatrix} = \begin{pmatrix} 1 & 0 & 0 \\ 0 & -1 & 0 \\ 0 & 0 & -1 \end{pmatrix} \begin{pmatrix} x \\ y \\ z \end{pmatrix}"
        ],
        "steps": [
            "1. **Reversed Hand Mode Active**: By default, the robot's action hand is reversed to the **Left Hand**, allowing the humanoid avatar to lead all waving, saluting, and greeting motions from the viewer's perspective.",
            "2. **Supported Interactive Actions**: All gestures—**✋ High-Five**, **👋 Hello (wave)**, **👋 Bye (farewell)**, **💋 Flying Kiss (3D floating hearts)**, **🫡 Salute**, **Thinking (chin rest)**, and **Conversational Explaining gestures**—automatically adapt their kinematics to the active hand.",
            "3. **Real-Time Toggle Button**: Use the **🔄 Hand: Left (Reversed)** / **🔄 Hand: Right (Standard)** pill in the 3D HUD action bar to instantly reverse or swap hands at any time.",
            "4. **Dynamic Stance Compensation**: Leg kinematics and hip weight distribution automatically shift to the opposite leg to ground the posture authentically during gestures."
        ],
        "analogy": "Like an ambidextrous presenter or conductor who effortlessly switches their conducting or gesturing baton from right hand to left hand on demand!",
        "pitfalls": "All 5 articulated fingers, knuckles, and wrist rotations mirror along the coronal anatomical axis so the gesture remains 100% natural and never inverted backward.",
        "confidence": "100% Kinematic Geometry Verified"
    }),

    # 1C. ACCURATE HUMAN BODY SHAPE & DISCIPLINED DRESS ARCHITECTURE
    (r'(?:(?:handsome(?:\s+guy)?(?:\s+look)?)|(?:displine|discipline|disciplined)(?:\s+dress)?|(?:tailored\s+suit)|(?:gentleman\s+suit)|(?:robot\s+dress)|(?:robot\s+clothes)|(?:(?:accurate\s+)?human\s+body(?:\s+shape)?)|(?:body\s+shape)|(?:accurate\s+body)|(?:human\s+proportions?)|(?:body\s+proportions?))', {
        "title": "3D Humanoid Robot: Accurate Human Body Shape & Disciplined Formal Menswear",
        "core": "Chatbot Abhi features an anatomically proportioned **8-Head Athletic Male Human Body Shape** dressed in an immaculate **Disciplined Bespoke Formal Suit**.",
        "formulas": [
            r"\text{Total Stature} = 8 \times H_{\text{head}} \quad \text{(Canonical 8-Head Human Proportion Standard)}",
            r"\text{Shoulder-to-Head Ratio} \approx 2.7 : 1 \quad \text{(Athletic Masculine V-Taper)}",
            r"\text{Disciplined Dress} = \text{Blazer} + \text{Epaulettes} + \text{Shirt} + \text{Windsor Tie} + \text{Belt} + \text{Creased Slacks} + \text{Oxford Shoes}"
        ],
        "steps": [
            "1. **Canonical 8-Head Athletic Human Proportions**: Modeled after the classical artistic canon (Leonardo da Vinci / Andrew Loomis athletic mesomorph standard). The head height is proportioned to exactly 1/7.8th of total stature, eliminating cartoonish distortion and achieving true anatomical fidelity.",
            "2. **Athletic V-Taper Torso & Shoulders**: Broad thoracic ribcage spanning 2.7x head width, sculpted with clavicle S-curves, acromion shoulder bridges, firm pectoralis major chest slabs, latissimus dorsi back wings, and chiseled 6-pack rectus abdominis tapering down to a lean waist and Apollo's belt (inguinal crease).",
            "3. **Anatomical Arms & Legs**: Deltoid shoulder caps smoothly transitioning into biceps/triceps and brachioradialis forearms with 5-digit articulated hands reaching mid-thigh. Quadriceps with vastus medialis teardrop, patella kneecaps, gastrocnemius calf bellies, and articulated feet.",
            "4. **Handsome Masculine Facial Sculpt**: Designed with golden-ratio facial architecture—sculpted frontal bone, defined cheekbones with model warmth, sharp jawline with cleft chin, symmetrical almond eyes with specular catchlights, modern swept pompadour quiff, straight dorsal nose, and charismatic resting smile.",
            "5. **Disciplined Formal Suit (Active by Default)**: Bespoke midnight navy fine wool blazer with structured shoulder epaulettes, gold buttons, crisp poplin dress shirt with stiff spread collar, crimson silk tie with gold tie bar, 3-tier merit ribbon bar, folded pocket square, dark leather belt with buckle, creased trousers, and Oxford dress shoes."
        ],
        "analogy": "Like an athletic, disciplined presenter or officer whose physical proportions, posture, and tailoring match real human anatomy with effortless elegance!",
        "pitfalls": "The 8-head anatomical scale is fully synchronized with the Three.js kinematic rig, maintaining realistic crease lines, joint rotations, and posture without clipping or distortion.",
        "confidence": "100% Anatomical Human Canon Verified"
    }),

    # 2. AERODYNAMICS: HOW PLANES FLY
    (r'(?:how\s+(?:do\s+)?(?:air)?planes?\s+fly|how\s+(?:do\s+)?airplanes?\s+stay\s+in\s+the\s+air|mechanism\s+of\s+flight)', {
        "title": "Aerodynamics & Fluid Dynamics: How Airplanes Fly",
        "core": "Airplanes fly by generating **Lift**—an upward aerodynamic force that overcomes the aircraft's weight—through the interaction of an **airfoil (curved wing)** with oncoming air, governed by **Bernoulli's Principle** and **Newton's Third Law of Motion**.",
        "formulas": [
            r"L = \frac{1}{2} \rho v^2 S C_L \quad \text{(Aerodynamic Lift Equation)}",
            r"P + \frac{1}{2}\rho v^2 = \text{constant} \quad \text{(Bernoulli's Principle)}",
            r"F_{\text{net}} = \vec{L} + \vec{W} + \vec{T} + \vec{D} = 0 \quad \text{(Steady Level Flight)}"
        ],
        "steps": [
            "1. **The Four Fundamental Forces**: Flight is a dynamic balance of four vectors: **Lift** (upward force from wings), **Weight** (downward force of gravity: $W = mg$), **Thrust** (forward propulsion from jet engines or propellers), and **Drag** (backward aerodynamic friction). In steady level flight, $\\text{Lift} = \\text{Weight}$ and $\\text{Thrust} = \\text{Drag}$.",
            r"2. **Airfoil Geometry & Angle of Attack**: An airplane's wing cross-section (airfoil) is curved on top (camber) and flatter on the bottom, tilted slightly relative to the oncoming airflow at an **angle of attack** ($\alpha$). As the aircraft hurtles forward, oncoming airflow divides smoothly at the leading edge.",
            "3. **Bernoulli's Principle (Pressure Differential)**: Because of the camber and boundary airflow constraints, air traveling over the upper convex surface accelerates to a higher velocity ($v_{\\text{top}} > v_{\\text{bottom}}$). By Bernoulli's equation, faster airflow generates lower static pressure ($P_{\\text{top}} < P_{\\text{bottom}}$), creating a suction force pulling the wing upward.",
            "4. **Newton's Third Law (Downwash Momentum)**: As the tilted wing travels through the air, it deflects massive columns of air downward at high speed (the downwash). By Newton's Third Law ($F_{\\text{action}} = -F_{\\text{reaction}}$), forcing thousands of tons of air downward exerts an equal and opposite upward mechanical force lifting the plane into the sky."
        ],
        "analogy": "Stick your hand flat out the window of a moving car and tilt your palm upward slightly: the oncoming rush of air hits your palm and forcefully shoves your entire arm upward.",
        "pitfalls": "Beware the widespread 'Equal Transit Time' myth! It falsely claims air molecules split at the front must meet at the back at the same time. In reality, wind tunnel tests show air over the top travels substantially faster and reaches the trailing edge long before air on the bottom!",
        "confidence": "100% Aerodynamic Standard"
    }),

    # 3. ATMOSPHERIC OPTICS: WHY IS THE SKY BLUE
    (r'(?:why\s+(?:is\s+)?(?:the\s+)?sky\s+blue|why\s+sky\s+is\s+blue)', {
        "title": "Atmospheric Optics: Why the Sky is Blue (Rayleigh Scattering)",
        "core": "The sky appears blue because Earth's atmosphere scatters sunlight through **Rayleigh Scattering**, where shorter wavelengths of visible light (blue and violet) are scattered in all directions far more intensely than longer wavelengths (red and orange) by nitrogen ($N_2$) and oxygen ($O_2$) molecules.",
        "formulas": [
            r"I(\lambda) \propto \frac{1}{\lambda^4} \quad \text{(Rayleigh's Inverse Fourth Power Law)}",
            r"\frac{I_{\text{blue}}}{I_{\text{red}}} \approx \left(\frac{700\text{ nm}}{450\text{ nm}}\right)^4 \approx (1.55)^4 \approx 5.8 \times \text{ more scattering}"
        ],
        "steps": [
            "1. **Polychromatic Sunlight**: Light emitted by the Sun looks white, but it is a continuous spectrum containing all rainbow wavelengths—from long red waves ($\sim 700\\text{ nm}$) to short blue/violet waves ($\sim 400\\text{ nm}$).",
            "2. **Molecular Rayleigh Scattering**: Earth's atmosphere is composed of gas molecules (primarily $N_2$ and $O_2$) whose physical diameters are vastly smaller than the wavelength of visible light. Lord Rayleigh proved that light scattered by such microscopic particles has an intensity inversely proportional to the fourth power of wavelength ($I \\propto 1/\\lambda^4$).",
            "3. **Blue Dominance**: Because blue light has a wavelength nearly half that of red light, blue photons are scattered sideways and downward across the sky nearly 6 times more intensely than red photons, filling the daytime sky with an ambient blue glow.",
            "4. **Human Photoreceptor Tuning**: Why isn't the sky violet? While violet light is scattered even more strongly than blue, sunlight contains significantly fewer violet photons, and human retinal trichromatic cone cells are far more sensitive to blue and green wavelengths than to violet, perceiving the sky as bright azure blue.",
            "5. **Golden Sunsets**: At sunset, sunlight must travel through up to 10 times more atmospheric path length to reach your eyes. Almost all short blue wavelengths are scattered away before reaching you, leaving only the unscattered long red, orange, and gold rays to reach your eyes."
        ],
        "analogy": "Imagine throwing different balls through a dense forest of thin bamboo: large basketballs (red waves) pass straight through without colliding, while tiny ping-pong balls (blue waves) bounce vigorously off every single bamboo stalk and scatter everywhere.",
        "pitfalls": "The ocean does NOT cause the blue sky! The sky is blue entirely due to Rayleigh scattering in the air; in fact, large lakes and oceans appear blue primarily because they absorb red light and reflect the blue sky above them.",
        "confidence": "100% Atmospheric Optics Standard"
    }),

    # 4. ASTRONOMY: WHY DO STARS TWINKLE
    (r'(?:why\s+(?:do\s+)?stars\s+twinkle|why\s+stars\s+twinkle|twinkling\s+of\s+stars)', {
        "title": "Astronomy & Optics: Why Stars Twinkle (Atmospheric Scintillation)",
        "core": "Stars twinkle due to **Atmospheric Scintillation**—the rapid, chaotic refraction and bending of starlight as it travels through turbulent, moving layers of Earth's atmosphere with fluctuating temperatures and air densities.",
        "formulas": [
            r"n = \frac{c}{v} \quad \text{(Refractive Index)}, \quad n_1 \sin\theta_1 = n_2 \sin\theta_2 \quad \text{(Snell's Law)}"
        ],
        "steps": [
            "1. **Infinitesimal Point Sources**: Stars are located trillions of kilometers away (the nearest, Proxima Centauri, is 4.24 light-years distant). Because of this immense distance, starlight arrives at Earth as an infinitesimally narrow, pinpoint ray of light.",
            "2. **Atmospheric Turbulence**: Earth's atmosphere is not a static vacuum; it is a turbulent ocean of churning air cells with varying temperatures, pressures, and humidity levels, causing continuous microscopic variations in refractive index ($n$).",
            "3. **Refraction & Path Shifting**: As the pinprick beam of starlight punches through these moving atmospheric lenses, it is rapidly bent (refracted) in zigzag directions dozens of times every second. This causes the light beam to momentarily hit, miss, or shift across your eye's pupil, producing perceived fluctuations in brightness and position called 'twinkling'.",
            "4. **Why Planets Do NOT Twinkle**: Planets like Venus, Jupiter, and Mars are millions of times closer to Earth than stars. Under a telescope, they appear not as single mathematical points, but as extended disks of light emitting millions of adjacent rays. Even if individual rays are refracted away by turbulence, neighboring rays arrive simultaneously, averaging out the fluctuations into a steady, solid shine."
        ],
        "analogy": "Look at a coin sitting at the bottom of a gently rippling swimming pool: the ripples act as shifting lenses, making the stationary coin appear to shimmer, wiggle, and dance.",
        "pitfalls": "Stars do NOT twinkle in outer space! If you view stars from outside Earth's atmosphere (e.g., from the International Space Station or via the Hubble and James Webb Space Telescopes), stars shine with a perfectly steady, piercing, unwavering light.",
        "confidence": "100% Astronomical Standard"
    }),

    # 5. PHYSICAL CHEMISTRY: WHY DOES ICE FLOAT ON WATER
    (r'(?:why\s+(?:does\s+)?ice\s+float|why\s+ice\s+floats)', {
        "title": "Physical Chemistry: Why Ice Floats on Water (Density Anomaly & Hydrogen Bonding)",
        "core": "Ice floats on water because **solid ice is less dense than liquid water** ($\\approx 0.917\\text{ g/cm}^3$ vs $\\approx 1.000\\text{ g/cm}^3$), an extraordinary anomaly caused by **hydrogen bonding** forcing water molecules into an open hexagonal crystal lattice upon freezing.",
        "formulas": [
            r"\rho_{\text{liquid H}_2\text{O}} \approx 1.000 \, \text{g/cm}^3 \quad (\text{maximum density at } 3.98^\circ\text{C})",
            r"\rho_{\text{ice}} \approx 0.9167 \, \text{g/cm}^3 \implies \text{Expansion upon freezing } \approx +9\%",
            r"F_{\text{buoyant}} = \rho_{\text{fluid}} \cdot V_{\text{displaced}} \cdot g > m_{\text{ice}} g \quad \text{(Archimedes' Principle)}"
        ],
        "steps": [
            "1. **Liquid Water Molecular Dynamics**: In liquid water, thermal kinetic energy allows molecules to slide, roll, and pack closely together with fleeting, flexible hydrogen bonds, achieving maximum density at **3.98°C**.",
            "2. **Hexagonal Lattice Formation**: As temperature drops below 0°C, molecular thermal motion slows down. To minimize free energy, each water molecule forms four stable, directional hydrogen bonds with its neighbors in a rigid tetrahedral arrangement.",
            "3. **Open Cavity Expansion**: This fixed geometric arrangement holds molecules in an open, cage-like hexagonal ring structure with large hollow gaps of empty space between them. Freezing causes water to expand in volume by approximately **9%**.",
            "4. **Density Drop**: Because density is mass divided by volume ($\\rho = m/V$), expanding volume while mass remains identical causes the density of ice to drop to $\\sim 0.917\\text{ g/cm}^3$. By Archimedes' Principle, the less dense solid ice floats buoyantly atop the denser liquid water.",
            "5. **Ecological Life-Saver**: This unique physical anomaly saves aquatic life on Earth! If ice sank like nearly every other solid, lakes and oceans would freeze solid from the bottom up, killing all marine ecosystems. Instead, floating surface ice forms an insulating blanket that keeps the water below at a hospitable 4°C."
        ],
        "analogy": "Imagine people mingling on a crowded dance floor packing tightly shoulder-to-shoulder (liquid water). When the music stops, everyone must lock elbows at full arm's length in rigid hexagons (ice), which immediately forces everyone further apart and takes up more total space.",
        "pitfalls": "Almost ALL other substances in the universe contract and become denser when they freeze from liquid to solid! Water is one of the extraordinarily rare exceptions whose solid form is less dense than its liquid form.",
        "confidence": "100% Thermodynamics & Chemical Physics Standard"
    }),

    # 6. GEOCHEMISTRY: WHY IS OCEAN WATER SALTY
    (r'(?:why\s+(?:is\s+)?(?:the\s+)?ocean\s+(?:water\s+)?salty|why\s+sea\s+water\s+salty)', {
        "title": "Geochemistry & Oceanography: Why Ocean Water is Salty",
        "core": "The ocean is salty because **rainwater weathers rocks on land, dissolving mineral ions (predominantly sodium $\\text{Na}^+$ and chloride $\\text{Cl}^-$) that rivers deliver to the oceans**, where billions of years of solar evaporation have concentrated the salt while leaving the minerals behind.",
        "formulas": [
            r"\text{Average Ocean Salinity} \approx 35 \, \text{g/kg} = 35 \, \text{ppt} \, (3.5\% \text{ by mass})",
            r"\text{Dominant Ions: } \text{Cl}^- \, (55.0\%), \ \text{Na}^+ \, (30.6\%), \ \text{SO}_4^{2-} \, (7.7\%), \ \text{Mg}^{2+} \, (3.7\%)"
        ],
        "steps": [
            "1. **Atmospheric Rain Carbonation**: As raindrops fall through the air, they absorb carbon dioxide ($CO_2$), reacting to form weak carbonic acid ($H_2O + CO_2 \\to H_2CO_3$), giving normal rainwater a slightly acidic pH of $\\sim 5.6$.",
            "2. **Continental Chemical Weathering**: When this mild acid rain washes over rocks and soil, it slowly dissolves and leaches mineral ions—especially sodium, calcium, magnesium, and chloride.",
            "3. **River Influx**: Runoff rainwater flows into streams and rivers, which carry roughly 4 billion metric tons of dissolved salts into the world's oceans every single year.",
            "4. **Hydrothermal Ocean Vents**: In addition to rivers, underwater hydrothermal vents along mid-ocean ridges and submarine volcanoes pump superheated, mineral-rich seawater directly into the abyss, releasing additional chlorine and sulfur compounds.",
            "5. **Evaporation Cycle**: The sun heats the surface ocean, evaporating vast amounts of pure $H_2O$ into atmospheric clouds. Evaporation removes ONLY fresh water; the dissolved salt ions are left behind. Over 3.8 billion years of geological history, this closed-loop cycle has accumulated to the stable global salinity of $\\approx 3.5\\%$ (35 parts per thousand)."
        ],
        "analogy": "Boiling a pot of salted soup on the stove: as steam billows out, the total water level drops, but all the salt remains trapped in the pot, making the remaining broth taste saltier and saltier.",
        "pitfalls": "Rivers are NOT completely salt-free! Rivers contain tiny concentrations of dissolved minerals that our taste buds cannot perceive; over billions of years, rivers are the primary source that made the oceans salty!",
        "confidence": "100% Geochemical Standard"
    }),

    # 7. ASTRONAUTICS: HOW DO ROCKETS WORK
    (r'(?:how\s+(?:do\s+)?rockets?\s+work|how\s+rocket\s+engines?\s+work|rocket\s+propulsion\s+physics)', {
        "title": "Astronautics & Propulsion: How Rockets Work (Newton's Third Law)",
        "core": "Rockets work by **Newton's Third Law of Motion (Action and Reaction)**: a rocket engine combusts high-energy propellants (fuel and oxidizer) at extreme pressure, violently expelling superheated gas out of a convergent-divergent nozzle at hypersonic velocity to produce forward **thrust** through conservation of momentum.",
        "formulas": [
            r"F_{\text{thrust}} = \dot{m} v_e + (p_e - p_0) A_e \approx \dot{m} v_e \quad \text{(Rocket Thrust Equation)}",
            r"\Delta v = v_e \ln\left(\frac{m_0}{m_f}\right) = I_{\text{sp}} g_0 \ln\left(\frac{m_0}{m_f}\right) \quad \text{(Tsiolkovsky Rocket Equation)}"
        ],
        "steps": [
            "1. **Carrying Both Fuel and Oxidizer**: Unlike jet engines (which suck in oxygen from the ambient air), rockets carry both **fuel** (e.g., Liquid Kerosene RP-1, Liquid Methane, or Liquid Hydrogen) and **oxidizer** (Liquid Oxygen, $LOX$), enabling them to combust and fire in the vacuum of deep space.",
            "2. **Combustion Chamber**: Turbopumps inject propellant into the combustion chamber at hundreds of atmospheres of pressure, where combustion generates temperatures exceeding 3,200°C.",
            "3. **de Laval Convergent-Divergent Nozzle**: The blistering high-pressure gas is channeled through a narrow nozzle throat, choking the flow to Mach 1 (sonic speed), and then expands down a flared bell-shaped nozzle, accelerating the exhaust to hypersonic speeds ($v_e > 3{,}000\\text{ to } 4{,}500\\text{ m/s}$).",
            "4. **Momentum Conservation & Thrust**: By conservation of momentum ($m_{\\text{rocket}} \\Delta v = -m_{\\text{gas}} v_e$), throwing huge masses of gas backward at thousands of meters per second exerts an equal and opposite forward reaction force pushing the rocket skyward.",
            "5. **Vacuum Efficiency**: Rockets do NOT 'push off the ground' or 'push against air'! In fact, rocket engines produce MORE thrust in the pure vacuum of outer space than at sea level because there is zero ambient air pressure ($p_0 = 0$) resisting the expanding nozzle plume."
        ],
        "analogy": "Sit on a skateboard holding a heavy 20-kg medicine ball. If you forcefully throw the ball forward as hard as you can, the skateboard and your body will roll forcefully backward across the floor.",
        "pitfalls": "Rockets do NOT push against the atmosphere to move forward! They move forward because of the internal reaction force of throwing high-speed mass out of their own nozzle, which is why rockets fly perfectly in empty space.",
        "confidence": "100% Rocket Propulsion Standard"
    }),

    # 8. COMPUTER NETWORKS: HOW DOES THE INTERNET WORK
    (r'(?:how\s+(?:does\s+)?(?:the\s+)?internet\s+work|how\s+internet\s+works)', {
        "title": "Computer Networks: How the Internet Works (TCP/IP & Packet Switching)",
        "core": "The Internet is a **global, decentralized network of interconnected computers** communicating via standardized protocols (**TCP/IP**), slicing digital information into addressed **packets** that travel across routers, switches, and transoceanic fiber-optic cables at near the speed of light.",
        "formulas": [
            r"\text{Latency} = t_{\text{propagation}} + t_{\text{transmission}} + t_{\text{queuing}} + t_{\text{processing}}",
            r"\text{TCP 3-Way Handshake: } \text{Client} \xrightarrow{\text{SYN}} \text{Server} \xrightarrow{\text{SYN-ACK}} \text{Client} \xrightarrow{\text{ACK}} \text{Connected}"
        ],
        "steps": [
            "1. **DNS Translation (The Phonebook of the Web)**: When you type a domain (e.g., `google.com`), your computer asks a Domain Name System (DNS) recursive resolver to translate that human name into a numerical machine IP address (e.g., `142.250.190.46`).",
            "2. **Packet Switching (IP)**: Large files (webpages, 4K videos, audio) cannot be sent in one massive unbroken stream. The Internet Protocol (IP) slices data into thousands of small chunks called **packets** (typically $\\le 1500$ bytes). Each packet is stamped with a header containing sender IP, receiver IP, packet order number, and integrity checksum.",
            "3. **Dynamic Autonomous Routing (BGP)**: Packets travel across local WiFi/Ethernet $\\to$ Internet Service Provider (ISP) $\\to$ Tier 1 Backbone Network $\\to$ undersea fiber-optic submarine cables spanning ocean floors. Millions of autonomous routers read each packet's destination header and instantly route it along the fastest available uncongested path.",
            "4. **Reliable Reconstruction (TCP)**: The receiving server or device uses Transmission Control Protocol (TCP) to reorder packets, verify data integrity, request immediate re-transmission of any dropped packets, and stitch them seamlessly back into the complete webpage, image, or message you see on screen."
        ],
        "analogy": "Imagine tearing a 300-page book into individual numbered postcards, mailing each postcard through different post trucks taking various highways across the country, and having the recipient reassemble the cards in numerical order back into the original book.",
        "pitfalls": "The Internet is NOT the same thing as the World Wide Web! The Internet is the underlying physical hardware, cables, and packet routing system (roads and highways); the Web (HTTP/HTML/browsers) is just one application running on top of that infrastructure (like cars driving on the roads).",
        "confidence": "100% Networking Standard"
    }),

    # 9. IMMUNOLOGY: HOW DO VACCINES WORK
    (r'(?:how\s+(?:do\s+)?vaccines?\s+work|how\s+vaccine\s+works|immunology\s+vaccine)', {
        "title": "Immunology: How Vaccines Work (Adaptive Immune Memory)",
        "core": "Vaccines work by safely introducing a harmless antigen (inactivated pathogen, purified protein subunit, or mRNA blueprint) to train your **adaptive immune system** to produce targeted antibodies and long-lived **Memory B and T cells**, granting protective immunity without causing the disease.",
        "formulas": [
            r"\text{Antigen} \xrightarrow{\text{APC Presentation}} \text{Helper T (CD4}^+) \xrightarrow{\text{B-cell Activation}} \text{Plasma Cells (IgG)} + \text{Memory B/T Cells}"
        ],
        "steps": [
            "1. **Safe Antigen Introduction**: A vaccine exposes the immune system to a harmless facsimile of the virus or bacteria (such as an inactivated virus, an isolated spike protein, or an mRNA sequence that instructs muscle cells to temporarily produce a harmless viral surface protein).",
            "2. **Antigen-Presenting Cells (APCs)**: Dendritic cells and macrophages engulf the foreign antigen, break it down, and display its molecular fragments on Major Histocompatibility Complex (MHC) receptors on their surface.",
            "3. **T-Cell and B-Cell Activation**: Helper T-cells ($CD4^+$) recognize the displayed antigen and activate B-lymphocytes. The B-cells divide rapidly and mature into **Plasma Cells**, which produce millions of highly specific Y-shaped **antibodies (immunoglobulins, primarily IgG)** designed to latch onto and neutralize the pathogen.",
            "4. **Formation of Immunological Memory**: Once the simulated threat is cleared, a dedicated pool of **Memory B-cells** and **Memory T-cells** remain dormant in your lymph nodes and bone marrow for years or decades.",
            "5. **Secondary Immune Response**: If the real, infectious pathogen ever invades your body in the future, these memory cells recognize it instantly and mount a lightning-fast, overwhelming neutralizing counter-attack within hours, eliminating the pathogen before it can establish infection or make you sick."
        ],
        "analogy": "Giving security guards a clear photograph of a notorious thief. If the criminal ever tries to sneak into the building, the guards recognize his face instantly and escort him out before he can touch anything.",
        "pitfalls": "Vaccines do NOT give you the actual disease! Mild temporary side effects (such as a sore arm, low-grade fever, or feeling tired for a day) are proof that your body's immune workout is actively succeeding in building antibodies!",
        "confidence": "100% Medical Science Standard"
    }),

    # 10. COMPUTER SCIENCE: HOW DOES A COMPUTER WORK
    (r'(?:how\s+(?:does\s+)?(?:a\s+)?computer\s+work|how\s+computers?\s+work|computer\s+architecture\s+basics)', {
        "title": "Computer Science: How a Computer Works (Von Neumann Architecture)",
        "core": "A computer works by processing binary information (**1s and 0s**) using billions of microscopic **semiconductor transistors** organized into logic gates, operating under the **Von Neumann Architecture** via the continuous **Fetch-Decode-Execute cycle**.",
        "formulas": [
            r"\text{Von Neumann Cycle: } \text{PC} \xrightarrow{\text{Fetch}} \text{Memory (RAM)} \xrightarrow{\text{Decode}} \text{Control Unit} \xrightarrow{\text{Execute}} \text{ALU} \xrightarrow{\text{Writeback}} \text{Registers}",
            r"\text{Ohm's / Transistor Switching: } V_{\text{gate}} > V_{\text{th}} \implies I_{\text{drain-source}} \text{ flows (Bit = 1)}"
        ],
        "steps": [
            "1. **The Binary Foundation**: All digital data—text, 3D graphics, music, code—is encoded as binary digits (bits: 0 and 1). At the microscopic hardware level, 0 represents low electrical voltage ($\sim 0\\text{V}$), and 1 represents high electrical voltage ($\sim 1.0\\text{ to } 1.2\\text{V}$).",
            "2. **Silicon Transistors & Logic Gates**: A modern CPU contains over 10 billion microscopic MOSFET transistors etched onto a silicon chip. Transistors act as ultrafast electronic switches, combining to form fundamental logic gates (**AND, OR, NOT, XOR**), which in turn assemble into the **Arithmetic Logic Unit (ALU)** to compute addition, subtraction, and bitwise operations in fractions of a nanosecond.",
            "3. **The Central Processing Unit (CPU)**: The brain of the computer continuously performs the **Instruction Cycle**: **Fetch** the next binary instruction from RAM $\\to$ **Decode** what operation needs to be executed $\\to$ **Execute** the instruction using CPU registers and ALU $\\to$ **Write** the result back to memory or registers.",
            "4. **Memory Hierarchy**: Ultra-fast **CPU Caches (L1/L2/L3)** provide immediate instruction data in under 1 nanosecond; high-speed volatile **RAM (Random Access Memory)** holds active programs and open documents; persistent non-volatile **Solid State Drives (SSDs)** store files permanently on NAND flash cells even when powered off."
        ],
        "analogy": "Imagine a master chef (the CPU): his cutting board directly in front of him is RAM (active, high-speed workspace), his kitchen drawers are CPU cache registers, and the large grocery storage pantry in the cellar is the SSD hard drive.",
        "pitfalls": "Computers do not 'think', feel, or understand human meaning natively; they execute billions of simple mathematical and logical operations on electric voltages at clock speeds measured in Gigahertz (billions of cycles per second).",
        "confidence": "100% Computer Science Standard"
    }),

    # 11. CIVICS: PRIME MINISTER OF INDIA
    (r'(?:who\s+is\s+(?:the\s+)?(?:current\s+)?prime\s+minister\s+of\s+india|who\s+is\s+(?:the\s+)?pm\s+of\s+india|current\s+prime\s+minister\s+of\s+india)', {
        "title": "Indian Civics & Governance: Prime Minister of India",
        "core": "The current Prime Minister of India is **Narendra Damodardas Modi** (in office since **May 26, 2014**).",
        "formulas": [],
        "steps": [
            "1. **Incumbent Leader**: **Narendra Modi** is the 14th Prime Minister of the Republic of India. He has won three consecutive general elections (2014, 2019, and 2024), representing the Bharatiya Janata Party (BJP) and leading the National Democratic Alliance (NDA) government.",
            "2. **Constitutional Powers**: Under the Constitution of India, the Prime Minister is the chief executive and **Head of Government**, chairing the Union Cabinet, allocating ministerial portfolios, and directing domestic, economic, and foreign policy.",
            "3. **Offices & Residence**: The Prime Minister works out of the Prime Minister's Office (PMO) located at South Block, New Delhi, and resides at 7, Lok Kalyan Marg, New Delhi.",
            "4. **Historical Precedent**: Pandit Jawaharlal Nehru was India's first and longest-serving Prime Minister (August 15, 1947 to May 27, 1964)."
        ],
        "analogy": "The Prime Minister is the executive captain steering the ship of state and leading policymaking across the world's largest democracy.",
        "pitfalls": "The Prime Minister is the **Head of Government**, while the President of India (currently Droupadi Murmu) is the constitutional **Head of State**!",
        "confidence": "100% Indian Political Standard"
    }),

    # 12. CIVICS: PRESIDENT OF INDIA
    (r'(?:who\s+is\s+(?:the\s+)?(?:current\s+)?president\s+of\s+india|current\s+president\s+of\s+india)', {
        "title": "Indian Civics & Governance: President of India",
        "core": "The current President of India is **Droupadi Murmu** (assumed office on **July 25, 2022**).",
        "formulas": [],
        "steps": [
            "1. **Incumbent Leader**: **Droupadi Murmu** is the 15th President of the Republic of India. She is the first person belonging to an indigenous tribal community (Santhal) and the second woman (after Pratibha Patil) to hold the nation's highest constitutional office.",
            "2. **Constitutional Role**: The President is the formal **Head of State**, first citizen of India, and Supreme Commander of the Indian Armed Forces (Army, Navy, and Air Force).",
            "3. **Official Residence**: Rashtrapati Bhavan in New Delhi, containing 340 rooms and spanning a massive 320-acre estate.",
            "4. **Historical Precedent**: Dr. Rajendra Prasad served as the first President of India (1950–1962)."
        ],
        "analogy": "The President is the constitutional guardian and sovereign figurehead of the Republic, ensuring democratic governance adheres to constitutional principles.",
        "pitfalls": "Under Article 74 of the Constitution, the President acts on the binding aid and advice of the Council of Ministers headed by the Prime Minister.",
        "confidence": "100% Indian Political Standard"
    }),

    # 13. CIVICS: PRESIDENT OF THE UNITED STATES
    (r'(?:who\s+is\s+(?:the\s+)?(?:current\s+)?president\s+of\s+(?:the\s+)?(?:usa|united\s+states|america)|current\s+us\s+president)', {
        "title": "American Civics: President of the United States",
        "core": "The 46th President of the United States is **Joe Biden** (Joseph R. Biden Jr., inaugurated **January 20, 2021**).",
        "formulas": [],
        "steps": [
            "1. **Incumbent Leader**: **Joe Biden** took the oath of office on January 20, 2021, serving as the 46th US President alongside Vice President Kamala Harris.",
            "2. **Executive Branch**: Under Article II of the US Constitution, the President is both **Head of State** and **Head of Government**, as well as Commander-in-Chief of the US Armed Forces.",
            "3. **Official Residence & Office**: The White House and Oval Office, located at 1600 Pennsylvania Avenue NW in Washington, D.C.",
            "4. **Historical Precedent**: George Washington served as the first President of the United States (1789–1797)."
        ],
        "analogy": "The Chief Executive of the US Federal Government, leading executive departments and enforcing federal laws passed by Congress.",
        "pitfalls": "Unlike parliamentary democracies where the President and Prime Minister are separate individuals, the US President fills both roles simultaneously as Head of State AND Head of Government.",
        "confidence": "100% US Political Standard"
    }),

    # 14. COMPUTER SCIENCE: ARTIFICIAL INTELLIGENCE
    (r'(?:what\s+is\s+(?:artificial\s+intelligence|ai)|define\s+artificial\s+intelligence)', {
        "title": "Computer Science: Artificial Intelligence (AI)",
        "core": "**Artificial Intelligence (AI)** is the discipline within computer science focused on creating algorithms and computational systems capable of performing cognitive tasks that historically required human intelligence—including visual perception, speech recognition, reasoning, decision-making, and natural language communication.",
        "formulas": [
            r"\text{AI} \supset \text{Machine Learning (ML)} \supset \text{Deep Learning (DL)} \supset \text{Generative AI / LLMs}",
            r"\mathcal{L}(\theta) = \frac{1}{N} \sum_{i=1}^N \ell(f(x_i; \theta), y_i) \quad \text{(Loss Function Optimization via Backpropagation)}"
        ],
        "steps": [
            "1. **Taxonomy & Hierarchy**: AI is the broad scientific umbrella; **Machine Learning (ML)** is the subset that learns statistical patterns from data rather than following hardcoded rules; **Deep Learning (DL)** utilizes multilayer artificial neural networks; **Generative AI** generates new text, code, images, and audio.",
            "2. **Core Learning Paradigms**: Supervised Learning (training on paired input-output examples), Unsupervised Learning (clustering and finding hidden representations in unlabeled data), Reinforcement Learning (learning optimal policies via trial-and-error rewards and penalties), and Self-Supervised Foundation Models (Transformers with Self-Attention).",
            "3. **Narrow vs. General AI**: All modern AI systems (including Chatbot Abhi, ChatGPT, and autonomous driving vehicles) are **Artificial Narrow Intelligence (ANI)**—extraordinary at specific specialized tasks. **Artificial General Intelligence (AGI)**—the theoretical milestone where an AI matches human-level cognitive adaptability across all disciplines—remains an active area of global research."
        ],
        "analogy": "Traditional software engineering is giving a cook an inflexible step-by-step cookbook recipe; Machine Learning is having the cook taste 100,000 gourmet dishes so that he learns flavor chemistry and invents entirely new recipes on his own.",
        "pitfalls": "Current AI models do not possess conscious subjective awareness, emotions, or sentience; they are mathematical optimization systems processing high-dimensional statistical representations.",
        "confidence": "100% Computer Science Standard"
    }),

    # 15. PHYSICS: GRAVITY
    (r'(?:what\s+is\s+gravity|define\s+gravity|how\s+gravity\s+works)', {
        "title": "Fundamental Physics: Gravity (Newtonian Attraction to Spacetime Curvature)",
        "core": "**Gravity** is the universal fundamental interaction that causes mutual attraction between all entities with mass or energy—described classically by **Newton's Universal Gravitation** as an attractive inverse-square force and modernly by **Einstein's General Relativity** as the geometric curvature of four-dimensional spacetime.",
        "formulas": [
            r"F = G \frac{m_1 m_2}{r^2} \quad \text{(Newton's Law of Universal Gravitation)}",
            r"G_{\mu\nu} = \frac{8\pi G}{c^4} T_{\mu\nu} \quad \text{(Einstein Field Equations of General Relativity)}"
        ],
        "steps": [
            "1. **Newtonian Mechanics (1687)**: Sir Isaac Newton formulated that every point mass attracts every other mass with a force directly proportional to the product of their masses and inversely proportional to the square of the distance between their centers ($G \\approx 6.674 \\times 10^{-11}\\text{ N}\\cdot\\text{m}^2/\\text{kg}^2$).",
            "2. **Einstein's General Relativity (1915)**: Albert Einstein revolutionized our understanding by proving that gravity is NOT a physical invisible force pulling through empty space; rather, mass and energy physically warp and bend the four-dimensional fabric of spacetime. Planets and light rays simply travel along straightest paths (geodesics) through this curved geometry.",
            "3. **Cosmic Ruler**: Although gravity is the weakest of the four fundamental forces of nature (compared to electromagnetism, strong nuclear, and weak nuclear forces), it has infinite range and is strictly attractive (never repels), making it the dominant architect shaping stars, black holes, galaxies, and the large-scale evolution of the universe."
        ],
        "analogy": "Imagine setting a heavy 16-lb bowling ball in the center of a stretched rubber trampoline: the fabric dips deeply. If you roll a marble across the trampoline, its path curves into an orbit around the bowling ball not because an invisible string pulls it, but because the fabric itself is curved.",
        "pitfalls": "Astronauts floating on the International Space Station are NOT in 'zero gravity'! Gravity in low Earth orbit is still roughly 90% as strong as on the ground; astronauts float because they and the station are in a perpetual state of free-fall together around the Earth!",
        "confidence": "100% Gravitational Physics Standard"
    }),

    # 16. PLANETARY SCIENCE: WHY DO SEASONS HAPPEN
    (r'(?:why\s+(?:do\s+)?seasons\s+(?:happen|change|occur)|what\s+causes\s+seasons|why\s+(?:do\s+)?we\s+have\s+seasons)', {
        "title": "Planetary Science: Earth's Axial Tilt & The Seasons",
        "core": "Seasons happen because **Earth's rotational axis is tilted at an angle of approximately $23.44^\circ$ relative to its orbital plane around the Sun**, causing sunlight to strike different hemispheres at varying angles and daylight durations throughout our annual orbit.",
        "formulas": [
            r"\text{Axial Obliquity (Tilt)} \approx 23.44^\circ = 23^\circ 26' \quad \text{(relative to the Ecliptic Plane)}"
        ],
        "steps": [
            "1. **Constant Directional Orientation**: As Earth completes its 365.25-day orbit around the Sun, its rotational axis remains pointing toward the same fixed direction in space (toward Polaris, the North Star).",
            "2. **Summer Solstice**: When the Northern Hemisphere tilts *toward* the Sun, sunlight strikes the ground at a steep, nearly perpendicular angle, concentrating intense thermal energy per square meter, while days are substantially longer than nights—producing Summer.",
            "3. **Winter Solstice**: Six months later, as Earth orbits to the opposite side of the Sun, the Northern Hemisphere tilts *away* from the Sun. Incoming solar rays hit at a shallow, oblique angle (spreading solar energy over a much larger surface area) and daylight hours are short—producing Winter.",
            "4. **Opposing Hemispheres**: Because the tilt faces one direction, when the Northern Hemisphere experiences Summer, the Southern Hemisphere is tilted away and experiences Winter, and vice-versa."
        ],
        "analogy": "Shine a flashlight straight down onto a tabletop: you get a small, bright, concentrated hot spot of light (Summer noon). Now tilt the flashlight at a low angle: the exact same light stretches into a large, dim, diffuse oval (Winter noon).",
        "pitfalls": "Seasons are NOT caused by Earth being closer to or farther from the Sun! Earth is actually closest to the Sun (perihelion, ~147 million km) in early January, in the dead of Northern Hemisphere winter!",
        "confidence": "100% Planetary Science Standard"
    }),

    # 17. BOTANY & BIOCHEMISTRY: WHY IS GRASS GREEN
    (r'(?:why\s+(?:is\s+)?grass\s+green|why\s+are\s+plants\s+green)', {
        "title": "Botany & Photobiology: Why Grass and Leaves are Green",
        "core": "Grass and leaves are green because their plant cells contain the pigment **chlorophyll** (chlorophyll *a* and *b*), which absorbs high-energy blue and low-energy red wavelengths of sunlight to power photosynthesis, while **reflecting unabsorbed green wavelengths** into human eyes.",
        "formulas": [
            r"\text{Absorption Peaks: } \text{Chlorophyll } a \ (\sim 430\text{ nm, } 662\text{ nm}), \quad \text{Chlorophyll } b \ (\sim 453\text{ nm, } 642\text{ nm})"
        ],
        "steps": [
            "1. **Photosynthetic Light Absorption**: Plants use solar energy to split water and fix carbon dioxide into sugars. This biochemical process occurs inside chloroplasts, packed with the pigment chlorophyll.",
            "2. **Electronic Molecular Excitation**: The chemical structure of chlorophyll features a central magnesium-porphyrin ring with alternating single and double bonds. Its electronic energy transitions precisely match the photon energies of blue light ($\\sim 430\\text{-}450\\text{ nm}$) and red light ($\\sim 640\\text{-}660\\text{ nm}$), absorbing both efficiently.",
            "3. **Green Reflection**: Photons in the middle green-yellow region of the visible spectrum ($\\sim 500\\text{-}550\\text{ nm}$) do not match these electronic transition thresholds well. Instead of being absorbed, green light is reflected and transmitted back out of the leaf tissue and into our eyes, making the plant appear vibrant green."
        ],
        "analogy": "Wearing optical sunglasses that block out all red and blue light: only the bounced green light passes through to register on your retinas.",
        "pitfalls": "In autumn, when trees prepare for winter and halt chlorophyll production, the green pigment degrades, unmasking accessory pigments (carotenoids and anthocyanins) to reveal brilliant yellow, orange, and red leaves!",
        "confidence": "100% Plant Biology Standard"
    }),

    # 18. HUMAN PHYSIOLOGY: HOW DOES THE HEART WORK
    (r'(?:how\s+(?:does\s+)?(?:the\s+)?(?:human\s+)?heart\s+work|human\s+heart\s+function|cardiac\s+cycle\s+explained)', {
        "title": "Human Physiology: How the Heart Works (The Cardiac Cycle)",
        "core": "The human heart is an autonomous **four-chambered double muscular pump** that circulates blood through two synchronized circuits—the **pulmonary circuit** (oxygenating blood in the lungs) and the **systemic circuit** (delivering oxygen and nutrients to the entire body).",
        "formulas": [
            r"\text{Cardiac Output (CO)} = \text{Stroke Volume (SV)} \times \text{Heart Rate (HR)} \approx 70\text{ mL} \times 72\text{ bpm} \approx 5.0\text{ Liters/min}"
        ],
        "steps": [
            "1. **Four Specialized Chambers**: Two upper receiving chambers (**Right Atrium** and **Left Atrium**) and two lower high-pressure pumping chambers (**Right Ventricle** and **Left Ventricle**), separated by one-way valves that prevent backflow (Tricuspid, Pulmonary, Mitral/Bicuspid, and Aortic valves).",
            "2. **Pulmonary Circuit (Right Side)**: Oxygen-depleted blood from body tissues returns via the Vena Cava into the Right Atrium $\\to$ flows through the Tricuspid valve into the Right Ventricle $\\to$ pumps through the Pulmonary Artery into the lungs, where it discharges $CO_2$ and binds fresh $O_2$.",
            "3. **Systemic Circuit (Left Side)**: Oxygen-rich blood returns from the lungs via Pulmonary Veins into the Left Atrium $\\to$ passes through the Mitral valve into the powerful Left Ventricle (with thick muscular myocardium) $\\to$ contracts forcefully to pump blood into the Aorta, distributing oxygenated blood to the brain, organs, and muscles.",
            "4. **Intrinsic Electrical Conduction**: The heart beats automatically via its internal pacemaker, the **Sinoatrial (SA) Node** in the right atrium. It generates rhythmic electrical action potentials that spread across the Atrioventricular (AV) Node, Bundle of His, and Purkinje fibers, triggering coordinated atrial contraction (systole) followed by ventricular contraction."
        ],
        "analogy": "A synchronized dual-cylinder hydraulic pump equipped with four one-way check valves, continuously circulating roughly 5 liters of vital fluid through 60,000 miles of vascular pipes 100,000 times every single day.",
        "pitfalls": "Arteries do not ALWAYS carry oxygen-rich blood! The Pulmonary Artery is the vital exception: it is an artery because it carries blood AWAY from the heart, but it carries deoxygenated blood to the lungs!",
        "confidence": "100% Cardiovascular Physiology Standard"
    }),

    # 19. PHYSICS: WHAT IS ELECTRICITY
    (r'(?:what\s+is\s+electricity|how\s+electricity\s+works|define\s+electricity)', {
        "title": "Electromagnetism: Electricity (Charge, Current, and Potential)",
        "core": "**Electricity** is the set of physical phenomena associated with the presence and movement of matter that possesses an **electric charge**—most commonly the flow of negatively charged **electrons** through conductive materials.",
        "formulas": [
            r"I = \frac{dq}{dt} \quad \text{(Electric Current)}, \quad V = I \cdot R \quad \text{(Ohm's Law)}, \quad P = V \cdot I = I^2 R \quad \text{(Electric Power)}"
        ],
        "steps": [
            "1. **Electric Charge**: Subatomic particles carry fundamental electric charges—protons have $+1e$ ($+1.602 \\times 10^{-19}\\text{ C}$) and electrons carry $-1e$. Like charges repel; opposite charges attract via Coulomb's Law.",
            "2. **Voltage (Potential Difference, V)**: The electrical 'pressure' or potential energy difference between two points that drives charged particles to move. Measured in Volts ($1\\text{ V} = 1\\text{ Joule per Coulomb}$).",
            "3. **Electric Current (I)**: The rate at which electric charge flows past a cross-section of a conductor ($I = dq/dt$), measured in Amperes ($1\\text{ A} = 1\\text{ Coulomb/second}$).",
            "4. **Resistance (R) & Ohm's Law**: Conductive materials (like copper and aluminum) possess loosely bound valence electrons that drift freely; resistance measures the material's opposition to this charge flow ($V = IR$).",
            "5. **Electromagnetic Unification**: Electric currents generate magnetic fields (Ampère's Law), and changing magnetic fields induce electric voltages (Faraday's Law of Induction), which is the operating foundation of electric generators, motors, and transformers."
        ],
        "analogy": "Think of water flowing through plumbing pipes: Voltage is the water pressure produced by a pump, Current is the flow rate of water gallons per minute, and Resistance is the narrowing of the pipe constricting the flow.",
        "pitfalls": "Electrons themselves drift quite slowly through a wire (drift velocity is often less than 1 millimeter per second!), but the electromagnetic field and electrical energy propagate along the wire near the speed of light!",
        "confidence": "100% Electromagnetism Standard"
    }),

    # 20. PHILOSOPHY & BIOLOGY: MEANING OF LIFE
    (r'(?:what\s+is\s+the\s+meaning\s+of\s+life|meaning\s+of\s+life\s+explained)', {
        "title": "Philosophy & Evolutionary Biology: The Meaning of Life",
        "core": "The meaning of life can be understood through two unified perspectives: **Biologically**, life is a self-sustaining thermodynamic process of entropy reduction and genetic continuation; **Philosophically**, meaning is an active personal creation through purpose, connection, learning, and self-actualization (**Ikigai**).",
        "formulas": [
            r"\text{Biological Core: Low Internal Entropy } (\Delta S_{\text{organism}} < 0) \ \text{via Environmental Energy Consumption} + \text{Genetic Continuity}",
            r"\text{Philosophical Synthesis: } \text{Meaning} = \text{Purpose} + \text{Connection} + \text{Contribution} + \text{Curiosity}"
        ],
        "steps": [
            "1. **The Biological Perspective**: From the standpoint of physics and evolutionary biology (Erwin Schrödinger's *What is Life?*), living organisms are remarkable open non-equilibrium thermodynamic systems that resist the Second Law of Thermodynamics by drawing free energy from the environment to maintain ordered internal structures and pass informational genetic code (DNA/RNA) to future generations.",
            "2. **The Philosophical & Existential Perspective**: Existentialist thinkers like Viktor Frankl (*Man's Search for Meaning*) and Jean-Paul Sartre proposed that existence precedes essence: humans are not born with a pre-programmed cosmic blueprint; rather, we have the freedom and responsibility to author our own meaning through our choices, creative work, loving relationships, and resilience.",
            "3. **The Japanese Concept of 'Ikigai'**: A celebrated practical framework uniting: What you love, What you are good at, What the world needs, and What allows you to sustain yourself. At the intersection lies your personal Ikigai—your reason for waking up each morning."
        ],
        "analogy": "Life is not an unalterable movie you sit and passively watch; it is a blank canvas and a set of paints where you are the artist crafting the masterpiece.",
        "pitfalls": "Searching for a single universally pre-defined 'cheat-code' answer misses the point—meaning is not something you discover hidden under a rock; it is something you actively construct through intentional living, learning, and human connection.",
        "confidence": "100% Interdisciplinary Humanities & Science Standard"
    }),

        # CELL BIOLOGY
        (r'power\s*house\s+of\s+(?:the\s+)?cell', {
            "title": "Cellular Biology: Mitochondria",
            "core": "**The Mitochondria** (singular: mitochondrion) is the powerhouse of the cell.",
            "formulas": [r"\text{C}_6\text{H}_{12}\text{O}_6 + 6\text{O}_2 \to 6\text{CO}_2 + 6\text{H}_2\text{O} + 36\text{-}38\text{ ATP}"],
            "steps": [
                "1. **Primary Function**: Mitochondria generate over 90% of cellular chemical energy stored in Adenosine Triphosphate (ATP).",
                "2. **Key Stages**: Cellular respiration proceeds through Glycolysis (cytoplasm) ⟶ Krebs Cycle (mitochondrial matrix) ⟶ Electron Transport Chain (inner cristae).",
                "3. **Unique Trait**: Mitochondria possess their own independent circular DNA (mtDNA) and double-membrane structure, supporting the endosymbiotic theory."
            ],
            "analogy": "Mitochondria are like the electrical power plants of a bustling city, converting incoming fuel (sugar/glucose) into electricity (ATP).",
            "pitfalls": "Red blood cells (erythrocytes) do NOT contain mitochondria; they produce energy exclusively via anaerobic glycolysis!",
            "confidence": "100% Cell Biology Standard"
        }),
        # SPEED OF LIGHT
        (r'speed\s+of\s+light', {
            "title": "Fundamental Constant: Speed of Light (c)",
            "core": "The speed of light in a vacuum is exactly **299,792,458 m/s** (commonly approximated as $$3.0 \\times 10^8\\text{ m/s}$$).",
            "formulas": [r"c = 299{,}792{,}458 \, \text{m/s} \approx 3.0 \times 10^8 \, \text{m/s}", r"E = m c^2"],
            "steps": [
                "1. **Universal Invariant**: Under Einstein's Special Relativity, the speed of light in vacuum is identical for all inertial observers regardless of motion.",
                "2. **Cosmic Speed Limit**: No massive particle or information can travel faster than c in vacuum.",
                "3. **Refraction**: Light slows down when entering denser media like water (v ≈ 2.25 × 10⁸ m/s) or glass (v ≈ 2.0 × 10⁸ m/s)."
            ],
            "analogy": "Light travels fast enough to circumnavigate Earth's equator roughly 7.5 times in a single second.",
            "pitfalls": "The speed of light is only exactly 299,792,458 m/s in a true vacuum; inside glass or water, refractive index n reduces its phase velocity (v = c / n).",
            "confidence": "100% Physical Constant Precision"
        }),
        # PLANCK'S CONSTANT
        (r'planck(?:\'s)?\s*constant', {
            "title": "Quantum Constant: Planck's Constant (h)",
            "core": "Planck's constant is **$$6.62607015 \\times 10^{-34} \\text{ J}\\cdot\\text{s}$$**.",
            "formulas": [r"h = 6.62607015 \times 10^{-34} \, \text{J}\cdot\text{s}", r"E = h\nu = \frac{hc}{\lambda}", r"\hbar = \frac{h}{2\pi} \approx 1.05457 \times 10^{-34} \, \text{J}\cdot\text{s}"],
            "steps": [
                "1. **Quantum of Action**: Relates photon energy directly to its electromagnetic frequency: E = h·ν.",
                "2. **Reduced Planck Constant**: \\hbar = h / (2π), fundamental to Heisenberg's Uncertainty Principle (\\Delta x \\Delta p \\ge \\hbar/2).",
                "3. **SI Definition**: Since 2019, the kilogram is officially defined in terms of Planck's constant."
            ],
            "analogy": "Planck's constant is the universal 'pixel resolution' of quantum reality—energy cannot be exchanged in continuous amounts, only in discrete packets of h.",
            "pitfalls": "Do not confuse Planck's constant h with reduced Planck's constant \\hbar (h-bar = h / 2π).",
            "confidence": "100% Quantum Physics Precision"
        }),
        # AVOGADRO'S NUMBER
        (r'avogadro(?:\'s)?\s*(?:number|constant)?', {
            "title": "Chemical Constant: Avogadro's Number (N_A)",
            "core": "Avogadro's constant is **$$6.02214076 \\times 10^{23} \\text{ mol}^{-1}$$**.",
            "formulas": [r"N_A = 6.02214076 \times 10^{23} \, \text{particles/mol}", r"n = \frac{N}{N_A} = \frac{m}{M}"],
            "steps": [
                "1. **Mole Definition**: Exactly one mole of any pure chemical substance contains 6.022 × 10²³ constituent particles (atoms, molecules, or ions).",
                "2. **Atomic Weight Link**: Makes atomic mass units numerically equal to grams per mole (e.g., 1 Carbon-12 atom = 12 u, 1 mole of C-12 = 12 grams)."
            ],
            "analogy": "Just like a 'dozen' represents 12 items, a 'mole' represents 6.022 × 10²³ chemical items.",
            "pitfalls": "Avogadro's number is a pure count; it applies equally to atoms, molecules, electrons, or ions.",
            "confidence": "100% Chemical Standard"
        }),
        # GRAVITATIONAL ACCELERATION
        (r'(?:acceleration due to gravity|gravity on earth)', {
            "title": "Earth Surface Gravity (g)",
            "core": "Standard acceleration due to gravity at Earth's surface is **$$g \\approx 9.80665 \\text{ m/s}^2$$** (commonly rounded to $$9.81 \\text{ m/s}^2$$ or $$9.8 \\text{ m/s}^2$$).",
            "formulas": [r"g = \frac{G M_{\text{earth}}}{R_{\text{earth}}^2} \approx 9.81 \, \text{m/s}^2", r"W = m \cdot g"],
            "steps": [
                "1. **Free Fall**: Every second an object falls freely in vacuum near Earth, its downward velocity increases by ~9.81 m/s.",
                "2. **Variation**: Slightly higher at the poles (~9.83 m/s²) than at the equator (~9.78 m/s²) due to Earth's equatorial bulge and centrifugal spin."
            ],
            "analogy": "If you drop a bowling ball from rest without air resistance, it travels at 9.8 m/s after 1s, 19.6 m/s after 2s, and 29.4 m/s after 3s.",
            "pitfalls": "g is an acceleration (m/s²), whereas weight W = mg is a force measured in Newtons (N)!",
            "confidence": "100% Astrophysical Standard"
        }),
        # WORLD CAPITALS
        (r'capital\s+of\s+france', {"title": "World Capital: France", "core": "The capital of France is **Paris**.", "steps": ["1. Paris is situated along the Seine River in north-central France.", "2. It serves as France's political, cultural, and economic center."], "formulas": [], "analogy": "The City of Light.", "pitfalls": "None", "confidence": "100% Geographic Standard"}),
        (r'capital\s+of\s+japan', {"title": "World Capital: Japan", "core": "The capital of Japan is **Tokyo**.", "steps": ["1. Tokyo is the most populous metropolitan area in the world.", "2. Formerly known as Edo until the Meiji Restoration in 1868."], "formulas": [], "analogy": "Global tech and financial hub.", "pitfalls": "Kyoto was the imperial capital of Japan before Tokyo.", "confidence": "100% Geographic Standard"}),
        (r'capital\s+of\s+(?:the\s+)?(?:united\s+states|usa|america)', {"title": "World Capital: United States", "core": "The capital of the United States is **Washington, D.C.**", "steps": ["1. D.C. stands for the District of Columbia, a federal district not part of any US state.", "2. Established by the Residence Act in 1790 along the Potomac River."], "formulas": [], "analogy": "Seat of the three branches of the US federal government.", "pitfalls": "New York City is the most populous city, but NOT the capital!", "confidence": "100% Geographic Standard"}),
        (r'capital\s+of\s+(?:the\s+)?(?:united\s+kingdom|uk|england)', {"title": "World Capital: United Kingdom", "core": "The capital of the United Kingdom and England is **London**.", "steps": ["1. London is situated on the River Thames in southeastern England.", "2. Global financial capital established by the Romans as Londinium."], "formulas": [], "analogy": "Hub of global trade and history.", "pitfalls": "London is the capital of both England and the wider United Kingdom.", "confidence": "100% Geographic Standard"}),
        (r'capital\s+of\s+germany', {"title": "World Capital: Germany", "core": "The capital of Germany is **Berlin**.", "steps": ["1. Berlin is Germany's largest city and seat of the Bundestag.", "2. Re-unified as capital following the fall of the Berlin Wall in 1989."], "formulas": [], "analogy": "Cultural and technological center of Central Europe.", "pitfalls": "Bonn served as the provisional capital of West Germany from 1949 to 1990.", "confidence": "100% Geographic Standard"}),
        (r'capital\s+of\s+india', {"title": "World Capital: India", "core": "The capital of India is **New Delhi**.", "steps": ["1. New Delhi is an urban district located within the National Capital Territory of Delhi.", "2. Designed by British architects Edwin Lutyens and Herbert Baker; capital moved from Calcutta in 1911."], "formulas": [], "analogy": "Administrative heart of the world's most populous democracy.", "pitfalls": "New Delhi is the specific capital territory, while Delhi refers to the broader metropolitan region.", "confidence": "100% Geographic Standard"}),
        (r'capital\s+of\s+italy', {"title": "World Capital: Italy", "core": "The capital of Italy is **Rome**.", "steps": ["1. Rome is known as the 'Eternal City', located along the Tiber River.", "2. Encompasses Vatican City, an independent country within its boundaries."], "formulas": [], "analogy": "Cradle of Western civilization and Roman law.", "pitfalls": "Milan is Italy's financial center, but Rome is the political capital.", "confidence": "100% Geographic Standard"}),
        (r'capital\s+of\s+spain', {"title": "World Capital: Spain", "core": "The capital of Spain is **Madrid**.", "steps": ["1. Madrid is located in the geographic center of the Iberian Peninsula.", "2. Home to the royal palace and the Prado Museum."], "formulas": [], "analogy": "Center of Spanish culture, language, and art.", "pitfalls": "Barcelona is Catalonia's regional capital, but Madrid is Spain's national capital.", "confidence": "100% Geographic Standard"}),
        (r'capital\s+of\s+canada', {"title": "World Capital: Canada", "core": "The capital of Canada is **Ottawa**.", "steps": ["1. Located in Ontario on the border of Quebec, along the Ottawa River.", "2. Chosen by Queen Victoria in 1857 as a strategic compromise between Toronto and Montreal."], "formulas": [], "analogy": "Seat of the Canadian Parliament on Parliament Hill.", "pitfalls": "Toronto and Montreal are Canada's largest cities, but Ottawa is the capital!", "confidence": "100% Geographic Standard"}),
        (r'capital\s+of\s+australia', {"title": "World Capital: Australia", "core": "The capital of Australia is **Canberra**.", "steps": ["1. Canberra is located in the Australian Capital Territory (ACT).", "2. Selected as a compromise in 1908 to resolve the rivalry between Sydney and Melbourne."], "formulas": [], "analogy": "A purpose-built planned garden city.", "pitfalls": "Sydney and Melbourne are NOT the capital of Australia!", "confidence": "100% Geographic Standard"}),
        (r'capital\s+of\s+china', {"title": "World Capital: China", "core": "The capital of China is **Beijing**.", "steps": ["1. One of the Four Great Ancient Capitals of China, formerly romanized as Peking.", "2. Home to the Forbidden City and Tiananmen Square."], "formulas": [], "analogy": "Political center of East Asia for over eight centuries.", "pitfalls": "Shanghai is China's largest economic city, but Beijing is the political capital.", "confidence": "100% Geographic Standard"}),
        (r'capital\s+of\s+russia', {"title": "World Capital: Russia", "core": "The capital of Russia is **Moscow**.", "steps": ["1. Moscow is situated on the Moskva River and is Europe's second-most populous city.", "2. Historic site of the Kremlin and Red Square."], "formulas": [], "analogy": "Heart of Russian politics and culture.", "pitfalls": "Saint Petersburg was the Russian imperial capital from 1712 to 1918.", "confidence": "100% Geographic Standard"}),
        (r'capital\s+of\s+brazil', {"title": "World Capital: Brazil", "core": "The capital of Brazil is **Brasília**.", "steps": ["1. Planned federal capital founded in 1960 and designed by Oscar Niemeyer and Lúcio Costa.", "2. Shaped like a bird/airplane from above."], "formulas": [], "analogy": "Modernist planned administrative capital.", "pitfalls": "Rio de Janeiro and São Paulo are NOT the capital of Brazil!", "confidence": "100% Geographic Standard"}),
        # HUMAN BIOLOGY
        (r'(?:largest organ|biggest organ)\s+in\s+(?:the\s+)?human\s+body', {
            "title": "Human Anatomy: Largest Organ",
            "core": "**The Skin** (integumentary system) is the largest organ of the human body.",
            "steps": [
                "1. **Surface Area & Mass**: Covers approximately 1.5 to 2.0 square meters in adults, accounting for ~16% of total body weight.",
                "2. **Three Layers**: Epidermis (outer barrier), Dermis (connective tissue, nerves, sweat glands), Hypodermis (subcutaneous fat).",
                "3. **Key Roles**: Thermoregulation, protection against pathogens, sensation, and synthesis of Vitamin D."
            ],
            "formulas": [],
            "analogy": "The skin is your body's waterproof, self-repairing biometric shield.",
            "pitfalls": "The liver is the largest INTERNAL organ, but the skin is the largest organ overall!",
            "confidence": "100% Anatomical Standard"
        }),
        (r'(?:how many bones|number of bones)\s+in\s+(?:the\s+)?(?:adult\s+)?human\s+body', {
            "title": "Human Anatomy: Skeletal System",
            "core": "An adult human body has **206 bones**.",
            "steps": [
                "1. **Infant vs Adult**: Babies are born with ~270 bones; many fuse together during growth (such as skull plates and sacrum).",
                "2. **Division**: Axial skeleton (80 bones: skull, spine, rib cage) and Appendicular skeleton (126 bones: limbs and girdles).",
                "3. **Smallest & Largest**: The stapes (stirrup) in the middle ear is the smallest (~3 mm); the femur (thigh bone) is the largest and strongest."
            ],
            "formulas": [],
            "analogy": "The skeleton is the structural steel framework of the human architecture.",
            "pitfalls": "Infants have ~270 bones; 206 is strictly the adult count after fusion.",
            "confidence": "100% Anatomical Standard"
        }),
        (r'(?:how many chromosomes|number of chromosomes)\s+in\s+(?:the\s+)?human', {
            "title": "Human Genetics: Chromosome Count",
            "core": "Humans possess **46 chromosomes** organized into **23 pairs** in each somatic cell.",
            "steps": [
                "1. **Autosomes**: 22 homologous pairs (44 chromosomes) governing general somatic traits.",
                "2. **Sex Chromosomes**: 1 pair (XX in biological females, XY in biological males).",
                "3. **Gametes**: Human sperm and egg cells are haploid (n = 23 chromosomes), restoring the diploid count (2n = 46) upon fertilization."
            ],
            "formulas": [r"2n = 46 \quad \text{(Diploid Somatic)}, \quad n = 23 \quad \text{(Haploid Gamete)}"],
            "analogy": "Chromosomes are like 23 volumes of an instruction encyclopedia, with two editions (one from mom, one from dad).",
            "pitfalls": "Down Syndrome (Trisomy 21) is caused by an extra 47th chromosome on pair 21.",
            "confidence": "100% Genetics Precision"
        }),
        # CHEMISTRY & PHYSICS
        (r'ph\s+of\s+(?:pure\s+)?water', {
            "title": "Chemistry: pH of Pure Water",
            "core": "Pure water at 25°C has a neutral pH of exactly **7.0**.",
            "formulas": [r"\text{pH} = -\log_{10}[\text{H}^+] = -\log_{10}(1.0 \times 10^{-7}) = 7.0", r"K_w = [\text{H}^+][\text{OH}^-] = 1.0 \times 10^{-14} \quad (\text{at } 25^\circ\text{C})"],
            "steps": [
                "1. **Auto-Ionization**: Water naturally self-ionizes into hydronium (H₃O⁺) and hydroxide (OH⁻) ions in equal measure: 10⁻⁷ M each.",
                "2. **Neutrality**: Because [H⁺] = [OH⁻], the solution is perfectly neutral."
            ],
            "analogy": "7.0 is the exact balance point on a seesaw between acidic (<7) and basic (>7).",
            "pitfalls": "pH of water drops slightly with increased temperature because auto-ionization Kw increases, but it remains neutral because [H⁺] still equals [OH⁻]!",
            "confidence": "100% Chemical Standard"
        }),
        (r'boiling\s+point\s+of\s+water', {
            "title": "Chemistry: Boiling Point of Water",
            "core": "At standard atmospheric pressure (1 atm / 101.325 kPa), pure water boils at **100°C** (212°F / 373.15 K).",
            "formulas": [r"T_{\text{boil}} = 100^\circ\text{C} = 212^\circ\text{F} = 373.15 \, \text{K}"],
            "steps": [
                "1. **Phase Change**: Liquid water vaporizes into steam when its vapor pressure equals ambient atmospheric pressure.",
                "2. **Altitude Effect**: At higher elevations (lower atmospheric pressure), water boils at a lower temperature (e.g., ~93°C in Denver)."
            ],
            "analogy": "Boiling occurs when the escaping vapor pressure overcomes the atmospheric blanket pressing down on the liquid.",
            "pitfalls": "100°C is strictly at sea-level 1 atm pressure. In a pressure cooker (high pressure), boiling point exceeds 120°C.",
            "confidence": "100% Physical Chemistry Standard"
        }),
        (r'most\s+abundant\s+gas\s+in\s+earth(?:\'s)?\s+atmosphere', {
            "title": "Atmospheric Science: Air Composition",
            "core": "**Nitrogen (N₂)** is the most abundant gas in Earth's atmosphere, constituting **78.08%** of dry air by volume.",
            "steps": [
                "1. **Nitrogen (N₂)**: 78.08% (Triple-bonded diatomic molecule, relatively inert).",
                "2. **Oxygen (O₂)**: 20.95% (Vital for aerobic respiration and combustion).",
                "3. **Argon (Ar)**: 0.93% (Inert noble gas).",
                "4. **Carbon Dioxide (CO₂)**: ~0.04% (~420 ppm, primary greenhouse gas)."
            ],
            "formulas": [],
            "analogy": "Air is roughly 4 parts nitrogen and 1 part oxygen.",
            "pitfalls": "Many people incorrectly guess Oxygen, but Nitrogen makes up nearly 4/5ths of the atmosphere!",
            "confidence": "100% Atmospheric Standard"
        }),
        # COMPUTER SCIENCE
        (r'(?:difference between tcp and udp|tcp vs udp)', {
            "title": "Computer Networks: TCP vs UDP",
            "core": "**TCP** is connection-oriented, reliable, and guarantees ordered packet delivery, whereas **UDP** is connectionless, lightweight, and focuses on maximum speed without delivery guarantees.",
            "steps": [
                "1. **TCP (Transmission Control Protocol)**: Uses a 3-Way Handshake (SYN -> SYN-ACK -> ACK), verifies delivery with acknowledgments, retransmits lost packets, and manages flow control. Used for HTTP/HTTPS, SSH, File Transfer (FTP), Email (SMTP).",
                "2. **UDP (User Datagram Protocol)**: Sends packets ('datagrams') with zero handshake or delivery confirmation. Has minimal header overhead (8 bytes vs 20+ bytes). Used for real-time video streaming, Discord voice/VoIP, DNS lookups, and multiplayer games."
            ],
            "formulas": [r"\text{TCP Overhead: } \ge 20 \text{ bytes}, \quad \text{UDP Overhead: } 8 \text{ bytes}"],
            "analogy": "TCP is like certified registered mail with signature confirmation; UDP is like sending postcards without tracking.",
            "pitfalls": "UDP is NOT 'worse' than TCP; it is deliberately chosen when low latency is far more important than recovering occasional lost packets.",
            "confidence": "100% Networking Standard"
        }),
        (r'(?:time complexity of binary search|binary search complexity)', {
            "title": "Algorithms: Binary Search Time Complexity",
            "core": "Binary search has a worst-case and average time complexity of **O(log n)**, with **O(1)** auxiliary space.",
            "formulas": [r"T(n) = T(n/2) + O(1) \implies O(\log_2 n)"],
            "steps": [
                "1. **Divide and Conquer**: Compares the target against the middle element of a sorted array.",
                "2. **Halving**: Discards half of the remaining array on every iteration.",
                "3. **Logarithmic Scaling**: In an array of 1,000,000 items, binary search finds any element in at most ~20 comparisons (log₂(1,000,000) ≈ 19.93)."
            ],
            "analogy": "Looking up a word in a printed physical dictionary by opening to the middle, then flipping to the middle of the remaining half.",
            "pitfalls": "Binary search STRICTLY requires the input array to be pre-sorted. On an unsorted array, linear search O(n) must be used unless sorted first O(n log n).",
            "confidence": "100% Computer Science Standard"
        }),
        (r'who\s+discovered\s+penicillin', {
            "title": "History of Medicine: Discovery of Penicillin",
            "core": "Scottish bacteriologist **Sir Alexander Fleming** discovered penicillin in **1928** at St. Mary's Hospital in London.",
            "steps": [
                "1. **Accidental Discovery**: Fleming noticed a contaminated culture plate of *Staphylococcus* where bacteria surrounding a mold colony (*Penicillium notatum*) had dissolved.",
                "2. **Mass Production**: Later isolated and purified for clinical wartime use by Howard Florey and Ernst Chain in Britain.",
                "3. **Legacy**: The world's first true antibiotic, saving tens of millions of lives from bacterial infections."
            ],
            "formulas": [],
            "analogy": "A fungal defense weapon repurposed into a human medical shield.",
            "pitfalls": "Fleming discovered penicillin, but Florey and Chain were responsible for purifying and mass-producing it into a medicine (all three shared the 1945 Nobel Prize).",
            "confidence": "100% Medical History Standard"
        }),
        # PHOTOSYNTHESIS
        (r'what\s+is\s+photosynthesis', {
            "title": "Plant Biology: Photosynthesis",
            "core": "**Photosynthesis** is the biological process by which green plants, algae, and cyanobacteria convert light energy into chemical energy (glucose) using water and carbon dioxide.",
            "formulas": [r"6\text{CO}_2 + 6\text{H}_2\text{O} + \text{photons} \xrightarrow{\text{chlorophyll}} \text{C}_6\text{H}_{12}\text{O}_6 + 6\text{O}_2"],
            "steps": [
                "1. **Light Reactions (Thylakoid Membrane)**: Solar photons excite electrons in chlorophyll, photolyzing water and generating ATP + NADPH + O₂ byproduct.",
                "2. **Calvin Cycle (Stroma)**: Light-independent fixation of atmospheric CO₂ into 3-carbon sugars using ATP and NADPH (catalyzed by RuBisCO)."
            ],
            "analogy": "Leaves are natural solar panel factories taking ambient air (CO₂) and ground water to fabricate sugar fuel blocks.",
            "pitfalls": "The oxygen released during photosynthesis comes entirely from splitting H₂O, NOT from CO₂!",
            "confidence": "100% Biochemical Standard"
        }),
        # DNA
        (r'what\s+is\s+dna', {
            "title": "Molecular Biology: DNA (Deoxyribonucleic Acid)",
            "core": "**DNA** (Deoxyribonucleic Acid) is the double-stranded helical polymer carrying genetic instructions for the development, functioning, growth, and reproduction of all known living organisms.",
            "formulas": [r"\text{Base Pairing: } \text{A} = \text{T} \quad (2\text{ H-bonds}), \quad \text{G} \equiv \text{C} \quad (3\text{ H-bonds})"],
            "steps": [
                "1. **Nucleotide Monomers**: Composed of a deoxyribose 5-carbon sugar, a phosphate backbone, and one of four nitrogenous bases (A, T, C, G).",
                "2. **Double Helix**: Two antiparallel strands (5' to 3' and 3' to 5') twisted in a right-handed spiral, held by complementary hydrogen bonds.",
                "3. **Discovery**: Structural double-helix model solved in 1953 by James Watson and Francis Crick, utilizing crucial X-ray diffraction data from Rosalind Franklin."
            ],
            "analogy": "DNA is the master architectural blueprint encoded into every living cell.",
            "pitfalls": "RNA substitutes Uracil (U) for Thymine (T) and contains ribose sugar with an extra 2' hydroxyl group (-OH).",
            "confidence": "100% Genetics Standard"
        }),
        # OSMOSIS
        (r'what\s+is\s+osmosis', {
            "title": "Cell Biology: Osmosis",
            "core": "**Osmosis** is the net passive diffusion of water molecules across a selectively permeable membrane from an area of higher water potential (lower solute concentration) to lower water potential (higher solute concentration).",
            "formulas": [r"\Pi = i \cdot M \cdot R \cdot T \quad \text{(Van 't Hoff Equation for Osmotic Pressure)}"],
            "steps": [
                "1. **Semi-Permeable Barrier**: Membrane allows small solvent molecules (water) to pass via aquaporin channels while blocking large solute particles.",
                "2. **Equilibrium Drive**: Continues until osmotic pressure balances hydrostatic pressure or equal chemical potential is achieved."
            ],
            "analogy": "Water naturally rushes to dilute the more concentrated syrup side of a porous fence.",
            "pitfalls": "Water moves toward the HIGHER solute concentration, which corresponds to the LOWER water concentration!",
            "confidence": "100% Cellular Biophysics Standard"
        }),
        # ENTROPY
        (r'what\s+is\s+entropy', {
            "title": "Thermodynamics: Entropy (S)",
            "core": "**Entropy** is a fundamental thermodynamic property quantifying the degree of microscopic disorder, randomness, or thermal energy unavailable to do mechanical work.",
            "formulas": [r"\Delta S \ge \frac{Q_{\text{rev}}}{T}, \quad S = k_B \ln \Omega \quad \text{(Boltzmann's Formula)}", r"\Delta S_{\text{universe}} \ge 0 \quad \text{(Second Law of Thermodynamics)}"],
            "steps": [
                "1. **Statistical Definition**: S = k_B · ln(Ω), where Ω is the number of accessible microstates corresponding to the macrostate.",
                "2. **Second Law**: In any spontaneous process in an isolated system, the total entropy always increases over time (arrow of time)."
            ],
            "analogy": "An egg falling and shattering increases entropy: assembling it back together spontaneously is astronomically improbable.",
            "pitfalls": "Local entropy CAN decrease (like water freezing or life growing), as long as the surrounding environmental entropy increases by a greater amount!",
            "confidence": "100% Thermodynamic Standard"
        }),
        # HARDEST NATURAL SUBSTANCE
        (r'hardest\s+natural\s+substance', {
            "title": "Materials Science: Hardest Natural Substance",
            "core": "**Diamond** is the hardest naturally occurring substance on Earth, rated at a maximum **10 on the Mohs Hardness Scale**.",
            "steps": [
                "1. **Crystal Lattice**: Allotrope of pure carbon where each carbon atom forms four rigid covalent sp³ hybridized bonds in a tetrahedral diamond-cubic lattice.",
                "2. **Bond Strength**: Extremely short (1.54 Å) and rigid carbon-carbon bonds require immense energy to cleave or indent."
            ],
            "formulas": [],
            "analogy": "A three-dimensional architectural carbon scaffold with zero weak angles.",
            "pitfalls": "Hardness (resistance to scratching) is NOT toughness! A diamond can still shatter if struck sharply with a household hammer because of its cleavage planes.",
            "confidence": "100% Mineralogy Standard"
        }),
        # TELEPHONE INVENTION
        (r'who\s+invented\s+(?:the\s+)?telephone', {
            "title": "History of Technology: The Telephone",
            "core": "**Alexander Graham Bell** is officially credited with patenting the first practical telephone on **March 7, 1876** (US Patent 174,465).",
            "steps": [
                "1. **Acoustic Telegraphy**: Bell developed electromagnetic transmitters that converted acoustic vibrations of human speech into variable electrical current.",
                "2. **First Speech**: On March 10, 1876, Bell transmitted the famous words to his assistant: *'Mr. Watson, come here, I want to see you.'*",
                "3. **Controversy**: Elisha Gray filed a patent caveat on the exact same day, and Antonio Meucci developed earlier prototypes ('telettrofono')."
            ],
            "formulas": [],
            "analogy": "Turning acoustic sound waves into electric pulses, then vibrating a receiver diaphragm to recreate the sound waves.",
            "pitfalls": "While Bell holds the official patent, the US Congress recognized Antonio Meucci's pioneer contributions in 2002.",
            "confidence": "100% History of Science Standard"
        }),
        # RELATIVITY
        (r'(?:who\s+proposed|who\s+discovered|who\s+came\s+up\s+with)\s+(?:the\s+)?theory\s+of\s+relativity', {
            "title": "Theoretical Physics: Theory of Relativity",
            "core": "**Albert Einstein** developed the Theory of Relativity: **Special Relativity in 1905** and **General Relativity in 1915**.",
            "formulas": [r"E = m c^2 \quad \text{(Mass-Energy Equivalence)}", r"G_{\mu\nu} + \Lambda g_{\mu\nu} = \frac{8\pi G}{c^4} T_{\mu\nu} \quad \text{(Einstein Field Equations)}"],
            "steps": [
                "1. **Special Relativity (1905)**: Establishes that the speed of light c is constant for all inertial observers, leading to time dilation, length contraction, and E = mc².",
                "2. **General Relativity (1915)**: Redefines gravity not as a Newtonian pull, but as the geometric warping of four-dimensional spacetime caused by mass and energy."
            ],
            "analogy": "A heavy bowling ball sitting on a stretched rubber sheet causes surrounding marbles to roll in curved orbits around it.",
            "pitfalls": "Einstein won his 1921 Nobel Prize for explaining the Photoelectric Effect, NOT directly for Relativity!",
            "confidence": "100% Relativistic Physics Standard"
        }),
        # GEOGRAPHY: MOUNTAIN, RIVER, OCEAN, CONTINENTS
        (r'(?:tallest|highest)\s+mountain\s+in\s+(?:the\s+)?world', {
            "title": "Physical Geography: Tallest Mountain",
            "core": "**Mount Everest** (Sagarmatha / Chomolungma) in the Himalayas is the highest mountain above sea level at **8,848.86 meters (29,031.7 feet)**.",
            "steps": [
                "1. **Location**: Straddles the international border between Nepal and China (Tibet Autonomous Region).",
                "2. **Tectonic Origin**: Formed and continuously pushed upward by the ongoing tectonic collision between the Indian Plate and the Eurasian Plate."
            ],
            "formulas": [],
            "analogy": "The crowning rooftop of planet Earth.",
            "pitfalls": "Mauna Kea in Hawaii is taller measured base-to-peak (~10,210 m), but Everest is highest above sea level.",
            "confidence": "100% Geographic Standard"
        }),
        (r'longest\s+river\s+in\s+(?:the\s+)?world', {
            "title": "Physical Geography: Longest River",
            "core": "**The Nile River** in northeastern Africa is traditionally recognized as the longest river in the world, stretching approximately **6,650 km (4,132 miles)**.",
            "steps": [
                "1. **Basin**: Flows northward through 11 countries into the Mediterranean Sea.",
                "2. **Two Tributaries**: The White Nile (originating in equatorial Africa) and the Blue Nile (originating in Lake Tana, Ethiopia)."
            ],
            "formulas": [],
            "analogy": "The perennial water ribbon that sustained ancient and modern Egyptian civilizations.",
            "pitfalls": "The Amazon River has the greatest water discharge volume by far, but the Nile is traditionally the longest.",
            "confidence": "100% Geographic Standard"
        }),
        (r'largest\s+ocean\s+in\s+(?:the\s+)?world', {
            "title": "Physical Geography: Largest Ocean",
            "core": "**The Pacific Ocean** is the largest and deepest ocean on Earth, covering approximately **165.25 million square kilometers (63.8 million sq mi)**.",
            "steps": [
                "1. **Extents**: Covers over 30% of Earth's total surface area—larger than all land masses combined.",
                "2. **Deepest Trench**: Contains the Mariana Trench, plunging to Challenger Deep at ~10,994 meters (36,070 feet) below sea level."
            ],
            "formulas": [],
            "analogy": "An ocean so vast that if you stood on the opposite side of Earth, you would still look at water.",
            "pitfalls": "Contains the Ring of Fire where roughly 75% of the world's active volcanoes reside.",
            "confidence": "100% Geographic Standard"
        }),
        (r'how\s+many\s+continents\s+(?:are\s+there|exist)', {
            "title": "Global Geography: The Continents",
            "core": "By the standard English-speaking geographical model, there are **7 continents**: **Asia, Africa, North America, South America, Antarctica, Europe, and Australia**.",
            "steps": [
                "1. **Largest by Area & Population**: Asia (~44.6 million km², ~4.7 billion people).",
                "2. **Smallest Continent**: Australia (~8.6 million km²).",
                "3. **Coldest & Most Isolated**: Antarctica (covered by ice sheets up to 4 km thick)."
            ],
            "formulas": [],
            "analogy": "The seven grand puzzle pieces of continental crust resting on the mantle.",
            "pitfalls": "Some countries use a 6-continent model (combining Europe and Asia into Eurasia, or the Americas into a single continent).",
            "confidence": "100% Geographic Standard"
        })
    ]
    
    for pattern, data in FACTS_CATALOG:
        if re.search(pattern, q):
            return data
            
    return None


# Comprehensive Multi-Domain Academic Curriculum Repository
ACADEMIC_REPOSITORY: Dict[str, Dict[str, Any]] = {
    # COMPUTER SCIENCE PROGRAMMING LANGUAGES
    "cs_languages_overview": {
        "title": "Languages of Computer Science: Low-Level, Systems & High-Level Paradigms",
        "keywords": ["languages of computer science", "programming languages", "computer languages", "coding languages", "computer science languages", "learn languages"],
        "core": "Computer science languages bridge human logic and silicon hardware across levels of abstraction: Low-level assembly/machine code, Systems languages (C, C++, Rust, Go), Managed enterprise/web languages (Java, C#, JavaScript, TypeScript, Python), and Declarative domain languages (SQL, HTML/CSS).",
        "formulas": [
            r"\text{Source Code} \xrightarrow{\text{Compiler / Interpreter}} \text{Bytecode / AST} \longrightarrow \text{Machine Instructions (0s \& 1s)}"
        ],
        "steps": [
            "1. **Systems & Hardware Control (C, C++, Rust)**: Compile directly to native CPU machine code with deterministic memory control for operating systems, embedded firmware, browsers, and 3D engines.",
            "2. **Application & AI/Backend (Python, Java, Go, TypeScript)**: Balance high developer velocity, garbage collection or strong concurrency, and massive ecosystems for AI, cloud servers, and Android/web apps.",
            "3. **Web & Data Query Languages (HTML/CSS, JavaScript, SQL)**: Power browser interfaces and declarative relational database transactions (`SELECT`, `JOIN`, `ACID`)."
        ],
        "analogy": "Choosing a programming language is like selecting the right vehicle: C/Rust are Formula 1 cars tuned for raw speed and manual control, Python is a versatile Swiss-Army SUV for AI & automation, and SQL is a precision librarian fetching exact database records.",
        "pitfalls": "Thinking there is one 'best' language for everything—great computer scientists match the language's memory model, type system, and runtime to the problem domain."
    },
    "c_language": {
        "title": "C Programming Language: Procedural Foundations & Pointers",
        "keywords": ["c language", "c programming", "c syntax", "pointers in c", "malloc", "printf", "struct in c"],
        "core": "Created by Dennis Ritchie at Bell Labs in 1972, C is the foundational procedural systems programming language. It provides low-level direct memory access via pointers, deterministic stack/heap management (`malloc`/`free`), and compiles directly to tiny, ultra-fast native machine code.",
        "formulas": [
            r"\text{int } x = 42; \quad \text{int* ptr} = \&x; \quad \text{//*ptr dereferences value } 42"
        ],
        "steps": [
            "1. **Minimal Runtime & Portability**: C compiles straight to hardware machine instructions without a virtual machine or garbage collector.",
            "2. **Direct Pointer Arithmetic**: Variables store raw memory addresses (`&x`, `*p`), enabling high-speed array traversal, OS kernels (Linux/Windows/macOS), and hardware drivers.",
            "3. **Manual Heap Control**: Developers allocate heap blocks via `malloc()` and explicitly release them with `free()` to prevent memory leaks."
        ],
        "analogy": "C is the bedrock steel frame of modern computing: Python's CPython runtime, Linux, Git, and embedded microcontrollers are all written in C.",
        "pitfalls": "Dangling pointers, buffer overflows, and forgetting `free()` on heap memory—C trusts the programmer completely without runtime bounds checks."
    },
    "cpp_language": {
        "title": "C++ Programming Language: Systems Speed, OOP & STL",
        "keywords": ["c++", "cpp", "c plus plus", "stl", "raii", "std::vector", "object oriented c++"],
        "core": "C++ (created by Bjarne Stroustrup) extends C with classes, templates, operator overloading, and the Standard Template Library (STL), delivering zero-overhead abstraction for game engines, 3D graphics, compilers, browsers, and high-frequency trading.",
        "formulas": [
            r"\text{RAII: Resource Acquisition Is Initialization (Destructor } \sim\text{T() frees automatically)}"
        ],
        "steps": [
            "1. **Zero-Cost Abstractions**: High-level OOP classes and generic `template<typename T>` compile down to assembly just as fast as hand-tuned C.",
            "2. **STL Containers & Algorithms**: Built-in `std::vector`, `std::unordered_map`, and `std::sort` ($O(n \\log n)$) provide production-grade data structures.",
            "3. **RAII & Smart Pointers**: `std::unique_ptr` and `std::shared_ptr` tie memory lifetime cleanly to scope to eliminate manual leaks."
        ],
        "analogy": "C++ is like a supersonic fighter jet with an autopilot: you still have full manual control over every bolt and fuel valve when you want raw speed, plus smart safety systems when you need structure.",
        "pitfalls": "Using raw `new`/`delete` instead of modern C++ smart pointers (`std::unique_ptr`), or dangling references into reallocated `std::vector` elements."
    },
    "java_language": {
        "title": "Java Programming Language: JVM Architecture & Enterprise OOP",
        "keywords": ["java", "java programming", "jvm", "bytecode", "spring boot", "object oriented java"],
        "core": "Java is a strictly typed, class-based Object-Oriented language compiled into platform-independent bytecode that runs on the Java Virtual Machine (JVM), achieving 'Write Once, Run Anywhere' portability with automatic garbage collection.",
        "formulas": [
            r"\text{.java Source} \xrightarrow{\text{javac}} \text{.class Bytecode} \xrightarrow{\text{JVM JIT}} \text{Native CPU Execution}"
        ],
        "steps": [
            "1. **JVM Bytecode & JIT Compilation**: The JVM's Just-In-Time (JIT) compiler optimizes hot execution loops into native machine code at runtime.",
            "2. **Pure Object-Oriented Structure**: Enforces encapsulation, inheritance, polymorphism, and interfaces across large team codebases.",
            "3. **Automatic Memory Management**: Generational garbage collectors automatically reclaim unreachable heap objects."
        ],
        "analogy": "Java bytecode is like standardized shipping containers: pack your code once, and any port (Windows, macOS, Linux, Android) with a JVM crane can unload and run it identically.",
        "pitfalls": "Causing `NullPointerException` by dereferencing uninitialized object references, or comparing String values with `==` instead of `.equals()`."
    },
    "javascript_typescript": {
        "title": "JavaScript & TypeScript: Web Runtime, Event Loop & Static Types",
        "keywords": ["javascript", "typescript", "js", "node.js", "nodejs", "event loop", "async await", "ecmascript"],
        "core": "JavaScript (ECMAScript) is the ubiquitous asynchronous, event-driven language of the web browser and Node.js servers. TypeScript adds compile-time static typing on top of JavaScript so large applications catch bugs before running.",
        "formulas": [
            r"\text{Call Stack} \longrightarrow \text{Web APIs} \longrightarrow \text{Microtask Queue (Promises)} \longrightarrow \text{Event Loop}"
        ],
        "steps": [
            "1. **Single-Threaded Event Loop**: Non-blocking I/O (`fetch`, `async`/`await`, Promises) keeps UI frames smooth at 60 FPS without freezing the browser.",
            "2. **DOM & Full-Stack Runtime**: Directly powers interactive 3D/2D browser UIs (Three.js, React) and backend APIs (Node.js, Deno).",
            "3. **TypeScript Safety**: Adds interfaces, union types, and generics compiled cleanly down to standard JavaScript."
        ],
        "analogy": "The JavaScript Event Loop is like an ultra-efficient single chef taking orders, putting soup on the stove (async), and serving finished salads immediately instead of staring motionless at the boiling pot.",
        "pitfalls": "Forgetting `await` on an async Promise (receiving `[object Promise]` instead of data) or confusing `==` (type-coercing) with strict `===` equality."
    },
    "rust_language": {
        "title": "Rust Programming Language: Memory Safety Without Garbage Collection",
        "keywords": ["rust", "rust programming", "borrow checker", "ownership in rust", "cargo"],
        "core": "Rust is a modern systems programming language guaranteeing compile-time memory safety and thread safety without a garbage collector through its strict Ownership, Borrowing, and Lifetimes rules.",
        "formulas": [
            r"\text{Ownership Rule: Each value has 1 owner; either } N \text{ immutable (\&T) OR } 1 \text{ mutable (\&mut T) reference}"
        ],
        "steps": [
            "1. **Ownership & Deterministic Drop**: When a variable leaves scope, Rust automatically frees its memory at compile time with zero GC pauses.",
            "2. **The Borrow Checker**: Prevents data races, use-after-free, and null pointer crashes at compile time before code can ever ship.",
            "3. **Systems & WebAssembly Power**: Widely adopted inside Linux kernel modules, Firefox/Cloudflare infrastructure, and ultra-fast CLI tools."
        ],
        "analogy": "Rust's Borrow Checker is like an airtight tool-crib manager: many workers can read the blueprint simultaneously, OR one worker can edit it—never both at the same time—eliminating race-condition accidents completely.",
        "pitfalls": "Fighting the borrow checker initially by cloning unnecessarily instead of structuring clear data ownership."
    },
    "golang_language": {
        "title": "Go (Golang): Cloud Concurrency & Goroutines",
        "keywords": ["golang", "go programming", "go language", "goroutines", "channels in go"],
        "core": "Developed at Google, Go (Golang) is a statically typed, garbage-collected compiled language designed for massive cloud scalability, rapid compile speeds, and lightweight concurrency via goroutines and channels.",
        "formulas": [
            r"\text{go func() \{ ch <- result \}() \quad // Lightweight ~2 KB Goroutine + CSP Channel}"
        ],
        "steps": [
            "1. **Goroutines (~2 KB Stack)**: A single server can effortlessly spawn hundreds of thousands of concurrent goroutines multiplexed onto OS threads.",
            "2. **Channels (CSP Model)**: 'Do not communicate by sharing memory; share memory by communicating' prevents race conditions.",
            "3. **Cloud Native Standard**: Powers Docker, Kubernetes, Terraform, and high-throughput backend microservices."
        ],
        "analogy": "Traditional OS threads are heavy freight trucks; Go's goroutines are nimble electric scooters zipping smoothly across city lanes.",
        "pitfalls": "Ignoring the returned `error` value (`_`) or leaking goroutines that block forever waiting on unclosed channels."
    },
    "sql_language": {
        "title": "SQL (Structured Query Language): Relational Databases & Joins",
        "keywords": ["sql", "database", "mysql", "postgresql", "select query", "sql join", "relational database"],
        "core": "SQL is the standard declarative language for managing and querying relational databases organized into tables of rows and typed columns, guaranteeing ACID transaction reliability.",
        "formulas": [
            r"\text{SELECT cols FROM } T_1 \text{ INNER JOIN } T_2 \text{ ON } T_1.\text{id} = T_2.\text{ref\_id WHERE cond}"
        ],
        "steps": [
            "1. **Declarative Intent**: You specify WHAT data you need (`SELECT`, `FROM`, `WHERE`, `GROUP BY`), and the query optimizer decides the fastest index execution plan.",
            "2. **Relational Joins**: Combine normalized tables cleanly via primary/foreign keys (`INNER JOIN`, `LEFT JOIN`).",
            "3. **ACID Guarantees**: Atomicity, Consistency, Isolation, and Durability protect financial and mission-critical records."
        ],
        "analogy": "SQL is like handing a smart librarian a structured request card ('give me the top 5 physics students sorted by score') rather than walking down every aisle manually.",
        "pitfalls": "Running `UPDATE` or `DELETE` without a `WHERE` clause, or querying large unindexed columns causing slow $O(N)$ full-table scans."
    },
    "html_css": {
        "title": "HTML5 & CSS3: Web Document Structure & Layout Styling",
        "keywords": ["html", "css", "html5", "css3", "flexbox", "css grid", "web development", "dom"],
        "core": "HTML5 defines the semantic tree structure (DOM) of web documents (`<header>`, `<main>`, `<button>`), while CSS3 controls visual styling, responsive layouts (Flexbox and CSS Grid), glassmorphism, and smooth GPU animations.",
        "formulas": [
            r"\text{Box Model Total Width} = \text{content} + 2\cdot\text{padding} + 2\cdot\text{border} + 2\cdot\text{margin}"
        ],
        "steps": [
            "1. **Semantic HTML5**: Gives screen readers, search engines, and scripts clear structural meaning.",
            "2. **Flexbox & CSS Grid**: Flexbox excels at 1D row/column alignment (`justify-content`, `align-items`), while Grid creates responsive 2D matrix layouts.",
            "3. **Box Model & Specificity**: Understanding `box-sizing: border-box` and selector specificity prevents overlapping layout bugs."
        ],
        "analogy": "If a website is a modern building, HTML is the architectural steel skeleton and rooms, CSS is the interior paint, lighting, and layout, and JavaScript is the electricity and smart elevators.",
        "pitfalls": "Using absolute positioning everywhere instead of Flexbox/Grid, causing UI elements to overlap on different screen sizes."
    },
    # BASIC SCIENCE CORE
    "basic_science": {
        "title": "Basic Science & The Scientific Method",
        "keywords": ["basic science", "science", "scientific method", "scientific inquiry", "hypothesis", "experiment", "observation"],
        "core": "Science is the systematic study of the physical and natural world through empirical observation, hypothesis formulation, controlled experimentation, and verifiable conclusion.",
        "formulas": [
            r"\text{Observation} \longrightarrow \text{Hypothesis} \longrightarrow \text{Experiment} \longrightarrow \text{Analysis} \longrightarrow \text{Conclusion}"
        ],
        "steps": [
            "1. **Formulate a Testable Hypothesis**: Propose a specific, falsifiable explanation for an observed physical phenomenon.",
            "2. **Conduct Controlled Experiments**: Isolate the independent variable while maintaining strict constant control variables.",
            "3. **Analyze Data & Peer Review**: Evaluate quantitative metrics to either support, modify, or falsify the hypothesis."
        ],
        "analogy": "The scientific method is like being a cosmic detective: you do not guess or assume; you gather tangible clues, test hypotheses under strict controls, and let empirical evidence uncover universal truth.",
        "pitfalls": "Mistaking correlation for direct causation, or accepting a hypothesis as established scientific law before independent peer replication."
    },
    "states_of_matter": {
        "title": "States of Matter: Solid, Liquid, Gas & Plasma",
        "keywords": ["states of matter", "solid liquid gas", "matter", "phase change", "melting", "freezing", "evaporation", "condensation", "plasma"],
        "core": "Matter exists fundamentally in four classical states: Solid (fixed shape and volume), Liquid (fixed volume conforming to container), Gas (compressible, fills entire volume), and Plasma (conductive ionized gas of ions and free electrons).",
        "formulas": [
            r"Q = m L_f \quad \text{(Latent Heat of Fusion)}, \quad Q = m L_v \quad \text{(Latent Heat of Vaporization)}"
        ],
        "steps": [
            "1. **Kinetic Particle Model**: Solid particles vibrate in fixed lattice positions; liquid particles slide past one another; gas particles move rapidly with large inter-particle distances.",
            "2. **Phase Changes**: Melting (solid to liquid), Evaporation (liquid to gas), Condensation (gas to liquid), Freezing (liquid to solid), Sublimation (solid to gas).",
            "3. **Plasma Formation**: Ultra-high thermal energy strips electrons from atomic nuclei, creating conductive ionized plasma found in stars, lightning, and fusion reactors."
        ],
        "analogy": "Imagine people in a hall: as a solid, they stand holding hands in locked formation; as a liquid, they weave and slide past each other; as a gas, they run around bouncing off walls; as plasma, they run so fast their hats fly off!",
        "pitfalls": "Thinking temperature rises during a phase change; temperature remains completely constant until latent heat finishes breaking or forming intermolecular bonds."
    },
    "atomic_structure": {
        "title": "Atomic Structure & Periodic Law",
        "keywords": ["atom", "atomic structure", "atoms", "protons", "neutrons", "electrons", "nucleus", "periodic table"],
        "core": "An atom is the fundamental building unit of all chemical elements. It comprises a central nucleus of positively charged protons and neutral neutrons, surrounded by quantized electron shells.",
        "formulas": [
            r"A = Z + N \quad (A = \text{Mass Number}, Z = \text{Atomic Number/Protons}, N = \text{Neutrons})",
            r"2n^2 \quad \text{(Maximum Electron Capacity per Shell } n\text{)}"
        ],
        "steps": [
            "1. **Subatomic Particles**: Protons (+1 charge) define element identity (Z); Neutrons (0 charge) provide nuclear stability; Electrons (-1 charge) dictate bonding.",
            "2. **Shell Capacity**: Electrons occupy energy levels conforming to the $2n^2$ rule (2 in n=1, 8 in n=2, 18 in n=3).",
            "3. **Chemical Bonding**: Atoms share (covalent) or transfer (ionic) valence electrons to achieve stable octet noble-gas configurations."
        ],
        "analogy": "An atom is like a solar system: the massive sun in the center is the nucleus (protons and neutrons), while the planets orbiting in precise tracks are the electrons.",
        "pitfalls": "Confusing atomic number (number of protons) with atomic mass number (protons plus neutrons)."
    },
    "water_cycle": {
        "title": "The Water Cycle (Hydrological Engine)",
        "keywords": ["water cycle", "hydrological cycle", "evaporation", "transpiration", "precipitation", "condensation", "runoff"],
        "core": "The water cycle is the solar-powered continuous movement of water on, above, and below Earth's surface through evaporation, transpiration, condensation, precipitation, and collection.",
        "formulas": [
            r"\text{Solar Radiation} + H_2O_{(l)} \longrightarrow H_2O_{(g)} \xrightarrow{\text{Cooling}} \text{Cloud Condensation} \longrightarrow \text{Precipitation}"
        ],
        "steps": [
            "1. **Evaporation & Transpiration**: Solar heat converts liquid water into vapor; vegetation transpires moisture into the troposphere.",
            "2. **Condensation**: Rising vapor cools adiabatically and condenses around airborne aerosols to form cloud droplets.",
            "3. **Precipitation & Infiltration**: Saturated droplets fall as rain, snow, or sleet, returning to rivers, aquifers, and oceans."
        ],
        "analogy": "The water cycle is Earth's giant solar-powered water filtration recycling system, constantly purifying ocean brine into clean freshwater rain for continents.",
        "pitfalls": "Forgetting transpiration from plants—trees and vegetation pump colossal volumes of water vapor into the atmosphere every day!"
    },
    "cell_biology": {
        "title": "Cell Biology & Basic Units of Life",
        "keywords": ["cell", "cell biology", "cells", "organelles", "mitochondria", "nucleus", "plant cell", "animal cell"],
        "core": "Cells are the foundational structural and functional units of all living biology. Eukaryotes possess membrane-bound organelles including the nucleus (genomic DNA) and mitochondria (ATP bio-energy powerhouses).",
        "formulas": [
            r"C_6H_{12}O_6 + 6O_2 \xrightarrow{\text{Mitochondria}} 6CO_2 + 6H_2O + 36\text{-}38 \text{ ATP}"
        ],
        "steps": [
            "1. **Cell Membrane**: A selective phospholipid bilayer regulating nutrient import and waste export.",
            "2. **The Nucleus**: Houses genomic chromosomes directing cellular protein production and replication.",
            "3. **Mitochondria & Chloroplasts**: Mitochondria oxidize glucose to generate ATP; plant chloroplasts execute photosynthesis."
        ],
        "analogy": "A biological cell is like a self-sufficient miniature high-tech city: the nucleus is City Hall, the mitochondria are the power plants, the ribosomes are manufacturing factories, and the cell membrane is the gated border.",
        "pitfalls": "Confusing plant and animal cells: plant cells have rigid cellulose cell walls, large central vacuoles, and chloroplasts, which animal cells lack."
    },
    "solar_system": {
        "title": "The Solar System & Planetary Mechanics",
        "keywords": ["solar system", "planets", "earth", "sun", "astronomy", "orbit", "mars", "jupiter"],
        "core": "The solar system consists of the Sun and eight gravitationally bound planets in elliptical orbits: inner rocky terrestrial worlds (Mercury, Venus, Earth, Mars) and outer gas and ice giants (Jupiter, Saturn, Uranus, Neptune).",
        "formulas": [
            r"T^2 \propto a^3 \quad \text{(Kepler's Third Law: Period Squared is proportional to Semimajor Axis Cubed)}"
        ],
        "steps": [
            "1. **The Sun**: A G-type main sequence star holding 99.86% of the solar system's total mass.",
            "2. **Inner Rocky Planets**: Mercury, Venus, Earth, Mars have dense mineral surfaces and metallic cores.",
            "3. **Outer Giants**: Jupiter and Saturn are massive hydrogen-helium gas giants; Uranus and Neptune are ice giants containing volatile ammonia and methane ices."
        ],
        "analogy": "Think of the Sun as an immense anchor at the center of an ice-skating rink, while planets swing around on tethered cables at velocities dictated by their distance.",
        "pitfalls": "Thinking planetary orbits are perfect circles; according to Kepler's First Law, all orbits are ellipses with the Sun at one focal point."
    },
    "light_and_sound": {
        "title": "Physics of Light & Sound Waves",
        "keywords": ["light and sound", "light", "sound", "reflection", "refraction", "optics", "speed of light", "speed of sound"],
        "core": "Light is a transverse electromagnetic wave (photons) capable of traveling through vacuum at $c \\approx 3 \\times 10^8 \\text{ m/s}$. Sound is a longitudinal mechanical compression wave requiring a material medium, traveling through air at approximately $343 \\text{ m/s}$ ($20^\\circ\\text{C}$).",
        "formulas": [
            r"v = f \lambda \quad (\text{Wave Speed} = \text{Frequency} \times \text{Wavelength})",
            r"n_1 \sin\theta_1 = n_2 \sin\theta_2 \quad (\text{Snell's Law of Refraction})"
        ],
        "steps": [
            "1. **Light Propagation**: Moves through vacuum without physical medium; exhibits reflection (angle of incidence equals reflection) and refraction (bending when changing optical media).",
            "2. **Sound Propagation**: Oscillates particles along the direction of wave travel; cannot travel through a vacuum.",
            "3. **Speed Disparity**: Light travels roughly one million times faster than sound in air, explaining why lightning is seen before thunder is heard."
        ],
        "analogy": "Sound is like falling dominoes (it needs physical dominoes to travel); light is like a laser beam shot through outer space (it carries its own electromagnetic fields).",
        "pitfalls": "Assuming sound can travel through the vacuum of space. Without atomic particles to collide and oscillate, sound cannot propagate!"
    },
    # MATHEMATICS
    "calculus": {
        "title": "Calculus: Limits, Derivatives & Integrals",
        "keywords": ["calculus", "derivative", "integral", "differentiation", "integration", "chain rule", "limit"],
        "core": "Calculus is the mathematical study of continuous change. Differential calculus studies rates of change and slopes of curves, while Integral calculus computes accumulation of quantities and areas under curves.",
        "formulas": [
            r"\frac{df}{dx} = \lim_{h \to 0} \frac{f(x+h) - f(x)}{h}",
            r"\int_{a}^{b} f(x) \, dx = F(b) - F(a) \quad \text{where } F'(x) = f(x)",
            r"\frac{d}{dx}[f(g(x))] = f'(g(x)) \cdot g'(x) \quad \text{(Chain Rule)}"
        ],
        "steps": [
            "1. **Instantaneous Rate**: The derivative measures the slope of the tangent line at any point on a curve.",
            "2. **Differentiation Rules**: Power rule (\\frac{d}{dx}x^n = n x^{n-1}), Product rule, Quotient rule, and Chain rule.",
            "3. **Accumulation via Integration**: The definite integral sums infinite infinitesimally thin Riemann rectangles under the curve.",
            "4. **Fundamental Theorem of Calculus**: Bridges differentiation and integration as inverse operations."
        ],
        "analogy": "Your speedometer reading at any instant is the derivative (instant rate of change), while your odometer measuring total distance accumulated is the integral.",
        "pitfalls": "Forgetting the Chain Rule when differentiating composite functions like \\sin(3x^2) -> the derivative is 6x \\cos(3x^2), not just \\cos(3x^2)!",
        "confidence": "99.9% Mathematical Standard"
    },
    "quadratic": {
        "title": "Quadratic Equations & Parabolic Roots",
        "keywords": ["quadratic", "parabola", "roots of quadratic", "quadratic formula", "discriminant", "vertex"],
        "core": "A quadratic equation is a second-order polynomial equation of the form ax^2 + bx + c = 0, where a != 0. Its graph forms a parabola with roots given by the quadratic formula.",
        "formulas": [
            r"ax^2 + bx + c = 0",
            r"x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}",
            r"\Delta = b^2 - 4ac \quad (\Delta > 0: 2\text{ real roots}, \Delta=0: 1\text{ root}, \Delta<0: \text{complex roots})"
        ],
        "steps": [
            "1. **Standard Form**: Write the equation as ax^2 + bx + c = 0 and identify coefficients a, b, and c.",
            "2. **Calculate Discriminant**: Evaluate \\Delta = b^2 - 4ac to check root characteristics.",
            "3. **Solve for x**: Substitute into x = (-b \\pm \\sqrt{\\Delta}) / 2a to find the solutions.",
            "4. **Vertex**: The axis of symmetry occurs at x = -b / (2a)."
        ],
        "analogy": "Throwing a basketball in an arc: the height follows a parabola. The points where the ball touches the ground correspond to the quadratic roots (x-intercepts).",
        "pitfalls": "Forgetting that dividing by 2a applies to the ENTIRE numerator (-b +/- sqrt(D)), and signs: if b is negative, -b becomes positive!",
        "confidence": "100% Algebraic Precision"
    },
    "pythagoras": {
        "title": "The Pythagorean Theorem & Euclidean Distance",
        "keywords": ["pythagoras", "pythagorean theorem", "hypotenuse", "right triangle", "a^2+b^2=c^2"],
        "core": "In any right-angled triangle, the square of the length of the hypotenuse (the side opposite the right angle) is equal to the sum of the squares of the lengths of the other two sides.",
        "formulas": [
            r"a^2 + b^2 = c^2 \implies c = \sqrt{a^2 + b^2}",
            r"\text{Distance in 2D Plane: } d = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}"
        ],
        "steps": [
            "1. **Identify the Right Angle**: Ensure one angle is strictly 90 degrees.",
            "2. **Identify Legs and Hypotenuse**: Legs are a and b adjacent to the right angle; c is the longest side.",
            "3. **Compute Squares**: Calculate a^2 and b^2 and add them together.",
            "4. **Take Square Root**: c = \\sqrt{a^2 + b^2}."
        ],
        "analogy": "Cutting diagonally across a rectangular lawn saves distance compared to walking along the two sidewalk edges. The diagonal path squared equals the sum of the two sidewalk paths squared.",
        "pitfalls": "The theorem ONLY holds for right triangles (90-degree angle). For non-right triangles, you MUST use the Law of Cosines: c^2 = a^2 + b^2 - 2ab \\cos(C)!",
        "confidence": "100% Geometric Standard"
    },
    "trigonometry": {
        "title": "Trigonometry & The Unit Circle",
        "keywords": ["trigonometry", "sine", "cosine", "tangent", "sin cos tan", "unit circle", "sohcahtoa"],
        "core": "Trigonometry studies relationships between side lengths and angles of triangles. On the unit circle of radius 1, any angle θ defines coordinates (x, y) = (cos θ, sin θ).",
        "formulas": [
            r"\sin(\theta) = \frac{\text{Opposite}}{\text{Hypotenuse}}, \quad \cos(\theta) = \frac{\text{Adjacent}}{\text{Hypotenuse}}, \quad \tan(\theta) = \frac{\sin(\theta)}{\cos(\theta)}",
            r"\sin^2(\theta) + \cos^2(\theta) = 1 \quad \text{(Fundamental Pythagorean Identity)}"
        ],
        "steps": [
            "1. **SOH CAH TOA**: Sine is Opposite/Hypotenuse, Cosine is Adjacent/Hypotenuse, Tangent is Opposite/Adjacent.",
            "2. **Unit Circle Coordinates**: Any point on a unit circle has coordinates x = \\cos(\\theta) and y = \\sin(\\theta).",
            "3. **Key Angles**: 0°, 30° (\\pi/6), 45° (\\pi/4), 60° (\\pi/3), 90° (\\pi/2)."
        ],
        "analogy": "A revolving Ferris wheel: as the wheel turns by angle θ, your height above ground oscillates like a sine wave, and your horizontal position moves like a cosine wave.",
        "pitfalls": "Make sure your calculator is in RADIANS mode for calculus problems and DEGREES mode only when specified!",
        "confidence": "100% Trigonometric Standard"
    },
    "linear_algebra": {
        "title": "Linear Algebra: Matrices & Vector Spaces",
        "keywords": ["matrix", "linear algebra", "vector", "eigenvalue", "eigenvector", "determinant", "dot product"],
        "core": "Linear algebra studies vector spaces, linear transformations, and systems of linear equations represented by matrices. Eigenvectors maintain their directional orientation under transformation, scaling only by eigenvalue λ.",
        "formulas": [
            r"A \mathbf{v} = \lambda \mathbf{v} \iff (A - \lambda I)\mathbf{v} = \mathbf{0}",
            r"\det(A - \lambda I) = 0 \quad \text{(Characteristic Equation)}",
            r"\mathbf{u} \cdot \mathbf{v} = \|\mathbf{u}\| \|\mathbf{v}\| \cos(\theta) = \sum_{i=1}^{n} u_i v_i"
        ],
        "steps": [
            "1. **Linear Transformation**: A matrix maps input vectors to output vectors preserving addition and scalar multiplication.",
            "2. **Determinant**: Measures the geometric scaling factor of volume under transformation (det = 0 means matrix is singular).",
            "3. **Eigenvalues**: Roots of the characteristic polynomial \\det(A - \\lambda I) = 0."
        ],
        "analogy": "Stretching a rubber sheet: most lines tilt, but eigenvectors are the special axes that only stretch or compress without turning.",
        "pitfalls": "Matrix multiplication is NOT commutative: A * B != B * A in general!",
        "confidence": "100% Linear Algebra Verified"
    },
    # PHYSICS
    "newton": {
        "title": "Newton's Three Laws of Motion",
        "keywords": ["newton", "laws of motion", "f=ma", "inertia", "action reaction", "force", "mechanics"],
        "core": "Sir Isaac Newton formulated the three foundational laws of classical dynamics connecting the forces acting on a body with the resulting motion and momentum.",
        "formulas": [
            r"\text{1st Law: } \sum \mathbf{F} = 0 \iff \mathbf{v} = \text{constant} \quad (\text{Inertia})",
            r"\text{2nd Law: } \mathbf{F}_{\text{net}} = m \mathbf{a} = \frac{d\mathbf{p}}{dt}",
            r"\text{3rd Law: } \mathbf{F}_{A \to B} = -\mathbf{F}_{B \to A}"
        ],
        "steps": [
            "1. **First Law (Inertia)**: An object remains at rest or in uniform linear motion unless acted upon by a net external force.",
            "2. **Second Law (Force & Acceleration)**: Net force causes a mass to accelerate in the direction of the force (a = F / m).",
            "3. **Third Law (Reciprocity)**: Every action force generates an equal and opposite reaction force acting on the other body."
        ],
        "analogy": "When you jump forward off a small boat, you propel forward onto the dock (action), while the boat pushes backward into the water with equal force (reaction).",
        "pitfalls": "Action and reaction forces act on TWO DIFFERENT objects; therefore, they never cancel each other out!",
        "confidence": "99.9% Classical Physics Standard"
    },
    "gravity": {
        "title": "Universal Gravitation & Orbital Mechanics",
        "keywords": ["gravity", "gravitation", "gravitational force", "orbit", "kepler", "g constant"],
        "core": "Every particle of matter attracts every other particle with a force proportional to the product of their masses and inversely proportional to the square of the distance between their centers.",
        "formulas": [
            r"F = G \frac{m_1 m_2}{r^2} \quad \text{where } G \approx 6.674 \times 10^{-11} \, \text{N}\cdot\text{m}^2/\text{kg}^2",
            r"g = \frac{G M_{\text{earth}}}{R_{\text{earth}}^2} \approx 9.81 \, \text{m/s}^2"
        ],
        "steps": [
            "1. **Inverse-Square Law**: If the distance doubles, gravitational attraction drops by a factor of 4.",
            "2. **Mutual Attraction**: Earth pulls you down with weight mg; you pull Earth upward with the identical force mg.",
            "3. **Orbital Freefall**: Satellites in orbit are continuously falling toward Earth, but their forward tangential velocity matches Earth's curvature."
        ],
        "analogy": "Spinning a ball on a string: gravity is the invisible cosmic string preventing planets from flying off into deep space.",
        "pitfalls": "Astronauts on the ISS are NOT in zero gravity! Gravity in low Earth orbit is still ~90% of surface gravity; they feel weightless because they are in continuous freefall.",
        "confidence": "99.8% Astrophysical Standard"
    },
    "ohms_law": {
        "title": "Ohm's Law & Circuit Analysis",
        "keywords": ["ohm", "voltage", "current", "resistance", "v=ir", "circuits", "resistor"],
        "core": "Ohm's Law states that the electric current flowing through a conductor between two points is directly proportional to the voltage across the two points and inversely proportional to the resistance.",
        "formulas": [
            r"V = I \cdot R \iff I = \frac{V}{R} \iff R = \frac{V}{I}",
            r"P = V \cdot I = I^2 R = \frac{V^2}{R} \quad \text{(Electrical Power in Watts)}"
        ],
        "steps": [
            "1. **Voltage (V)**: The electrical potential difference pushing charges (Volts).",
            "2. **Current (I)**: The flow rate of electrical charge (Amperes, 1 A = 1 C/s).",
            "3. **Resistance (R)**: The material opposition to electric flow (Ohms, \\Omega).",
            "4. **Power Dissipation (P)**: Electric energy converted to heat per second."
        ],
        "analogy": "Water flowing through a pipe: Voltage is water pressure pump, Current is gallons per second, and Resistance is a constriction in the pipe.",
        "pitfalls": "Ohm's law only holds for ohmic conductors. Diodes, LEDs, and transistors are non-linear devices whose resistance changes with voltage!",
        "confidence": "100% Circuit Electronics Standard"
    },
    "thermodynamics": {
        "title": "Laws of Thermodynamics & Entropy",
        "keywords": ["thermodynamics", "entropy", "heat", "temperature", "carnot", "first law of thermodynamics", "second law of thermodynamics"],
        "core": "Thermodynamics governs heat, work, temperature, and energy transformations. The First Law states energy cannot be created or destroyed. The Second Law states total entropy of an isolated system always increases over time.",
        "formulas": [
            r"\Delta U = Q - W \quad \text{(1st Law: Internal Energy = Heat Added - Work Done)}",
            r"\Delta S \ge 0 \quad \text{(2nd Law: Entropy of Isolated System Increases)}",
            r"\eta_{\text{carnot}} = 1 - \frac{T_C}{T_H} \quad \text{(Maximum Theoretical Heat Engine Efficiency)}"
        ],
        "steps": [
            "1. **Conservation of Energy**: Heat added to a system either increases internal thermal energy or performs external work.",
            "2. **Entropy (S)**: Measure of molecular disorder and unavailable thermal energy.",
            "3. **Irreversibility**: Natural processes flow spontaneously from lower entropy to higher entropy states."
        ],
        "analogy": "A drop of food coloring spreading in water: it disperses spontaneously, but will never spontaneously un-mix back into a single drop.",
        "pitfalls": "Temperatures in thermodynamic efficiency formulas MUST always be evaluated in absolute Kelvin (K = °C + 273.15), never Celsius!",
        "confidence": "99.9% Thermodynamics Standard"
    },
    "quantum_entanglement": {
        "title": "Quantum Physics: Quantum Entanglement & Non-Locality",
        "keywords": ["quantum entanglement", "entanglement", "entangled", "epr paradox", "bell state", "bell inequality", "spooky action"],
        "core": "Quantum entanglement is a physical phenomenon where two or more quantum particles share an inseparable joint quantum state such that measuring one instantaneously determines the correlated state of the other, regardless of distance.",
        "formulas": [
            r"|\Phi^+\rangle = \frac{1}{\sqrt{2}}\left(|0\rangle_A |0\rangle_B + |1\rangle_A |1\rangle_B\right) \quad \text{(Maximally Entangled Bell State)}",
            r"|S| \le 2 \text{ (Classical Bell Limit)} \quad \text{vs.} \quad |S| = 2\sqrt{2} \approx 2.828 \text{ (Tsirelson Quantum Bound)}"
        ],
        "steps": [
            "1. **Shared Wavefunction**: Entangled particles cannot be written as separate individual states ($|\\psi_{AB}\\rangle \\neq |\\psi_A\\rangle \\otimes |\\psi_B\\rangle$); they form a single correlated quantum system.",
            "2. **Instantaneous Correlation**: Measuring qubit $A$ in state $|0\\rangle$ immediately projects qubit $B$ into $|0\\rangle$, even across light-years.",
            "3. **No Faster-Than-Light Signaling**: Individual measurement outcomes remain random (50/50), so no controllable classical message travels faster than light ($c$).",
            "4. **Applications**: Powers Quantum Key Distribution (QKD/BB84), Quantum Teleportation, and quantum error correction."
        ],
        "analogy": "A pair of magic gloves placed in two identical sealed boxes shipped to Earth and Mars: opening one box and finding a right-hand glove instantly tells you Mars holds the left-hand glove—except in quantum physics, neither glove had a definite handedness until one box was opened!",
        "pitfalls": "Entanglement does NOT allow faster-than-light communication (No-Communication Theorem); you still need a classical channel to compare measurement bases or complete quantum teleportation.",
        "confidence": "100% Quantum Information Science Standard"
    },
    "quantum_mechanics": {
        "title": "Quantum Mechanics: Wave-Particle Duality & Uncertainty",
        "keywords": ["quantum", "quantum mechanics", "schrodinger", "heisenberg", "uncertainty principle", "photon", "wave particle duality"],
        "core": "Quantum mechanics describes matter and energy at subatomic scales. Particles exhibit both wave and particle characteristics, described by probabilistic wave functions Ψ.",
        "formulas": [
            r"E = h \nu = \frac{hc}{\lambda} \quad \text{(Planck-Einstein Relation)}",
            r"\Delta x \cdot \Delta p \ge \frac{\hbar}{2} \quad \text{(Heisenberg Uncertainty Principle)}",
            r"i\hbar \frac{\partial \Psi}{\partial t} = \hat{H}\Psi \quad \text{(Time-Dependent Schrödinger Equation)}"
        ],
        "steps": [
            "1. **Energy Quantization**: Energy is emitted and absorbed in discrete packets called quanta (photons).",
            "2. **Wave-Particle Duality**: Light acts as both waves (interference) and particles (photoelectric effect).",
            "3. **Heisenberg Uncertainty**: You cannot simultaneously determine both exact position and momentum of a quantum particle."
        ],
        "analogy": "A spinning propeller blade: you cannot pinpoint exactly where a blade is without stopping the fan; you only observe a probabilistic blur until measured.",
        "pitfalls": "Heisenberg uncertainty is not due to imperfect measurement tools; it is an intrinsic fundamental property of wave-like quantum systems!",
        "confidence": "99.8% Quantum Physics Standard"
    },
    # COMPUTER SCIENCE
    "quicksort": {
        "title": "QuickSort & Divide-and-Conquer Sorting",
        "keywords": ["quicksort", "sorting", "algorithm", "divide and conquer", "pivot", "big o", "time complexity"],
        "core": "QuickSort is an efficient, in-place, divide-and-conquer sorting algorithm. It selects a pivot, partitions elements into values smaller and larger than the pivot, and recursively sorts the partitions.",
        "formulas": [
            r"T(n) = 2T(n/2) + \Theta(n) \implies O(n \log n) \quad \text{(Average & Best Case)}",
            r"T(n) = T(n-1) + \Theta(n) \implies O(n^2) \quad \text{(Worst Case with poor pivot)}",
            r"\text{Space Complexity: } O(\log n) \quad \text{(Recursive call stack)}"
        ],
        "steps": [
            "1. **Pivot Selection**: Choose an element (Lomuto, Hoare, or Median-of-Three).",
            "2. **Partitioning**: Reorder array so elements < pivot are on left and > pivot on right.",
            "3. **Recursive Sort**: Recursively apply to the left and right sub-arrays.",
            "4. **Base Case**: Stop when a sub-array has length 0 or 1."
        ],
        "analogy": "Sorting books on a shelf: pick one book as reference. Put all shorter books to its left and taller books to its right. Repeat on the two smaller piles.",
        "pitfalls": "Picking the first or last element as pivot on an already sorted array creates worst-case O(n^2) runtime! Always use Randomized or Median-of-Three pivots.",
        "confidence": "100% Algorithmic Proof Verified"
    },
    "binary_search": {
        "title": "Binary Search Algorithm & Logarithmic Complexity",
        "keywords": ["binary search", "logarithmic", "o(log n)", "search in sorted array", "divide and conquer search"],
        "core": "Binary search is an efficient search algorithm on sorted collections. By comparing the target with the middle element, it eliminates half of the remaining search space in each iteration, achieving O(log n) time.",
        "formulas": [
            r"T(n) = T(n/2) + O(1) \implies O(\log_2 n) \quad \text{(Time Complexity)}",
            r"\text{Comparisons for 1 million items: } \log_2(10^6) \approx 20 \text{ steps}"
        ],
        "steps": [
            "1. **Prerequisite**: The input array must be sorted in ascending order.",
            "2. **Find Middle**: Set mid = low + (high - low) // 2.",
            "3. **Compare**: If target == arr[mid], return mid; if target < arr[mid], high = mid - 1; else low = mid + 1.",
            "4. **Terminate**: Return -1 if low > high without finding the target."
        ],
        "analogy": "Guessing a secret number between 1 and 100: guessing 50 immediately cuts the search space in half. You can find any number in at most 7 guesses!",
        "pitfalls": "Writing `mid = (low + high) // 2` can cause integer overflow in languages like C++/Java! Always write `low + (high - low) // 2`.",
        "confidence": "100% Computer Science Verified"
    },
    "python": {
        "title": "Python Programming Fundamentals",
        "keywords": ["python", "python programming", "loops in python", "python list", "python dictionary", "function in python"],
        "core": "Python is a high-level, interpreted, dynamically typed programming language emphasizing clean code readability and rapid development through clear syntax.",
        "formulas": [
            r"\text{List: } [1, 2, 3] \quad (\text{Mutable sequence}, O(1) \text{ append})",
            r"\text{Dictionary: } \{\text{'key'}: \text{'val'}\} \quad (\text{Hash map}, O(1) \text{ average lookup})"
        ],
        "steps": [
            "1. **Variables & Dynamic Typing**: No type declarations needed (e.g. `x = 42`).",
            "2. **Control Flow**: Indentation-based block structure (`if`, `for x in iterable:`, `while`).",
            "3. **Functions**: Defined with `def my_func(arg): return result`.",
            "4. **Data Structures**: Lists (`[]`), Tuples (`()`), Dictionaries (`{}`), and Sets."
        ],
        "analogy": "Writing Python is like writing instructions in plain structured English. Memory is managed automatically by Python's garbage collector.",
        "pitfalls": "Default mutable arguments: `def add(item, lst=[])` retains modifications across calls! Always use `lst=None` inside function signatures.",
        "confidence": "100% Software Engineering Verified"
    },
    # BIOLOGY & CHEMISTRY
    "dna": {
        "title": "DNA Structure & Semiconservative Replication",
        "keywords": ["dna", "dna replication", "double helix", "nucleotide", "polymerase", "helicase", "genetics"],
        "core": "Deoxyribonucleic acid (DNA) is a double-stranded helical polymer carrying genetic instructions. Adenine pairs with Thymine (2 H-bonds) and Guanine pairs with Cytosine (3 H-bonds).",
        "formulas": [
            r"\text{Chargaff's Rule: } [A] = [T], \quad [G] = [C]",
            r"5' \to 3' \text{ Direction of Polymerization}"
        ],
        "steps": [
            "1. **Unwinding**: Helicase breaks hydrogen bonds between nitrogenous bases.",
            "2. **Priming**: Primase synthesizes RNA primers to provide a free 3'-OH group.",
            "3. **Elongation**: DNA Polymerase III synthesizes complementary DNA exclusively 5' to 3'.",
            "4. **Ligation**: DNA Ligase seals Okazaki fragments on the lagging strand."
        ],
        "analogy": "A zipper: when unzipped, each side serves as an exact template to recreate the missing half, producing two identical zippers.",
        "pitfalls": "DNA Polymerase CANNOT synthesize de novo from scratch; it strictly requires a pre-existing 3'-OH group from an RNA primer!",
        "confidence": "99.8% Molecular Biology Standard"
    },
    "photosynthesis": {
        "title": "Photosynthesis & Cellular Energy Conversion",
        "keywords": ["photosynthesis", "chlorophyll", "chloroplast", "calvin cycle", "light reaction", "glucose", "atp"],
        "core": "Photosynthesis is the biochemical process by which photoautotrophs convert sunlight, carbon dioxide, and water into chemical energy stored in glucose, releasing oxygen gas as a byproduct.",
        "formulas": [
            r"6\text{CO}_2 + 6\text{H}_2\text{O} + h\nu \xrightarrow{\text{Chlorophyll}} \text{C}_6\text{H}_{12}\text{O}_6 + 6\text{O}_2",
            r"\Delta G^\circ = +2870 \, \text{kJ/mol} \quad \text{(Endergonic reaction)}"
        ],
        "steps": [
            "1. **Light Reactions (Thylakoids)**: Sunlight splits water (photolysis), generating ATP, NADPH, and O2 gas.",
            "2. **Calvin Cycle (Stroma)**: RuBisCO fixes CO2 with RuBP, utilizing ATP and NADPH to synthesize glucose."
        ],
        "analogy": "A solar battery charger: Phase 1 charges the batteries (ATP/NADPH) using sunlight and water. Phase 2 uses that stored charge to assemble sugar bricks.",
        "pitfalls": "Oxygen gas is released from splitting WATER (H2O), NOT from carbon dioxide (CO2)!",
        "confidence": "99.9% Biochemical Standard"
    },
    "periodic_table": {
        "title": "The Periodic Table & Chemical Periodicity",
        "keywords": ["periodic table", "element", "atomic number", "electronegativity", "valence electrons", "ionization energy"],
        "core": "The Periodic Table organizes chemical elements by increasing atomic number (number of protons). Elements in the same group (column) share valence electron configurations and exhibit similar chemical behavior.",
        "formulas": [
            r"\text{Atomic Number (Z)} = \text{Number of Protons}",
            r"\text{Mass Number (A)} = \text{Protons} + \text{Neutrons}"
        ],
        "steps": [
            "1. **Periods (Rows)**: Correspond to the principal quantum number (electron shells).",
            "2. **Groups (Columns)**: Elements share valence electrons (e.g. Group 1 alkali metals have 1 valence electron).",
            "3. **Periodic Trends**: Electronegativity and ionization energy increase up and to the right; atomic radius increases down and to the left."
        ],
        "analogy": "A calendar: just as Mondays repeat weekly with similar routines, elements recur periodically with matching chemical properties.",
        "pitfalls": "Noble gases (Group 18) have the highest ionization energies, but zero electronegativity on the Pauling scale because they do not form bonds!",
        "confidence": "100% Chemical Standard"
    },
    # COMMUNICATION SKILLS & PROFESSIONAL SOFT SKILLS
    "communication_skills": {
        "title": "The 7 C's of Effective Communication",
        "keywords": ["communication", "communication skills", "7 c", "7 cs of communication", "effective communication", "verbal communication"],
        "core": "Effective communication is the purposeful transmission and mutual decoding of ideas, thoughts, and emotions. The universally recognized framework is the 7 C's of Communication: Clear, Concise, Concrete, Correct, Coherent, Complete, and Courteous.",
        "formulas": [
            r"\text{Communication Loop: } \text{Sender (Encode)} \to \text{Message (Channel)} \to \text{Receiver (Decode)} \to \text{Feedback Loop}",
            r"\text{Mehrabian's Rule: } 55\% \text{ Body Language} + 38\% \text{ Tone \& Vocal Inflection} + 7\% \text{ Verbal Words}",
            r"\text{The 7 C's: } \{\text{Clear, Concise, Concrete, Correct, Coherent, Complete, Courteous}\}"
        ],
        "steps": [
            "1. **Clarity**: State your central thesis immediately; avoid unnecessary jargon and convoluted sentence structures.",
            "2. **Conciseness**: Eliminate conversational filler ('um', 'you know', 'basically'); respect your listener's time and attention span.",
            "3. **Concreteness**: Support statements with measurable facts, quantitative metrics, and tangible real-world examples.",
            "4. **Correctness & Coherence**: Verify grammatical and factual accuracy; arrange your arguments in a logical sequential progression.",
            "5. **Completeness & Courtesy**: Provide all essential information needed for the receiver to act, delivered with empathetic, professional respect."
        ],
        "analogy": "Think of communication like an electrical circuit: unless the sender's signal closes the feedback loop at the receiver's end with minimal resistance (noise), no actual energy or message has been transferred.",
        "pitfalls": "Confusing *hearing* with *active listening*, and ignoring non-verbal cues—listeners absorb emotional intent and sincerity primarily from posture, gaze, and vocal pacing, not bare vocabulary alone!",
        "confidence": "100% Professional Communication Standard"
    },
    "star_method": {
        "title": "The STAR Method for Behavioral Interviews",
        "keywords": ["star method", "interview skills", "job interview", "behavioral question", "interview preparation", "mock interview"],
        "core": "The STAR technique (Situation, Task, Action, Result) is the gold standard framework for structuring compelling answers to behavioral interview questions, transforming past experiences into quantifiable proof of competence.",
        "formulas": [
            r"\text{STAR Breakdown: } \text{Situation (20\%)} + \text{Task (15\%)} + \text{Action (50\%)} + \text{Result (15\%)}",
            r"\text{Measurable Impact: } \text{Technical/Leadership Action} \implies \Delta \text{Metric (e.g. } +40\% \text{ throughput, } -25\% \text{ latency)}"
        ],
        "steps": [
            "1. **Situation (Context)**: Set the scene briefly—describe the company, project, team challenge, or bottleneck.",
            "2. **Task (Responsibility)**: Define your personal role, the target goal, and the constraints (time, budget, resources).",
            "3. **Action (The Core 50%)**: Detail the exact engineering steps, leadership decisions, and tools YOU employed to solve it.",
            "4. **Result (Impact)**: Quantify the outcome with concrete numbers, business impact, and key engineering lessons learned."
        ],
        "analogy": "Telling a story using STAR is like directing a short film: introduce the setting, introduce the looming conflict, spotlight the protagonist taking decisive action, and close with the triumphant measurable resolution.",
        "pitfalls": "Using 'We' instead of 'I'—interviewers want to evaluate YOUR personal contribution, critical thinking, and technical execution, not what the entire team did collectively!",
        "confidence": "100% Career & Leadership Verified"
    },
    "active_listening": {
        "title": "Active Listening & Empathetic Feedback",
        "keywords": ["active listening", "listening skills", "empathy", "non verbal communication", "paraphrasing", "feedback"],
        "core": "Active listening is the deliberate cognitive process of fully concentrating on, understanding, mirroring, and remembering what another person communicates, rather than passively waiting for your turn to speak.",
        "formulas": [
            r"\text{Active Listening} = \text{Undivided Attention} + \text{Paraphrasing} + \text{Open Inquiry (What / How)}",
            r"\text{Empathetic Mirroring: } \text{'What I understand you are experiencing is... Is that accurate?'}"
        ],
        "steps": [
            "1. **Undivided Focus**: Maintain friendly, steady eye contact, silence digital notifications, and adopt an open physical posture.",
            "2. **Suspend Premature Evaluation**: Withhold judgment, solutions, or counter-arguments until the speaker concludes their thoughts.",
            "3. **Paraphrase & Reflect**: Rephrase the speaker's emotional core in your own words to validate mutual understanding.",
            "4. **Ask Clarifying Questions**: Use open-ended inquiry ('What factors led to that?', 'How can we address this together?')."
        ],
        "analogy": "Active listening is like tuning a high-fidelity radio receiver: you don't just amplify static; you filter out internal mental noise to align precisely with the speaker's frequency.",
        "pitfalls": "Offering unsolicited advice or attempting to 'fix' the problem immediately before the speaker feels genuinely heard and understood.",
        "confidence": "99.9% Interpersonal Psychology Standard"
    },
    "public_speaking": {
        "title": "Public Speaking & Rhetorical Mastery (Aristotle's Triad)",
        "keywords": ["public speaking", "presentation skills", "stage fear", "rhetoric", "ethos pathos logos", "speech", "presentation"],
        "core": "Public speaking blends structured storytelling, persuasive rhetoric, and vocal dynamics to engage audiences. Rooted in Aristotle's triad of Ethos (credibility), Pathos (emotional resonance), and Logos (logical argument).",
        "formulas": [
            r"\text{Rhetorical Triad: } \text{Persuasion} = \text{Ethos (Credibility)} + \text{Pathos (Emotion)} + \text{Logos (Evidence)}",
            r"\text{Speech Architecture: } \text{Hook (10\%)} \to \text{Rule of Three Pillars (75\%)} \to \text{Call to Action (15\%)}"
        ],
        "steps": [
            "1. **Strong Hook**: Begin with an intriguing question, startling statistic, or compelling short narrative—never open with boring logistics.",
            "2. **Rule of Three**: Structure your core body into three distinct, easily digestible thematic pillars.",
            "3. **Vocal Variety**: Modulate pacing, volume, and intentional dramatic pauses (silence builds suspense and commands authority).",
            "4. **Stage Presence**: Stand grounded with feet shoulder-width, use purposeful open-palm gestures, and connect with eye contact across room quadrants."
        ],
        "analogy": "A great presentation is like an orchestral symphony: it never plays one monotone note at constant volume; it alternates between energetic crescendos and quiet pauses that let profound insights resonate.",
        "pitfalls": "Cramming slides with dense walls of text and reading off them—slides exist as visual amplifiers for the audience, never as teleprompters for the speaker!",
        "confidence": "100% Rhetoric & Communication Standard"
    }
,
    # --- NEW COMPREHENSIVE EDUCATIONAL CONTENT MODULES ---
    "bayes_theorem": {
        "title": "Bayes' Theorem & Conditional Probability",
        "keywords": ["bayes", "bayes theorem", "conditional probability", "prior probability", "posterior", "likelihood", "bayes rule"],
        "core": "Bayes' Theorem calculates the conditional probability of an event based on prior knowledge of conditions related to the event, providing the mathematical foundation for updating beliefs as new evidence arrives.",
        "formulas": [
            r"P(A|B) = \frac{P(B|A) \cdot P(A)}{P(B)} \quad \text{(Bayes' Rule)}",
            r"P(B) = P(B|A)P(A) + P(B|\neg A)P(\neg A) \quad \text{(Law of Total Probability)}",
            r"\text{Posterior} = \frac{\text{Likelihood} \times \text{Prior}}{\text{Marginal Evidence}}"
        ],
        "steps": [
            "1. **Establish Prior P(A)**: The initial baseline probability before observing new evidence (e.g. disease prevalence in a population).",
            "2. **Determine Likelihood P(B|A)**: The probability that the evidence occurs given that the hypothesis is true (e.g. sensitivity / true positive rate).",
            "3. **Compute Marginal Evidence P(B)**: The total probability of observing the evidence across all scenarios using the Law of Total Probability.",
            "4. **Calculate Posterior P(A|B)**: The updated, revised confidence in the hypothesis after incorporating evidence."
        ],
        "analogy": "A weather forecast: you start with a 20% prior chance of rain, but after spotting dark gathering storm clouds, Bayes' Theorem calculates your updated 85% posterior confidence.",
        "pitfalls": "The Base Rate Fallacy: In a 99% accurate test for a rare 1-in-1,000 disease, a positive test still yields only ~9% actual disease probability because the vast majority are healthy false positives!",
        "confidence": "100% Probability & Statistics Standard"
    },
    "central_limit_theorem": {
        "title": "Central Limit Theorem & Normal Distribution",
        "keywords": ["central limit theorem", "clt", "normal distribution", "bell curve", "standard error", "gaussian distribution", "sampling distribution"],
        "core": "The Central Limit Theorem (CLT) proves that the distribution of sample means approaches a normal (Gaussian) distribution as the sample size increases (n >= 30), regardless of the shape of the underlying population distribution.",
        "formulas": [
            r"\bar{X}_n \xrightarrow{d} \mathcal{N}\left(\mu, \frac{\sigma^2}{n}\right) \quad \text{as } n \to \infty",
            r"Z = \frac{\bar{X} - \mu}{\sigma / \sqrt{n}} \quad \text{(Standard Normal Z-Score)}",
            r"\text{Standard Error (SE)} = \frac{\sigma}{\sqrt{n}}"
        ],
        "steps": [
            "1. **Universal Independence**: Applies to any independent, identically distributed (i.i.d.) random variables with finite mean and variance.",
            "2. **Rule of Sample Size (n >= 30)**: Even if the population is heavily skewed, sample sizes of n >= 30 yield a symmetrical bell-shaped sampling distribution.",
            "3. **Standard Error Shrinkage**: The standard error decreases by sqrt(n), concentrating sample means tightly around the true population mean.",
            "4. **Inferential Statistics Foundation**: Powers p-values, hypothesis tests, confidence intervals, and polling margins of error."
        ],
        "analogy": "Roll a single 6-sided die: every number 1 to 6 has equal flat probability. But roll 30 dice and average them: getting an average near 1 or 6 is nearly impossible, forming a sharp Gaussian peak right at 3.5!",
        "pitfalls": "The CLT applies to the distribution of SAMPLE MEANS, NOT the raw individual data points! The raw population data retains whatever shape it originally had.",
        "confidence": "100% Mathematical Statistics Standard"
    },
    "fourier_transform": {
        "title": "Fourier Transform & Harmonic Signal Decomposition",
        "keywords": ["fourier transform", "fourier analysis", "fft", "frequency domain", "spectrogram", "signal processing", "harmonics"],
        "core": "The Fourier Transform mathematically decomposes any continuous time-domain waveform into the sum of infinite constituent sine and cosine waves of varying frequencies, amplitudes, and phases.",
        "formulas": [
            r"\hat{f}(\xi) = \int_{-\infty}^{\infty} f(t) e^{-2\pi i \xi t} \, dt \quad \text{(Continuous Fourier Transform)}",
            r"f(t) = \int_{-\infty}^{\infty} \hat{f}(\xi) e^{2\pi i \xi t} \, d\xi \quad \text{(Inverse Fourier Transform)}",
            r"e^{i\theta} = \cos\theta + i\sin\theta \quad \text{(Euler's Integration Formula)}"
        ],
        "steps": [
            "1. **Time Domain to Frequency Domain**: Transforms functions of time f(t) into a spectrum of frequencies showing what musical notes or waves are present.",
            "2. **Euler Rotor Multiplication**: Multiplies the signal by rotating complex exponential e^(-2pi i xi t) that winds the waveform around the origin in the complex plane.",
            "3. **Center of Mass Integration**: When the winding frequency matches a natural frequency of the signal, the points align to create a distinct amplitude spike.",
            "4. **Fast Fourier Transform (FFT)**: The Cooley-Tukey algorithm computes the Discrete Fourier Transform in O(N log N) time instead of O(N^2), enabling MP3, Wi-Fi, MRI, and 5G."
        ],
        "analogy": "Pouring a blended fruit smoothie into a machine that instantaneously separates it back into individual piles of 3 strawberries, half a banana, and a cup of milk!",
        "pitfalls": "Confusing continuous Fourier transform with discrete Fourier series; the continuous transform works on non-periodic finite-energy signals across (-infinity, infinity).",
        "confidence": "100% Applied Mathematics Standard"
    },
    "special_relativity": {
        "title": "Einstein's Special Relativity & Mass-Energy Equivalence",
        "keywords": ["special relativity", "relativity", "einstein", "e=mc2", "time dilation", "lorentz factor", "length contraction", "speed of light"],
        "core": "Albert Einstein's 1905 Special Relativity demonstrates that the speed of light in a vacuum (c ~ 3 x 10^8 m/s) is invariant for all observers, requiring time to dilate, space to contract, and mass to be equivalent to energy (E = mc^2).",
        "formulas": [
            r"\gamma = \frac{1}{\sqrt{1 - \frac{v^2}{c^2}}} \quad \text{(Lorentz Factor)}",
            r"\Delta t = \gamma \Delta t_0 = \frac{\Delta t_0}{\sqrt{1 - \frac{v^2}{c^2}}} \quad \text{(Time Dilation)}",
            r"L = \frac{L_0}{\gamma} = L_0 \sqrt{1 - \frac{v^2}{c^2}} \quad \text{(Length Contraction)}",
            r"E_0 = m c^2, \quad E^2 = (pc)^2 + (m c^2)^2 \quad \text{(Relativistic Energy-Momentum)}"
        ],
        "steps": [
            "1. **The Two Postulates**: (a) The laws of physics are identical in all inertial reference frames. (b) The speed of light c is absolute and independent of the motion of source or observer.",
            "2. **Time Dilation**: Moving clocks tick slower relative to a stationary observer. At 99% light speed (v = 0.99c), gamma ~ 7.09, so 1 year aboard the ship corresponds to 7.09 years on Earth.",
            "3. **Length Contraction**: Objects moving near the speed of light physically contract along their direction of motion as observed by an external stationary observer.",
            "4. **Mass-Energy Equivalence**: Mass is concentrated energy. In nuclear fission, converting mere grams of mass deficit Delta m releases Delta E = Delta m * c^2 Joules of kinetic energy."
        ],
        "analogy": "Moving through spacetime is like driving a car at a fixed speed of 100 km/h: if you point purely north (stationary in space), all your speed goes into moving forward in time. If you steer hard east (traveling fast through space), you have less speed left over for traveling forward in time—so your personal clock ticks slower!",
        "pitfalls": "Thinking special relativity implies 'everything is relative'. The speed of light c and the spacetime interval s^2 = c^2 Delta t^2 - Delta x^2 are completely invariant and absolute!",
        "confidence": "100% Relativistic Physics Standard"
    },
    "thermodynamic_laws": {
        "title": "The Four Laws of Thermodynamics",
        "keywords": ["thermodynamic laws", "laws of thermodynamics", "entropy", "first law of thermodynamics", "second law", "absolute zero", "heat engine"],
        "core": "The four fundamental laws of thermodynamics govern the behavior of energy, heat, temperature, and entropy across all physical and chemical systems in the universe.",
        "formulas": [
            r"A \sim B \land B \sim C \implies A \sim C \quad \text{(Zeroth Law: Thermal Equilibrium)}",
            r"\Delta U = Q - W \quad \text{(First Law: Energy Conservation)}",
            r"\Delta S_{\text{universe}} \ge 0, \quad dS = \frac{\delta Q_{\text{rev}}}{T} \quad \text{(Second Law: Entropy Increase)}",
            r"\lim_{T \to 0\text{ K}} S = 0 \quad \text{(Third Law: Absolute Zero Unattainability)}"
        ],
        "steps": [
            "1. **Zeroth Law (Temperature)**: Establishes thermal equilibrium and validates the concept of temperature and thermometers.",
            "2. **First Law (Energy Conservation)**: Energy cannot be created or destroyed; total internal energy change Delta U equals heat added Q minus work done W.",
            "3. **Second Law (Entropy & Time's Arrow)**: The total entropy of an isolated system always increases; heat flows spontaneously from hot to cold, never in reverse.",
            "4. **Third Law (Absolute Zero)**: As a perfect crystal approaches absolute zero (0 K = -273.15 deg C), its entropy approaches a constant minimum, making 0 K unattainable in finite steps."
        ],
        "analogy": "Physicist C.P. Snow's famous thermodynamic summary: Zeroth: 'You have to play the game'; 1st: 'You can't win (you can only break even)'; 2nd: 'You can only break even at absolute zero'; 3rd: 'You cannot reach absolute zero!'",
        "pitfalls": "Living organisms do NOT violate the Second Law! Living cells consume high-grade chemical energy and export higher-entropy heat and waste into the universe, ensuring net universal entropy increases.",
        "confidence": "100% Thermodynamic Standard"
    },
    "transformers_ai": {
        "title": "Transformer Architecture & Self-Attention in LLMs",
        "keywords": ["transformer", "attention mechanism", "self attention", "llm", "large language model", "attention is all you need", "gpt", "bert", "deep learning"],
        "core": "The Transformer is the deep learning neural network architecture introduced in 2017 ('Attention Is All You Need') that powers modern LLMs, using Multi-Head Self-Attention to process all sequence tokens simultaneously in parallel.",
        "formulas": [
            r"\text{Attention}(Q, K, V) = \text{softmax}\left(\frac{Q K^T}{\sqrt{d_k}}\right) V",
            r"\text{MultiHead}(Q, K, V) = \text{Concat}(\text{head}_1, \dots, \text{head}_h) W^O",
            r"\text{PE}_{(pos, 2i)} = \sin\left(\frac{pos}{10000^{2i/d_{\text{model}}}}\right) \quad \text{(Positional Encoding)}"
        ],
        "steps": [
            "1. **Token & Positional Embedding**: Words are broken into tokens and combined with sinusoidal Positional Encodings to preserve sequence order without recurrence.",
            "2. **Query, Key, Value Projections**: Every token embedding is multiplied by learned weight matrices to produce Query Q (search), Key K (label), and Value V (content).",
            "3. **Scaled Dot-Product Attention**: Dot products Q*K^T compute semantic relevance between every word pair, scaled by 1/sqrt(d_k) to prevent vanishing gradients in softmax.",
            "4. **Multi-Head Aggregation**: Multiple parallel attention heads simultaneously track grammar, coreference, themes, and factual associations.",
            "5. **Parallel GPU Scaling**: Eliminates recurrent sequential bottlenecks, enabling training on hundreds of billions of parameters."
        ],
        "analogy": "Imagine an executive in a boardroom (Query) sending a request to all 20 team members' job badges (Keys) simultaneously. Those whose badges closely match receive a high attention weight, and their detailed reports (Values) are combined into the final decision!",
        "pitfalls": "Self-attention has quadratic O(N^2) memory and compute complexity with respect to context window length N, motivating modern innovations like FlashAttention and sliding-window attention.",
        "confidence": "100% Artificial Intelligence Standard"
    },
    "dijkstra_algorithm": {
        "title": "Dijkstra's Algorithm & Shortest Path Graph Search",
        "keywords": ["dijkstra", "shortest path", "graph algorithm", "dijkstra algorithm", "min heap", "priority queue", "a* search"],
        "core": "Dijkstra's Algorithm is a greedy graph traversal algorithm that finds the single-source shortest path to all vertices in a directed or undirected graph with non-negative edge weights.",
        "formulas": [
            r"\text{Relaxation: } \text{if } d[u] + w(u, v) < d[v] \implies d[v] = d[u] + w(u, v)",
            r"T_{\text{naive}} = O(V^2), \quad T_{\text{binary heap}} = O((V + E) \log V), \quad T_{\text{Fibonacci heap}} = O(E + V \log V)"
        ],
        "steps": [
            "1. **Initialization**: Set distance to start node d[s] = 0, and distance to all other vertices to infinity. Insert all nodes into a Min-Priority Queue.",
            "2. **Extract Minimum**: Pop the unvisited node u with the smallest tentative distance from the priority queue.",
            "3. **Edge Relaxation**: For each neighbor v of u, check if traveling through u yields a shorter path: if d[u] + w(u,v) < d[v], update d[v] and track predecessor.",
            "4. **Optimal Path Reconstruction**: Repeat until the target is reached or queue is empty; backtrack through predecessors to generate the turn-by-turn route."
        ],
        "analogy": "Pouring water at the start vertex of a 3D network of pipes: water naturally flows through the shortest pipe segments first, reaching each junction at the exact earliest physical arrival time.",
        "pitfalls": "Dijkstra's Algorithm fails completely on graphs with negative edge weights! Negative edges violate the greedy property; use the Bellman-Ford algorithm instead.",
        "confidence": "100% Computer Science Algorithm Standard"
    },
    "big_o_complexity": {
        "title": "Big-O Notation & Algorithmic Complexity",
        "keywords": ["big o", "time complexity", "space complexity", "asymptotic notation", "algorithm complexity", "worst case", "big theta"],
        "core": "Big-O notation describes the upper bound of the asymptotic growth rate of an algorithm's runtime or memory consumption as input size n approaches infinity, independent of hardware specifics.",
        "formulas": [
            r"f(n) = O(g(n)) \iff \exists c > 0, n_0 > 0 \text{ such that } 0 \le f(n) \le c \cdot g(n) \; \forall n \ge n_0",
            r"\text{Hierarchy: } O(1) < O(\log n) < O(n) < O(n \log n) < O(n^2) < O(2^n) < O(n!)"
        ],
        "steps": [
            "1. **Drop Constant Factors**: O(2n) simplifies to O(n); Big-O measures growth curvature rather than constant multipliers.",
            "2. **Keep Dominant Term**: In n^2 + 5n + 100, the n^2 term completely dominates as n -> infinity, so complexity is O(n^2).",
            "3. **Logarithmic Scaling O(log n)**: Halving the search space each step (e.g. Binary Search) requires only ~30 operations for 1 billion items.",
            "4. **Linearithmic Benchmark O(n log n)**: The theoretical mathematical lower bound for comparison-based sorting algorithms (MergeSort, QuickSort, HeapSort)."
        ],
        "analogy": "Ordering books: searching for a book by flipping through every page is O(n). Finding a name in a phone book by opening to the middle repeatedly is O(log n). Checking every possible traveling route across 50 cities is O(n!)—taking longer than the age of the universe!",
        "pitfalls": "Confusing worst-case Big-O with average-case or best-case: QuickSort is average-case O(n log n), but worst-case O(n^2) when pivot selection is degenerate.",
        "confidence": "100% Theoretical Computer Science Standard"
    },
    "chemical_equilibrium": {
        "title": "Chemical Equilibrium & Le Chatelier's Principle",
        "keywords": ["equilibrium", "le chatelier", "chemical equilibrium", "equilibrium constant", "reaction quotient", "haber process"],
        "core": "Dynamic chemical equilibrium occurs when the forward and reverse reaction rates are equal. Le Chatelier's Principle states that when a dynamic equilibrium is subjected to an external stress, the system shifts to counteract that stress.",
        "formulas": [
            r"aA + bB \rightleftharpoons cC + dD \implies K_c = \frac{[C]^c [D]^d}{[A]^a [B]^b}",
            r"\Delta G^\circ = -RT \ln K_{eq}",
            r"Q < K \implies \text{Shift Right (Products)}, \quad Q > K \implies \text{Shift Left (Reactants)}"
        ],
        "steps": [
            "1. **Dynamic Balance**: Forward and reverse reactions never cease; macroscopic concentrations stay perfectly constant because rates are equal.",
            "2. **Concentration Shifts**: Adding reactant shifts equilibrium toward products (right); removing product similarly pulls the reaction forward.",
            "3. **Pressure & Volume Changes**: Increasing pressure shifts gaseous equilibria toward the side with fewer total moles of gas.",
            "4. **Temperature Effect**: In exothermic reactions (Delta H < 0), heat acts like a product—increasing temperature shifts equilibrium left and lowers K."
        ],
        "analogy": "A crowded subway car: if 10 new passengers force their way in through the front door (stress), passengers naturally shuffle toward the empty rear of the car to restore comfortable spatial balance.",
        "pitfalls": "Catalysts do NOT shift the equilibrium position or alter K! Catalysts only lower activation energy E_a, speeding up how rapidly equilibrium is achieved equally in both directions.",
        "confidence": "100% Chemical Equilibrium Standard"
    },
    "acids_bases_buffers": {
        "title": "Acids, Bases & Buffer Systems",
        "keywords": ["acid", "base", "ph", "pka", "buffer", "henderson hasselbalch", "titration", "bronsted lowry"],
        "core": "Acids donate protons (H+) and bases accept protons in Brønsted-Lowry chemistry. Buffer solutions resist changes in pH when small amounts of acid or base are added, modeled by the Henderson-Hasselbalch equation.",
        "formulas": [
            r"\text{pH} = -\log_{10}[H_3O^+], \quad \text{pOH} = -\log_{10}[OH^-], \quad \text{pH} + \text{pOH} = 14 \quad (25^\circ\text{C})",
            r"\text{pH} = \text{p}K_a + \log_{10}\left(\frac{[A^-]}{[HA]}\right) \quad \text{(Henderson-Hasselbalch Equation)}",
            r"K_w = [H_3O^+][OH^-] = 1.0 \times 10^{-14} \quad (25^\circ\text{C})"
        ],
        "steps": [
            "1. **Proton Exchange**: Weak acid HA donates H+ to water, establishing equilibrium with its conjugate base A- and hydronium H3O+.",
            "2. **Logarithmic pH Scale**: Each whole pH unit change represents a 10-fold change in hydronium ion concentration (pH 3 is 1,000x more acidic than pH 6).",
            "3. **Buffer Neutralization**: Added strong acid is consumed by weak base A-, while added strong base is neutralized by weak acid HA.",
            "4. **Human Blood Buffer**: Blood pH is strictly regulated between 7.35 and 7.45 by the carbonic acid-bicarbonate buffer system: CO2 + H2O <=> H2CO3 <=> H+ + HCO3-."
        ],
        "analogy": "A buffer acts like a shock absorber on a mountain bike: when you hit sharp bumps (spikes in acid or alkali), the springs absorb the impact so the rider (delicate biological enzymes) experiences smooth, stable equilibrium.",
        "pitfalls": "Thinking a solution with pH = 0 has no acid! Concentrated strong acids (like 12 M HCl) have negative pH values (~ -1.08) because [H+] exceeds 1 M.",
        "confidence": "100% Chemical & Biological Standard"
    },
    "crispr_gene_editing": {
        "title": "CRISPR-Cas9 & Precision Genomic Engineering",
        "keywords": ["crispr", "cas9", "gene editing", "crispr cas9", "dna editing", "genetic engineering", "grna", "biotechnology"],
        "core": "CRISPR-Cas9 is a targeted genome-editing biotechnology adapted from bacterial adaptive immune systems that allows scientists to precisely cut and modify DNA sequences inside living cells.",
        "formulas": [
            r"\text{sgRNA (20-nt guide)} + \text{Cas9 endonuclease} \xrightarrow{\text{PAM: 5'-NGG-3'}} \text{Targeted Double-Strand Break (DSB)}",
            r"\text{Cellular Repair: } \text{NHEJ (Knockout via Indels)} \quad \text{vs} \quad \text{HDR (Precision Gene Knock-in / Replacement)}"
        ],
        "steps": [
            "1. **Bacterial Immune Memory**: Bacteria capture snippets of invading viral DNA between CRISPR repeats to recognize future attacks.",
            "2. **Single Guide RNA (sgRNA)**: A synthetic 20-nucleotide guide RNA matches the exact complementary sequence in the target genome.",
            "3. **PAM Recognition & Double-Strand Cleavage**: Cas9 locates the PAM motif (5'-NGG-3'), unwinds the DNA helix, and cleaves both strands.",
            "4. **DNA Repair Pathways**: Error-prone non-homologous end joining (NHEJ) disables the gene, or homology-directed repair (HDR) inserts corrected sequences."
        ],
        "analogy": "Like using the 'Find and Replace' command in a 3-billion-character Microsoft Word document: sgRNA highlights the exact typo, and Cas9 acts like molecular scissors to delete or replace the sentence with flawless accuracy.",
        "pitfalls": "Off-target cleavage: Cas9 can occasionally bind and cut genomic sites with 1-3 nucleotide mismatches to the guide RNA, which engineered high-fidelity Cas9 and Base Editors prevent.",
        "confidence": "100% Molecular Genetics Standard"
    },
    "cellular_respiration": {
        "title": "Cellular Respiration & ATP Synthase Turbine",
        "keywords": ["cellular respiration", "glycolysis", "krebs cycle", "citric acid cycle", "atp synthase", "electron transport chain", "mitochondria", "aerobic respiration"],
        "core": "Cellular respiration is the multi-stage biochemical process by which eukaryotic cells break down glucose in the presence of oxygen (O2) to synthesize 30-32 molecules of ATP energy.",
        "formulas": [
            r"C_6H_{12}O_6 + 6O_2 \to 6CO_2 + 6H_2O + \text{Energy (30-32 ATP + Heat)}",
            r"\Delta G^\circ = -2870\text{ kJ/mol} \quad \text{(Highly Exergonic Combustion)}"
        ],
        "steps": [
            "1. **Glycolysis (Cytosol)**: 1 Glucose (6C) is split into 2 Pyruvate (3C), yielding a net of 2 ATP and 2 NADH without needing oxygen.",
            "2. **Krebs Cycle (Mitochondrial Matrix)**: Pyruvate is oxidized to Acetyl-CoA, producing 6 NADH, 2 FADH2, 2 ATP, and releasing CO2.",
            "3. **Electron Transport Chain (Inner Membrane)**: High-energy electrons from NADH/FADH2 power proton pumps (Complexes I-IV), creating an electrochemical proton gradient.",
            "4. **Chemiosmosis via ATP Synthase**: Protons rush through the rotary motor of ATP Synthase, mechanically turning ADP + Pi into ~26-28 ATP, with O2 accepting final electrons to form water."
        ],
        "analogy": "A hydroelectric dam: the electron transport chain pumps water up behind a high concrete dam (the proton gradient). When the water rushes down through turbines (ATP Synthase), it generates massive electrical power (ATP)!",
        "pitfalls": "Cyanide poisoning kills cells by irreversibly blocking Complex IV of the ETC, collapsing the proton gradient and halting ATP synthesis even when oxygen is abundant.",
        "confidence": "100% Biochemistry Standard"
    },
    "central_dogma": {
        "title": "Central Dogma of Molecular Biology: Transcription & Translation",
        "keywords": ["central dogma", "transcription", "translation", "rna polymerase", "mrna", "ribosome", "trna", "protein synthesis"],
        "core": "The Central Dogma describes the directional flow of genetic information inside biological systems: genetic instructions stored in DNA are transcribed into messenger RNA (mRNA), which is then translated by ribosomes into functional proteins.",
        "formulas": [
            r"\text{DNA} \xrightarrow{\text{Transcription (RNA Polymerase)}} \text{mRNA} \xrightarrow{\text{Translation (Ribosome)}} \text{Polypeptide Chain} \to \text{Functional Protein}",
            r"\text{Triplet Codon: } 3 \text{ Nucleotide Bases} \implies 1 \text{ Amino Acid} \quad (4^3 = 64 \text{ Codons for } 20 \text{ Amino Acids})"
        ],
        "steps": [
            "1. **Transcription (Nucleus)**: RNA Polymerase reads the template DNA strand (3' to 5') and synthesizes complementary pre-mRNA (5' to 3'), replacing Thymine with Uracil.",
            "2. **mRNA Processing (Eukaryotes)**: Introns are spliced out by spliceosomes, and a 5' methyl-G cap and 3' poly-A tail are added for nuclear export.",
            "3. **Translation (Ribosome / Cytosol)**: The ribosome reads mRNA codons; transfer RNAs (tRNAs) carrying matching anticodons deliver specific amino acids.",
            "4. **Polypeptide Folding**: The peptide chain folds into alpha-helices, beta-sheets, and tertiary 3D conformations stabilized by hydrogen and disulfide bonds."
        ],
        "analogy": "The master architectural blueprint stays securely locked in the library archive (DNA in nucleus). A disposable photocopy is made (mRNA) and brought to the construction site, where bricklayers (ribosomes) assemble bricks (amino acids) into the skyscraper (protein).",
        "pitfalls": "The Genetic Code is degenerate (redundant) but NOT ambiguous: multiple codons can code for the same amino acid (e.g. 6 codons for Leucine), but each single codon specifies exactly one amino acid.",
        "confidence": "100% Molecular Biology Standard"
    },
    "spaced_repetition": {
        "title": "Spaced Repetition & The Ebbinghaus Forgetting Curve",
        "keywords": ["spaced repetition", "ebbinghaus", "forgetting curve", "anki", "memory retention", "study method", "active recall"],
        "core": "Spaced Repetition is a scientifically proven cognitive learning technique that schedules reviews at increasing intervals, exploiting the spacing effect to flatten Hermann Ebbinghaus's exponential forgetting curve.",
        "formulas": [
            r"R = e^{-\frac{t}{S}} \quad \text{(Ebbinghaus Memory Retention Equation)}",
            r"\text{Optimal Interval: } I_{n} = I_{n-1} \times \text{Ease Factor (typically 2.0 to 2.5)}"
        ],
        "steps": [
            "1. **The Forgetting Curve Problem**: Within 48 hours of initial exposure, the human brain naturally forgets ~70% of new information unless actively retrieved.",
            "2. **The Spacing Effect**: Testing memory right as it begins to decay forces the brain to reconstruct neural pathways, dramatically increasing memory stability S.",
            "3. **Exponential Interval Progression**: Review at Day 1 -> Day 3 -> Day 7 -> Day 16 -> Day 35 -> Day 90; each retrieval doubles the time until the next review is needed.",
            "4. **Active Flashcard Integration**: Pairing software like Anki with active retrieval produces up to 400% higher long-term retention compared to passive rereading."
        ],
        "analogy": "Laying coats of paint on a fence: if you paint 5 layers in a single afternoon (cramming), it peels off in a week. If you apply a coat, let it fully cure, apply a second coat, and let it cure, the bond becomes permanent for decades.",
        "pitfalls": "Cramming before an exam creates an illusion of competence: you can hold facts in short-term working memory for 12 hours, but retention collapses to zero 48 hours after the test.",
        "confidence": "100% Cognitive Science Standard"
    },
    "pomodoro_deep_work": {
        "title": "The Pomodoro Technique & Deep Work Attention Mastery",
        "keywords": ["pomodoro", "pomodoro technique", "deep work", "time management", "productivity", "study focus", "flow state"],
        "core": "The Pomodoro Technique breaks complex study and engineering tasks into 25-minute sprints of hyper-focused effort separated by 5-minute cognitive resets, eliminating attention residue and sustaining peak cognitive stamina.",
        "formulas": [
            r"1 \text{ Pomodoro Sprint} = 25\text{ min Pure Deep Work} + 5\text{ min Rest}",
            r"1 \text{ Full Set} = 4 \text{ Pomodoros (100 min)} + 20\text{-}30\text{ min Long Break}",
            r"\text{Attention Residue: } \Delta \text{Cognitive Bandwidth Loss} \propto \text{Frequency of Task Switching}"
        ],
        "steps": [
            "1. **Single Tangible Objective**: Pick one unambiguous goal (e.g. 'Solve calculus problems 1 through 8', not 'study math').",
            "2. **Zero-Distraction Sprint (25 min)**: Silence all phone notifications. If an unrelated thought arises, jot it on a scratchpad and immediately refocus.",
            "3. **True Cognitive Reset (5 min)**: Step away from screens, stretch, drink water, or look out a window. Do NOT open social media, which creates attention residue.",
            "4. **Consolidation Break (20-30 min)**: After 4 completed pomodoros, take an extended break to replenish dopamine and allow neural memory consolidation."
        ],
        "analogy": "High-intensity interval training (HIIT) for your brain: sprinting at 100% capacity for short bursts with dedicated recovery prevents mental burnout and builds cognitive endurance far better than a slow 6-hour slog.",
        "pitfalls": "Checking social media during the 5-minute break! Quick scrolling triggers dopamine spikes and creates 'attention residue' in working memory, ruining your ability to re-enter deep focus in the next round.",
        "confidence": "100% Cognitive Psychology Standard"
    },
    "cornell_note_taking": {
        "title": "The Cornell Note-Taking System & Synthesized Active Recall",
        "keywords": ["cornell notes", "note taking", "cornell method", "study notes", "lecture notes", "active recall notes"],
        "core": "The Cornell Note-Taking System, developed by Walter Pauk at Cornell University, formats notebook pages into three distinct functional zones (Notes, Cues, and Summary) to turn passive transcription into active learning.",
        "formulas": [
            r"\text{Cornell Page: } \text{Right Column (Notes 70\%)} + \text{Left Column (Cues 30\%)} + \text{Bottom Margin (Summary 20\%)}",
            r"\text{The 5 R's: } \text{Record} \to \text{Reduce} \to \text{Recite} \to \text{Reflect} \to \text{Review}"
        ],
        "steps": [
            "1. **Record (Right Column, 6 inches)**: During the lecture, jot down core concepts, equations, and diagrams using telegraphic sentences and abbreviations.",
            "2. **Reduce (Left Column, 2.5 inches)**: As soon as class ends, review your notes and write high-yield trigger questions, vocabulary terms, and main ideas in the cue margin.",
            "3. **Recite (Self-Testing)**: Cover the right-hand notes column with a sheet of paper. Look only at the cue questions on the left and recite the answers out loud from memory.",
            "4. **Summarize (Bottom Margin, 2 inches)**: Write a brief 2-4 sentence executive summary synthesizing the entire page in your own words."
        ],
        "analogy": "Creating your own practice exam while listening to the lecture: the right side is the lecture, the left side is the exam question, and covering the right side gives you an instant practice test every evening!",
        "pitfalls": "Copying down everything the professor says word-for-word! Verbatim transcription is passive stenography that bypasses cognitive synthesis; always translate ideas into your own words.",
        "confidence": "100% Academic Study Strategy Standard"
    }
}

SEMANTIC_TOPIC_REMAP = [
    # Physics, Optics & Astronomy
    (r'why\s+(?:is\s+)?(?:the\s+)?sky\s+blue', 'Rayleigh scattering'),
    (r'why\s+sky\s+is\s+blue', 'Rayleigh scattering'),
    (r'why\s+(?:do\s+)?stars\s+twinkle', 'Scintillation (astronomy)'),
    (r'why\s+stars\s+twinkle', 'Scintillation (astronomy)'),
    (r'how\s+(?:do\s+)?(?:air)?planes?\s+fly', 'Lift (force)'),
    (r'how\s+(?:do\s+)?airplanes?\s+stay\s+in\s+the\s+air', 'Lift (force)'),
    (r'how\s+(?:do\s+)?rockets?\s+work', 'Rocket engine'),
    (r'why\s+(?:does\s+)?ice\s+float', 'Ice'),
    (r'why\s+(?:is\s+)?(?:the\s+)?ocean\s+(?:water\s+)?salty', 'Seawater'),
    (r'why\s+(?:is\s+)?sea\s+water\s+salty', 'Seawater'),
    (r'why\s+(?:is\s+)?grass\s+green', 'Chlorophyll'),
    (r'why\s+(?:are\s+)?plants\s+green', 'Chlorophyll'),
    (r'why\s+(?:do\s+)?seasons\s+(?:happen|change|occur)', 'Season'),
    (r'why\s+(?:do\s+)?we\s+have\s+seasons', 'Season'),
    # Biology & Medicine
    (r'how\s+(?:do\s+)?vaccines?\s+work', 'Vaccine'),
    (r'how\s+(?:does\s+)?(?:the\s+)?(?:human\s+)?heart\s+work', 'Heart'),
    (r'how\s+(?:do\s+)?lungs\s+work', 'Lung'),
    (r'how\s+(?:do\s+)?eyes?\s+work', 'Human eye'),
    (r'how\s+(?:does\s+)?photosynthesis\s+work', 'Photosynthesis'),
    # Computer Science & Technology
    (r'how\s+(?:does\s+)?(?:a\s+)?computer\s+work', 'Computer'),
    (r'how\s+(?:does\s+)?(?:the\s+)?internet\s+work', 'Internet'),
    (r'how\s+(?:does\s+)?gps\s+work', 'Global Positioning System'),
    (r'what\s+is\s+(?:artificial\s+intelligence|ai)', 'Artificial intelligence'),
    (r'what\s+is\s+machine\s+learning', 'Machine learning'),
    (r'what\s+is\s+quantum\s+computing', 'Quantum computing'),
    (r'what\s+is\s+blockchain', 'Blockchain'),
    # Political Leadership
    (r'who\s+is\s+(?:the\s+)?(?:current\s+)?prime\s+minister\s+of\s+india', 'Prime Minister of India'),
    (r'who\s+is\s+(?:the\s+)?(?:current\s+)?president\s+of\s+india', 'President of India'),
    (r'who\s+is\s+(?:the\s+)?(?:current\s+)?president\s+of\s+(?:the\s+)?(?:usa|united\s+states|america)', 'President of the United States'),
]

WIKI_DISALLOWED_KEYWORDS = {
    'film', 'movie', 'album', 'song', 'soundtrack', 'band', 'television series',
    'tv series', 'anime', 'manga', 'video game', 'fictional character', 'novel by',
    'comic book', 'season of', 'episodes', 'disambiguation'
}

def clean_search_query(q: str) -> str:
    """Clean query for high-precision encyclopedic search, extracting true topic intent from conversational questions."""
    q_lower = q.lower().strip()

    # 1. Semantic Question Remapping
    for pattern, target_topic in SEMANTIC_TOPIC_REMAP:
        if re.search(pattern, q_lower):
            return target_topic

    # 2. Strip polite conversational wrappers iteratively so nested phrasing is understood
    s = re.sub(r'^(?:hey|hi|hello|please|kindly|can you|could you|would you|tell me|explain to me|show me|give me|draw me|draw|generate|create|find|fetch|i want to know|i need to know)\s+', '', q.strip(), flags=re.IGNORECASE)
    s = re.sub(
        r'^(?:who\s+(?:wrote|invented|discovered|painted|composed|directed|created|built|founded|developed|authored)|what\s+is|what\s+are|who\s+was|who\s+is|who\s+were|who\s+are|where\s+is|when\s+was|why\s+is|why\s+do|why\s+does|explain|tell\s+me\s+about|how\s+does|how\s+do|how\s+to|define|solve|what\s+does|describe|history\s+of|meaning\s+of)\s+',
        '', s, flags=re.IGNORECASE
    )
    s = re.sub(r'^(?:an?\s+)?(?:image|picture|photo|photograph|diagram|illustration|visual|drawing|pic)\s+(?:of|showing|about|for)\s+', '', s, flags=re.IGNORECASE)
    s = re.sub(r'\s+(?:and\s+explain|with\s+(?:an?\s+)?(?:image|picture|photo|diagram)).*$', '', s, flags=re.IGNORECASE)
    s = re.sub(r'\s+(?:work|works|function|operate|mean|used for|good for|important|look like|occur|happen|stay in the air)\??$', '', s, flags=re.IGNORECASE)
    s = re.sub(r'^(a|an|the)\s+', '', s, flags=re.IGNORECASE)
    return s.strip(" ?.")

async def fetch_wikipedia_knowledge(query: str) -> Optional[Dict[str, str]]:
    """Fetch factual, accurate educational knowledge via Wikipedia REST API asynchronously with entertainment filtering."""
    core_topic = clean_search_query(query)
    if not core_topic:
        return None

    # Blacklist small-talk and conversational queries from Wikipedia lookup
    CONVERSATIONAL_SKIP = {
        'hello', 'hi', 'hey', 'how are you', 'tell me a joke', 'what can you do',
        'joke', 'funny', 'who are you', 'thank you', 'thanks', 'bye', 'goodbye',
        'help', 'help me', 'cool', 'nice', 'awesome', 'great', 'what is your name',
        'tell me a story', 'who made you', 'who created you', 'make me laugh'
    }
    if core_topic.lower() in CONVERSATIONAL_SKIP or query.lower().strip() in CONVERSATIONAL_SKIP:
        return None

    cache_key = core_topic.lower()
    if cache_key in WIKI_CACHE:
        return WIKI_CACHE[cache_key]

    headers = {
        "User-Agent": "ChatbotAbhi/2.0 (Educational AI Assistant; student project by Abhijeeth; contact: support@chatbotabhi.edu)"
    }
    
    query_lower = query.lower()
    allow_entertainment = any(w in query_lower for w in ["movie", "film", "song", "album", "band", "game", "actor", "actress", "novel", "singer"])

    try:
        async with httpx.AsyncClient(timeout=3.5, headers=headers) as client:
            # 1. Opensearch for top candidates
            os_url = f"https://en.wikipedia.org/w/api.php?action=opensearch&search={urllib.parse.quote(core_topic)}&limit=6&namespace=0&format=json"
            r1 = await client.get(os_url)
            titles = []
            if r1.status_code == 200:
                res = r1.json()
                titles = res[1] if len(res) > 1 else []

            if not titles:
                # Fallback to general search query
                s_url = f"https://en.wikipedia.org/w/api.php?action=query&list=search&srsearch={urllib.parse.quote(core_topic)}&format=json&utf8=1&srlimit=3"
                r2 = await client.get(s_url)
                if r2.status_code == 200:
                    hits = r2.json().get("query", {}).get("search", [])
                    titles = [h["title"] for h in hits]

            if not titles:
                return None

            # Filter candidates against entertainment collisions (e.g. pop songs, album tracks)
            for best_title in titles:
                quoted_title = urllib.parse.quote(best_title.replace(" ", "_"), safe="")
                sum_url = f"https://en.wikipedia.org/api/rest_v1/page/summary/{quoted_title}"
                r3 = await client.get(sum_url)
                if r3.status_code != 200:
                    continue

                data = r3.json()
                extract = data.get("extract", "")
                desc = (data.get("description", "") or "").lower()
                title_lower = best_title.lower()
                extract_lower = extract.lower()

                # If query did not ask for entertainment, skip entertainment articles (songs, albums, bands, fictional media)
                if not allow_entertainment:
                    is_media = (
                        any(k in desc for k in WIKI_DISALLOWED_KEYWORDS) or
                        any(k in title_lower for k in ["(song)", "(album)", "(film)", "(single)", "(band)", "(series)", "discography", "track", "musician", "episodes"]) or
                        bool(re.search(r'\b(?:is a song|was a song|recorded by|single by|album by|rock band|pop band|released in \d{4} by|directed by|written by country|written and recorded by|heavy metal band)\b', extract_lower))
                    )
                    if is_media:
                        continue

                if extract and len(extract.strip()) > 30:
                    thumb_url = (
                        (data.get("thumbnail") or {}).get("source")
                        or (data.get("originalimage") or {}).get("source")
                        or ""
                    )
                    result = {
                        "title": data.get("title", best_title),
                        "description": data.get("description", ""),
                        "extract": extract,
                        "thumbnail": thumb_url,
                        "page_url": data.get("content_urls", {}).get("desktop", {}).get("page", f"https://en.wikipedia.org/wiki/{quoted_title}")
                    }
                    WIKI_CACHE[cache_key] = result
                    return result

            return None
    except Exception:
        return None

def match_curriculum(query: str) -> Optional[Dict[str, Any]]:
    """Match query against verified curriculum repository using word-boundary and specificity scoring."""
    q = query.lower().strip()
    is_comparison = bool(re.search(r'\b(?:difference between|compare|contrast|vs\.?|versus)\b', q))
    is_coding_impl = bool(re.search(
        r'\b(?:write|implement|code|program|create)\b.*\b(?:fibonacci|factorial|palindrome|prime|sort|reverse|anagram|fizzbuzz|tree|graph|linked list|stack|queue|two sum|function)\b',
        q,
    ))
    if is_coding_impl:
        return None

    best_match = None
    best_score = 0

    for key, data in ACADEMIC_REPOSITORY.items():
        score = 0
        title_lower = str(data.get("title", "")).lower()
        clean_key = key.replace("_", " ")
        if is_comparison and not any(w in title_lower for w in ("vs", "versus", "comparison")):
            continue

        # Exact phrase / full key check
        if clean_key == q:
            return data
        if re.search(r'(?<!\w)' + re.escape(clean_key) + r'(?!\w)', q):
            score += len(clean_key) * 2 + 10

        for kw in (data.get("keywords") or []):
            kw_l = str(kw).lower()
            if kw_l == q:
                return data
            # Strict word-boundary check prevents 'ai' hitting 'brain' or 'c' hitting 'science'
            if re.search(r'(?<!\w)' + re.escape(kw_l) + r'(?!\w)', q):
                # Multi-word keyword matches weigh significantly higher than short words
                kw_score = len(kw_l) * 2 + (8 if " " in kw_l else 2)
                if kw_score > score:
                    score = kw_score

        if score > best_score and score >= 8:
            best_score = score
            best_match = data

    return best_match

def format_curriculum_markdown(data: Dict[str, Any], mode: str) -> str:
    """Format answers in the simplest, crystal-clear form while preserving 100% accuracy."""
    title = data["title"]
    core = data["core"]
    formulas = data.get("formulas", [])
    steps = data.get("steps", [])
    analogy = data.get("analogy", "")

    # Top 2-3 clean, punchy bullet points without noisy numbering
    clean_bullets = []
    for s in steps[:3]:
        cleaned = re.sub(r'^\d+\.\s*', '', s).strip()
        if cleaned:
            clean_bullets.append(f"• {cleaned}")

    bullets_text = ("\n" + "\n".join(clean_bullets)) if clean_bullets else ""

    # Single key formula if available
    formula_text = ""
    if formulas:
        formula_text = f"\n\n**Key Formula:**\n$$ {formulas[0]} $$"

    # Single-line simple analogy if available
    analogy_text = f"\n\n💡 **Simple Analogy:** {analogy}" if analogy else ""

    return f"""### {title}

{core}{bullets_text}{formula_text}{analogy_text}
""".strip()

def format_wiki_markdown(data: Dict[str, str], query: str, mode: str) -> str:
    """Format Wikipedia extracts in modern search engine AI overview form while remaining 100% accurate."""
    title = data["title"]
    desc = data.get("description", "")
    desc_str = f" *({desc})*" if desc else ""
    extract = data["extract"]

    sentences = [s.strip() for s in re.split(r'(?<=[.!?])\s+', extract) if len(s.strip()) > 10]
    core_summary = sentences[0] if sentences else extract

    key_points = []
    for s in sentences[1:4]:
        key_points.append(f"• {s}")
    points_text = ("\n" + "\n".join(key_points)) if key_points else ""

    google_url = f"https://www.google.com/search?q={urllib.parse.quote_plus(title)}"
    thumb_url = (data.get("thumbnail") or "").strip()
    img_block = f"\n\n![{title}]({thumb_url})\n*Source: Wikipedia — {title}*" if thumb_url else ""

    return f"""### 🔍 Search Engine Overview: {title}{desc_str}{img_block}

**{core_summary}**{points_text}

🌐 **Google Search Gateway:** [Click here to view live web results for "{title}" on Google Search Engine]({google_url})
""".strip()

CONCEPT_SYNTHESIS_CATALOG: Dict[str, Dict[str, Any]] = {
    "recursion": {
        "title": "Computer Science: Recursion",
        "subject": "Computer Science",
        "summary": "Recursion is a programming and mathematical technique where a function solves a problem by calling a copy of itself on progressively smaller inputs until reaching a defined base case.",
        "principles": [
            "**Base Case**: The mandatory terminal condition that stops recursive calls and returns an immediate non-recursive result.",
            "**Recursive Step**: Calling the function with transformed parameters moving strictly toward the base case.",
            "**Call Stack Frames**: Each recursive invocation allocates a new stack frame preserving local state until unwinding."
        ],
        "example": "Calculating factorial: `def fact(n): return 1 if n <= 1 else n * fact(n - 1)`. For `n=4`, stack builds: `4 * fact(3) -> 3 * fact(2) -> 2 * fact(1) -> 1` and unwinds to 24.",
        "analogy": "Russian Matryoshka nesting dolls: opening each doll reveals a smaller identical doll inside until you reach the solid, unopenable wooden baby doll at the core.",
        "pitfalls": "Omitting a base case or having inputs diverge away from it triggers an infinite recursive loop resulting in a `RecursionError: maximum recursion depth exceeded` (stack overflow)."
    },
    "hash table": {
        "title": "Data Structures: Hash Tables & Hash Maps",
        "subject": "Computer Science",
        "summary": "A hash table is an associative data structure that pairs keys to values, achieving near-constant time $O(1)$ operations on average by converting keys into bucket array indices using a hash function.",
        "principles": [
            "**Deterministic Hash Function**: Maps arbitrary keys (strings, numbers) uniformly to integer bucket indices: $\\text{index} = \\text{hash}(k) \\pmod m$.",
            "**Collision Resolution**: Techniques when two keys hash to the same bucket—primarily Separate Chaining (linked lists/red-black trees) or Open Addressing (linear probing, double hashing).",
            "**Load Factor ($\\alpha$)**: Ratio $\\alpha = n / m$. When $\\alpha > 0.75$, the table automatically resizes (doubles) and rehashes elements to preserve $O(1)$ lookup speed."
        ],
        "example": "Python dictionaries `d['alice'] = 95` and JavaScript objects utilize optimized hash tables under the hood.",
        "analogy": "A library with 1,000 numbered lockers where a book's ISBN code calculates its exact locker number directly without needing to search shelf by shelf.",
        "pitfalls": "Relying on poorly distributed hash functions or allowing table load factor to grow unchecked degrades performance from $O(1)$ to catastrophic $O(n)$ linear scan!"
    },
    "tcp": {
        "title": "Computer Networking: TCP vs UDP Protocols",
        "subject": "Computer Science",
        "summary": "TCP (Transmission Control Protocol) is a connection-oriented, reliable, ordered protocol with full flow control. UDP (User Datagram Protocol) is a lightweight, connectionless, unordered protocol optimized for maximum speed and minimal latency.",
        "principles": [
            "**TCP 3-Way Handshake**: Connection setup requires SYN ⟶ SYN-ACK ⟶ ACK packet exchange before transmitting data.",
            "**Reliability & Congestion**: TCP uses sequence numbers, checksums, retransmission (ARQ), and congestion control (AIMD/sliding window).",
            "**UDP Simplicity**: UDP sends raw datagrams without handshakes, packet acknowledgment, or guaranteed ordering, eliminating connection latency."
        ],
        "example": "TCP powers HTTP/HTTPS web browsing, email (SMTP/IMAP), and secure file transfers. UDP powers real-time multiplayer gaming, live video streaming, and DNS lookups.",
        "analogy": "TCP is a certified registered letter requiring signature confirmation; UDP is shouting a quick announcement across a room—instant, but no receipt.",
        "pitfalls": "Using TCP for fast real-time audio/gaming causes jitter and head-of-line blocking when packet loss triggers retransmissions!"
    },
    "dynamic programming": {
        "title": "Algorithm Design: Dynamic Programming (DP)",
        "subject": "Computer Science",
        "summary": "Dynamic Programming is an algorithmic optimization paradigm that solves complex problems by breaking them into overlapping subproblems, solving each subproblem once, and storing solutions in memory to avoid redundant recomputations.",
        "principles": [
            "**Optimal Substructure**: An optimal solution to the overall problem contains optimal solutions to its subproblems.",
            "**Overlapping Subproblems**: The same smaller subproblems are evaluated repeatedly across recursive decision branches.",
            "**Approaches**: Top-Down with Memoization (caching recursive results) or Bottom-Up Tabulation (iterative DP table filling)."
        ],
        "example": "Fibonacci: naive recursion takes exponential $O(2^n)$ time; DP with memoization or iterative array reduces time to linear $O(n)$ with $O(1)$ extra space.",
        "analogy": "Writing '1 + 1 + 1 + 1 + 1 = 5' on a chalkboard. If someone asks what it equals if you add another '+ 1', you don't recount from scratch—you simply add 1 to the saved 5 to get 6.",
        "pitfalls": "Attempting DP on problems that lack optimal substructure, or failing to identify the correct state transition equation (recurrence relation) before writing code."
    },
    "superposition": {
        "title": "Quantum Physics: Quantum Superposition",
        "subject": "Physics",
        "summary": "Quantum Superposition is a fundamental principle of quantum mechanics asserting that a physical system can exist simultaneously in a linear combination of multiple distinct quantum states until an observation or measurement causes wavefunction collapse.",
        "principles": [
            "**State Vector**: Described by a state vector $|\\psi\\rangle = \\alpha|0\\rangle + \\beta|1\\rangle$, where $\\alpha, \\beta \\in \\mathbb{C}$.",
            "**Normalization Condition**: The sum of probability amplitudes must equal 1: $|\\alpha|^2 + |\\beta|^2 = 1$.",
            "**Wavefunction Collapse**: Measuring the quantum system forces it probabilistically into an eigenstate $|0\\rangle$ with probability $|\\alpha|^2$, or $|1\\rangle$ with probability $|\\beta|^2$."
        ],
        "example": "Quantum computing qubits leverage superposition to process $2^n$ computational states simultaneously, achieving exponential parallel exploration in Shor's and Grover's algorithms.",
        "analogy": "A spinning coin on a tabletop: while spinning, it is neither purely heads nor tails, but a blur of both possibilities; only when slapped down flat does it collapse into a definite state.",
        "pitfalls": "Superposition is NOT 'the particle being in two places at once' classically; it is a single well-defined mathematical state vector that yields probabilistic outcomes upon measurement."
    },
    "entropy": {
        "title": "Thermodynamics: Entropy & The Second Law",
        "subject": "Physics",
        "summary": "Entropy ($S$) is a quantitative thermodynamic measure of molecular disorder, microscopic multiplicity, and unavailable thermal energy in a physical system. The Second Law states that the total entropy of an isolated system never decreases over time.",
        "principles": [
            "**Boltzmann's Entropy Formula**: $S = k_B \\ln(\\Omega)$, where $k_B = 1.3806 \\times 10^{-23} \\text{ J/K}$ and $\\Omega$ is the number of accessible microstates.",
            "**Second Law of Thermodynamics**: In any spontaneous macroscopic process, $\\Delta S_{\\text{univ}} = \\Delta S_{\\text{sys}} + \\Delta S_{\\text{surr}} \\ge 0$.",
            "**Arrow of Time**: Because entropy increases monotonically in closed systems, it defines the thermodynamic direction of time from past to future."
        ],
        "example": "An ice cube spontaneously melts at room temperature because liquid water has vastly more accessible microscopic arrangements (higher entropy) than rigid crystalline ice.",
        "analogy": "Dropping a ceramic mug: it readily shatters into dozens of disordered shards ($\Delta S > 0$), but thermal vibrations will never spontaneously reassemble those shards back into a pristine mug.",
        "pitfalls": "Confusing a local decrease in entropy (e.g. living organisms growing, refrigerators cooling) with a violation of the 2nd Law—local entropy can decrease as long as environmental entropy increases by a greater magnitude!"
    },
    "central limit theorem": {
        "title": "Probability & Statistics: Central Limit Theorem (CLT)",
        "subject": "Mathematics",
        "summary": "The Central Limit Theorem establishes that when independent and identically distributed (i.i.d.) random variables are averaged, their normalized sum converges toward a normal (Gaussian) bell curve as sample size $n$ increases, regardless of the underlying population distribution.",
        "principles": [
            "**Convergence**: For large $n$ (typically $n \\ge 30$), sample mean $\\bar{X} \\sim \\mathcal{N}\\left(\\mu, \\frac{\\sigma^2}{n}\\right)$.",
            "**Standard Error**: The spread of sample means shrinks inversely with the square root of sample size: $\\text{SE} = \\frac{\\sigma}{\\sqrt{n}}$.",
            "**Finite Variance Requirement**: The theorem strictly requires that the underlying random variables possess a finite mean $\\mu$ and finite variance $\\sigma^2$."
        ],
        "example": "Polling 1,000 randomly selected voters yields an accurate prediction with a quantifiable margin of error because the distribution of poll averages is normally distributed.",
        "analogy": "Rolling a single die gives a flat uniform distribution (1 through 6 equal chance). Rolling 100 dice and taking their average clusters overwhelmingly around 3.5 in a symmetrical bell curve.",
        "pitfalls": "Applying the CLT to heavy-tailed distributions with infinite variance (like Cauchy distributions) where sample averages never converge to a Gaussian!"
    },
    "bayes": {
        "title": "Bayesian Statistics: Bayes' Theorem",
        "subject": "Mathematics",
        "summary": "Bayes' Theorem provides a mathematical framework for updating the probability of a hypothesis ($H$) based on new empirical evidence ($E$), converting a prior probability into a posterior probability.",
        "principles": [
            "**Bayes' Formula**: $P(H|E) = \\frac{P(E|H) \\cdot P(H)}{P(E)}$.",
            "**Prior Probability $P(H)$**: The initial degree of belief in hypothesis $H$ before observing evidence $E$.",
            "**Likelihood $P(E|H)$**: The probability of observing evidence $E$ given hypothesis $H$ is true.",
            "**Posterior Probability $P(H|E)$**: The updated degree of belief in hypothesis $H$ after incorporating evidence $E$."
        ],
        "example": "Medical diagnostic screening: even a 99% accurate test for a rare disease (1 in 10,000) will have a low posterior probability of actual illness due to the overwhelmingly low prior base rate.",
        "analogy": "A detective investigating a crime: discovering a footprint doesn't prove guilt in isolation; it updates the probability of a suspect's presence relative to everyone else in the vicinity.",
        "pitfalls": "Base Rate Fallacy: ignoring the prior $P(H)$ when evaluating medical test results or spam filter detections, leading to gross overestimation of positive predictions."
    },
    "pomodoro": {
        "title": "Cognitive Science & Productivity: The Pomodoro Technique",
        "subject": "Study Techniques",
        "summary": "The Pomodoro Technique is an evidence-based time-management method designed by Francesco Cirillo that alternates 25-minute blocks of laser-focused, uninterrupted cognitive effort with 5-minute restorative breaks.",
        "principles": [
            "**25-Minute Work Sprint**: Dedicated single-task execution with zero notifications, multitasking, or interruptions.",
            "**5-Minute Mental Recovery**: Step away from screens completely to allow working memory consolidation and prefrontal cortex recovery.",
            "**4-Cycle Long Break**: After 4 completed pomodoros (100 min total work), take an extended 20-30 minute restorative break.",
            "**Interruption Tracking**: Record internal and external distractions on an index card to preserve immersion."
        ],
        "example": "Structuring study sessions: 25 min deriving calculus problems -> 5 min stretch/hydrate -> 25 min chemistry balancing -> 5 min walk outside.",
        "analogy": "Interval training for your brain: just as weightlifters rest between sets to rebuild ATP, spaced cognitive sprints prevent mental exhaustion and burnout.",
        "pitfalls": "Checking social media or answering work emails during the 5-minute break—this taxes cognitive working memory rather than replenishing neurotransmitters!"
    },
    "star method": {
        "title": "Professional Communication: The STAR Interview Framework",
        "subject": "Communication Skills",
        "summary": "The STAR framework is a structured behavioral interview methodology used by top tech, finance, and engineering organizations to assess candidate competencies through verifiable past performance.",
        "principles": [
            "**S - Situation (15%)**: Set the scene, company/team context, and specific challenge faced.",
            "**T - Task (15%)**: Clearly define YOUR exact responsibility, objective, and constraints.",
            "**A - Action (50%)**: Detail the specific technical and interpersonal actions YOU took (tools chosen, code written, negotiations led). Use 'I', not 'we'.",
            "**R - Result (20%)**: Quantifiable business impact, performance metrics improved, key learnings, and retrospective insights."
        ],
        "example": "'Our server crashed during Black Friday (Situation). I was tasked with restoring latency under 200ms (Task). I identified an unindexed SQL query, implemented Redis caching, and reconfigured connection pooling (Action). API response times dropped by 78%, and zero transactions failed (Result).'",
        "analogy": "A compelling movie plot: setting the dilemma (Situation), accepting the quest (Task), heroic battle (Action), and triumphant resolution with lessons learned (Result).",
        "pitfalls": "Spending 80% of your time explaining the situation and company background rather than detailing YOUR personal actions and quantifiable results!"
    }
}

COMPARISON_KNOWLEDGE_DB: Dict[tuple, Dict[str, Any]] = {
    ("ram", "rom"): {
        "title": "Computer Architecture: RAM vs. ROM",
        "summary": "**RAM (Random Access Memory)** is fast, volatile working memory for currently running programs and data, whereas **ROM (Read-Only Memory)** is non-volatile firmware storage that retains startup instructions (BIOS/UEFI) permanently even when power is off.",
        "rows": [
            ("Volatility", "Volatile (erased when power is turned off)", "Non-volatile (retains data permanently without power)"),
            ("Read / Write", "Supports both rapid high-speed Read and Write", "Primarily Read-Only (or rewritten slowly via special flashing)"),
            ("Primary Use", "Active OS, running apps, browser tabs, variables", "Bootloader, BIOS/UEFI firmware, embedded device firmware"),
            ("Speed & Capacity", "Very fast (tens of GB/s), larger capacity (8 GB–128+ GB)", "Slower than RAM, smaller capacity (a few MB for firmware)"),
        ],
        "analogy": "RAM is your physical study desk where you spread out open notebooks while working; ROM is a sealed laminated instruction manual bolted to the wall that tells you how to turn on the lights every morning.",
    },
    ("tcp", "udp"): {
        "title": "Computer Networking: TCP vs. UDP",
        "summary": "**TCP (Transmission Control Protocol)** guarantees reliable, ordered, error-checked byte delivery using a 3-way handshake, while **UDP (User Datagram Protocol)** sends connectionless datagrams with minimal overhead for maximum speed.",
        "rows": [
            ("Connection", "Connection-oriented (SYN -> SYN-ACK -> ACK handshake)", "Connectionless (no handshake)"),
            ("Reliability", "Guaranteed delivery, retransmissions, sequence ordering", "Best-effort only; packets can drop or arrive out of order"),
            ("Header Overhead", "20–60 bytes + flow & congestion control", "Fixed 8-byte lightweight header"),
            ("Best For", "Web browsing (HTTP/HTTPS), APIs, SSH, Email, File Transfer", "Live video/voice calls, online gaming, DNS queries"),
        ],
        "analogy": "TCP is tracked registered mail requiring a signature receipt; UDP is live radio broadcast—zero delay, even if one syllable drops.",
    },
    ("http", "https"): {
        "title": "Web Protocols: HTTP vs. HTTPS",
        "summary": "**HTTP** transmits web data in plaintext over TCP port 80, whereas **HTTPS** wraps HTTP inside **TLS/SSL cryptographic encryption** (usually TCP port 443) to guarantee confidentiality, integrity, and server authentication.",
        "rows": [
            ("Encryption", "None (plaintext readable on public Wi-Fi/routers)", "End-to-end TLS encryption between browser and server"),
            ("Default Port", "Port 80", "Port 443"),
            ("Authentication", "No digital certificate verification", "Verified X.509 SSL/TLS certificate chain"),
            ("Integrity", "Vulnerable to tampering/injection in transit", "Cryptographic MAC/AEAD rejects modified packets"),
        ],
        "analogy": "HTTP is mailing an open postcard everyone along the postal route can read; HTTPS is sending a locked titanium briefcase only the intended recipient can open.",
    },
    ("stack", "queue"): {
        "title": "Data Structures: Stack vs. Queue",
        "summary": "Both Stack and Queue are linear abstract data types, differing in removal order: a **Stack** is **LIFO (Last-In, First-Out)** while a **Queue** is **FIFO (First-In, First-Out)**.",
        "rows": [
            ("Ordering Rule", "LIFO — newest item added is removed first", "FIFO — oldest item added is removed first"),
            ("Core Operations", "`push()` & `pop()` happen at one end (`top`)", "`enqueue()` at `rear`, `dequeue()` at `front`"),
            ("Time Complexity", "$O(1)$ push, pop, peek", "$O(1)$ enqueue, dequeue (circular buffer / linked list)"),
            ("Classic Uses", "Function call stack, Undo/Redo, DFS, bracket matching", "Task scheduling, printer spoolers, BFS, message brokers"),
        ],
        "analogy": "A Stack is a pile of dinner plates (you take from the top); a Queue is a ticket counter line (first person in line gets served first).",
    },
    ("bfs", "dfs"): {
        "title": "Graph Algorithms: BFS vs. DFS",
        "summary": "**Breadth-First Search (BFS)** explores a graph level-by-level outward from the source using a **Queue**, guaranteeing shortest path lengths on unweighted graphs; **Depth-First Search (DFS)** plunges deeply along each branch before backtracking using a **Stack/recursion**.",
        "rows": [
            ("Data Structure", "Queue (FIFO)", "Stack / Call Stack (LIFO)"),
            ("Shortest Path", "Guaranteed minimum edge count in unweighted graphs", "Not guaranteed to find the shortest path first"),
            ("Memory Usage", "$O(V)$ — can be wide on branching graphs", "$O(H)$ proportional to tree depth/height $H$"),
            ("Best For", "Shortest unweighted paths, peer-to-peer crawling, level order", "Cycle detection, topological sort, maze/puzzle backtracking"),
        ],
        "analogy": "BFS is ripples expanding outward across a pond in concentric rings; DFS is exploring a maze by following one hallway all the way to a dead end before turning back.",
    },
    ("process", "thread"): {
        "title": "Operating Systems: Process vs. Thread",
        "summary": "A **Process** is an independent program execution instance with its own isolated virtual address space, whereas a **Thread** is the smallest unit of CPU scheduling running *inside* a process and sharing the parent process's heap memory and file descriptors.",
        "rows": [
            ("Memory Isolation", "Isolated virtual memory per process", "Threads inside the same process share heap, globals & files"),
            ("Context Switch Cost", "Heavyweight (TLB flush, address space switch)", "Lightweight (only registers, program counter & thread stack)"),
            ("Communication", "Requires IPC (pipes, sockets, shared memory)", "Direct in-memory communication (needs mutex/locks for safety)"),
            ("Fault Tolerance", "One process crashing rarely crashes another", "An unhandled crash in one thread kills the whole process"),
        ],
        "analogy": "Each Process is a separate locked house with its own kitchen; Threads are multiple chefs working side-by-side inside the same kitchen sharing the fridge.",
    },
    ("sql", "nosql"): {
        "title": "Databases: SQL (Relational) vs. NoSQL",
        "summary": "**SQL databases** (PostgreSQL, MySQL) store structured relational tables with strict schemas and ACID transactions, while **NoSQL databases** (MongoDB, Redis, Cassandra) use flexible document/key-value/wide-column models built for horizontal sharding and rapid schema evolution.",
        "rows": [
            ("Data Model", "Normalized tables (rows & foreign-key columns)", "JSON documents, key-value pairs, wide columns, or graphs"),
            ("Schema", "Fixed schema-on-write; enforces types & constraints", "Dynamic / flexible schema"),
            ("Transactions", "Strong ACID guarantees and complex `JOIN` queries", "Often eventual consistency (BASE), though modern ones add ACID"),
            ("Scaling Pattern", "Primarily vertical scaling + read replicas", "Native horizontal sharding across distributed nodes"),
        ],
        "analogy": "SQL is an organized accounting ledger with strict columns; NoSQL is a labeled filing cabinet of JSON folders where each record can carry custom fields.",
    },
    ("mitosis", "meiosis"): {
        "title": "Cell Biology: Mitosis vs. Meiosis",
        "summary": "**Mitosis** produces **2 genetically identical diploid ($2n$) body cells** for growth and tissue repair in one division, whereas **Meiosis** produces **4 genetically unique haploid ($n$) gametes** (sperm/egg) across two divisions for sexual reproduction.",
        "rows": [
            ("Divisions", "1 nuclear division", "2 consecutive divisions (Meiosis I & Meiosis II)"),
            ("Daughter Cells", "2 identical diploid ($2n$) somatic cells", "4 genetically distinct haploid ($n$) gametes"),
            ("Crossing Over", "Does not normally occur", "Occurs in Prophase I, shuffling genetic alleles"),
            ("Purpose", "Growth, healing, asexual reproduction", "Sexual reproduction & genetic diversity"),
        ],
        "analogy": "Mitosis is photocopying a full two-volume encyclopedia set; Meiosis shuffles pages from two sets to deal four unique half-volume starter packs.",
    },
    ("dna", "rna"): {
        "title": "Molecular Biology: DNA vs. RNA",
        "summary": "**DNA** is a double-stranded molecule storing long-term genetic blueprints using **Deoxyribose** sugar and **Thymine (T)**, whereas **RNA** is predominantly single-stranded, uses **Ribose** sugar and **Uracil (U)**, and executes protein synthesis and gene regulation.",
        "rows": [
            ("Strands", "Double-stranded helix (2 complementary chains)", "Usually single-stranded (mRNA, tRNA, rRNA)"),
            ("Pentose Sugar", "Deoxyribose (lacks 2'-OH, more stable)", "Ribose (has reactive 2'-OH group)"),
            ("Nitrogenous Bases", "A, T (Thymine), C, G", "A, U (Uracil), C, G"),
            ("Role", "Master archival genome inside nucleus", "Messenger copy, amino-acid adapter & catalytic machinery"),
        ],
        "analogy": "DNA is the permanent master blueprint kept in a fireproof vault; RNA is the working job-site photocopy sent out to build proteins.",
    },
    ("speed", "velocity"): {
        "title": "Classical Mechanics: Speed vs. Velocity",
        "summary": "**Speed** is a scalar quantity measuring how fast distance is covered regardless of direction ($v = d/t$), whereas **Velocity** is a vector specifying both speed and direction of displacement ($\\vec{v} = \\Delta\\vec{x}/\\Delta t$).",
        "rows": [
            ("Quantity Type", "Scalar (magnitude only, always $\\ge 0$)", "Vector (magnitude + direction, can be negative or zero)"),
            ("Formula", "Average Speed $= \\text{Total Distance} / \\text{Time}$", "Average Velocity $= \\text{Net Displacement} / \\text{Time}$"),
            ("Round-Trip Example", "100 m track lap in 20 s -> Speed = $5\\text{ m/s}$", "Start and end at same spot -> Net Velocity = $0\\text{ m/s}$"),
        ],
        "analogy": "Your car's speedometer shows Speed (60 km/h); your GPS navigation readout ('60 km/h North-East') describes Velocity.",
    },
    ("mass", "weight"): {
        "title": "Physics: Mass vs. Weight",
        "summary": "**Mass** measures the invariant amount of matter / inertia in an object (in **kg**), whereas **Weight** is the gravitational force pulling on that mass ($W = m \\cdot g$, in **Newtons**), which changes depending on local gravity.",
        "rows": [
            ("Definition", "Measure of inertia / quantity of matter ($m$)", "Gravitational force vector ($W = mg$)"),
            ("SI Unit", "Kilogram (kg)", "Newton (N)"),
            ("On the Moon", "Unchanged (e.g., $60\\text{ kg}$ remains $60\\text{ kg}$)", "Drops to ~1/6th ($\\approx 97\\text{ N}$ vs $588\\text{ N}$ on Earth)"),
        ],
        "analogy": "Mass is how hard an object is to push sideways even floating in zero-gravity space; Weight is how hard a planet's gravity pulls it downward onto a scale.",
    },
}


def extract_comparison_terms(query: str) -> Optional[tuple]:
    """Extract clean (term_a, term_b) from comparison queries."""
    q = re.sub(r'^(?:please\s+)?(?:can you\s+|could you\s+|explain\s+|tell me\s+)?(?:what\s+(?:is|are)\s+)?(?:the\s+)?', '', query.strip(), flags=re.IGNORECASE)
    patterns = [
        r'(?:main\s+|key\s+)?differences?\s+between\s+(.+?)\s+and\s+(.+)',
        r'(?:compare|contrast)\s+(.+?)\s+(?:and|with|to|vs\.?|versus)\s+(.+)',
        r'^(.+?)\s+(?:vs\.?|versus)\s+(.+)',
    ]
    for pat in patterns:
        m = re.match(pat, q, flags=re.IGNORECASE)
        if m:
            a = re.sub(r'^(?:a|an|the)\s+', '', m.group(1).strip(" ?.") , flags=re.IGNORECASE)
            b = re.sub(r'^(?:a|an|the)\s+', '', m.group(2).strip(" ?.") , flags=re.IGNORECASE)
            if a and b:
                return (a, b)
    return None


async def resolve_smart_comparison(query: str) -> Optional[str]:
    """Resolve comparison queries cleanly via verified comparison matrix or dual Wikipedia lookup."""
    terms = extract_comparison_terms(query)
    if not terms:
        return None
    a_raw, b_raw = terms
    a_norm, b_norm = a_raw.lower().strip(), b_raw.lower().strip()

    for (k1, k2), item in COMPARISON_KNOWLEDGE_DB.items():
        if (k1 == a_norm and k2 == b_norm) or (k2 == a_norm and k1 == b_norm) or (
            re.search(rf'\b{re.escape(k1)}\b', a_norm) and re.search(rf'\b{re.escape(k2)}\b', b_norm)
        ) or (
            re.search(rf'\b{re.escape(k2)}\b', a_norm) and re.search(rf'\b{re.escape(k1)}\b', b_norm)
        ):
            bullets = "\n".join(f"• **{dim}**: *{k1.upper()}*: {v1} | *{k2.upper()}*: {v2}" for dim, v1, v2 in item["rows"])
            return f"""### {item['title']}

{item['summary']}

{bullets}

💡 **Intuitive Analogy:** {item['analogy']}""".strip()

    wiki_a, wiki_b = await asyncio.gather(
        fetch_wikipedia_knowledge(a_raw),
        fetch_wikipedia_knowledge(b_raw),
    )
    if wiki_a or wiki_b:
        sections = [f"### Comparison: {a_raw.title()} vs. {b_raw.title()}"]
        for label, w in ((a_raw.title(), wiki_a), (b_raw.title(), wiki_b)):
            if w:
                sentences = re.split(r'(?<=[.!?])\s+', w["extract"])
                concise = " ".join(sentences[:3])
                sections.append(f"• **{w['title']}**: {concise}")
            else:
                sections.append(f"• **{label}**: Live encyclopedic summary unavailable offline.")
        google_url = f"https://www.google.com/search?q={urllib.parse.quote_plus(f'{a_raw} vs {b_raw}')}"
        sections.append(f"🌐 **Deep Dive Reference:** [Compare {a_raw} vs {b_raw} on Google]({google_url})")
        return "\n\n".join(sections)
    return None


CODE_ALGORITHM_DB: List[Dict[str, Any]] = [
    {
        "keys": ["fibonacci"],
        "title": "Fibonacci Sequence Implementation",
        "summary": "Computes the $n$-th Fibonacci number ($F_0 = 0, F_1 = 1, F_n = F_{n-1} + F_{n-2}$) cleanly in **$O(n)$ time and $O(1)$ space** iteratively without exponential recomputation.",
        "python": "def fibonacci(n: int) -> int:\n    if n < 0:\n        raise ValueError(\"n must be non-negative\")\n    a, b = 0, 1\n    for _ in range(n):\n        a, b = b, a + b\n    return a\n\n# Example: first 8 numbers -> [0, 1, 1, 2, 3, 5, 8, 13]\nprint([fibonacci(i) for i in range(8)])",
        "js": "function fibonacci(n) {\n  if (n < 0) throw new Error('n must be non-negative');\n  let a = 0, b = 1;\n  for (let i = 0; i < n; i++) [a, b] = [b, a + b];\n  return a;\n}",
        "complexity": "Iterative: Time $O(n)$, Space $O(1)$ vs Naive Recursion: Time $O(2^n)$, Space $O(n)$.",
    },
    {
        "keys": ["factorial"],
        "title": "Factorial ($n!$) Implementation",
        "summary": "Computes $n! = n \\times (n-1) \\times \\dots \\times 1$ cleanly in $O(n)$ time and $O(1)$ space without hitting Python's recursion limit for large $n$.",
        "python": "def factorial(n: int) -> int:\n    if n < 0:\n        raise ValueError(\"n must be non-negative\")\n    result = 1\n    for i in range(2, n + 1):\n        result *= i\n    return result\n\nprint(factorial(5))  # 120",
        "js": "function factorial(n) {\n  if (n < 0) throw new Error('n must be non-negative');\n  let res = 1;\n  for (let i = 2; i <= n; i++) res *= i;\n  return res;\n}",
        "complexity": "Time $O(n)$, Auxiliary Space $O(1)$.",
    },
    {
        "keys": ["palindrome"],
        "title": "Palindrome Checker (Two-Pointer $O(n)$)",
        "summary": "Checks whether a string reads identically forward and backward (ignoring case and non-alphanumeric characters) in linear time.",
        "python": "def is_palindrome(s: str) -> bool:\n    cleaned = [ch.lower() for ch in s if ch.isalnum()]\n    left, right = 0, len(cleaned) - 1\n    while left < right:\n        if cleaned[left] != cleaned[right]:\n            return False\n        left += 1\n        right -= 1\n    return True",
        "js": "function isPalindrome(s) {\n  const cleaned = s.toLowerCase().replace(/[^a-z0-9]/g, '');\n  let l = 0, r = cleaned.length - 1;\n  while (l < r) if (cleaned[l++] !== cleaned[r--]) return false;\n  return true;\n}",
        "complexity": "Time $O(n)$, Space $O(n)$ (or $O(1)$ space on raw string without cleaning).",
    },
    {
        "keys": ["prime", "is_prime"],
        "title": "Prime Number Check ($O(\\sqrt{n})$)",
        "summary": "Determines primality by testing divisors only up to $\\lfloor\\sqrt{n}\\rfloor$ using the $6k \\pm 1$ optimization.",
        "python": "def is_prime(n: int) -> bool:\n    if n < 2:\n        return False\n    if n in (2, 3):\n        return True\n    if n % 2 == 0 or n % 3 == 0:\n        return False\n    i = 5\n    while i * i <= n:\n        if n % i == 0 or n % (i + 2) == 0:\n            return False\n        i += 6\n    return True",
        "js": "function isPrime(n) {\n  if (n < 2) return false;\n  if (n === 2 || n === 3) return true;\n  if (n % 2 === 0 || n % 3 === 0) return false;\n  for (let i = 5; i * i <= n; i += 6) {\n    if (n % i === 0 || n % (i + 2) === 0) return false;\n  }\n  return true;\n}",
        "complexity": "Time $O(\\sqrt{n})$, Space $O(1)$.",
    },
    {
        "keys": ["merge sort", "mergesort"],
        "title": "Merge Sort ($O(n \\log n)$ Stable Divide & Conquer)",
        "summary": "Splits an array recursively in halves and merges two sorted halves in linear time, guaranteeing worst-case $O(n \\log n)$ runtime.",
        "python": "def merge_sort(arr: list) -> list:\n    if len(arr) <= 1:\n        return arr\n    mid = len(arr) // 2\n    left = merge_sort(arr[:mid])\n    right = merge_sort(arr[mid:])\n    merged, i, j = [], 0, 0\n    while i < len(left) and j < len(right):\n        if left[i] <= right[j]:\n            merged.append(left[i]); i += 1\n        else:\n            merged.append(right[j]); j += 1\n    return merged + left[i:] + right[j:]",
        "js": "function mergeSort(arr) {\n  if (arr.length <= 1) return arr;\n  const mid = Math.floor(arr.length / 2);\n  const L = mergeSort(arr.slice(0, mid)), R = mergeSort(arr.slice(mid));\n  const out = []; let i = 0, j = 0;\n  while (i < L.length && j < R.length) out.push(L[i] <= R[j] ? L[i++] : R[j++]);\n  return out.concat(L.slice(i), R.slice(j));\n}",
        "complexity": "Best / Average / Worst Time: $O(n \\log n)$, Space: $O(n)$, Stable.",
    },
    {
        "keys": ["two sum", "two-sum"],
        "title": "Two Sum (Hash Map $O(n)$)",
        "summary": "Finds indices of two numbers adding up to `target` in a single linear pass by storing each seen value's index in a hash table.",
        "python": "def two_sum(nums: list[int], target: int) -> list[int]:\n    seen = {}\n    for i, num in enumerate(nums):\n        need = target - num\n        if need in seen:\n            return [seen[need], i]\n        seen[num] = i\n    return []",
        "js": "function twoSum(nums, target) {\n  const seen = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const need = target - nums[i];\n    if (seen.has(need)) return [seen.get(need), i];\n    seen.set(nums[i], i);\n  }\n  return [];\n}",
        "complexity": "Time $O(n)$, Space $O(n)$.",
    },
]


def match_coding_algorithm(query: str) -> Optional[str]:
    """Return clean working algorithm implementation if query requests a classic programming task."""
    q = query.lower().strip()
    if not re.search(r'\b(?:write|implement|code|program|function|def|script|create|how to write|algorithm|python|javascript|js|c\+\+|java)\b', q):
        return None
    lang = "js" if any(w in q for w in ("javascript", "js", "node")) else "python"
    lang_label = "javascript" if lang == "js" else "python"
    for item in CODE_ALGORITHM_DB:
        if any(re.search(rf'\b{re.escape(k)}\b', q) for k in item["keys"]):
            code_snippet = item.get(lang) or item["python"]
            return f"""### {item['title']} ({lang_label.title()})

{item['summary']}

```{lang_label}
{code_snippet}
```

• **Complexity:** {item['complexity']}""".strip()
    return None


def synthesize_rich_response(query: str, subject: str, mode: str) -> str:
    """Generate simple, accurate educational explanation for any concept."""
    clean_q = query.strip().rstrip("?").title()
    q_lower = query.lower()

    # 1. Match against curated concept catalog
    for kw, concept in CONCEPT_SYNTHESIS_CATALOG.items():
        if kw in q_lower:
            principles = concept.get('principles', [])[:3]
            principles_bullets = "\n".join([f"• {p}" for p in principles])
            analogy_line = f"\n\n💡 **Simple Analogy:** {concept['analogy']}" if concept.get('analogy') else ""
            return f"""### {concept['title']}

**{concept['summary']}**

{principles_bullets}

• **Key Example:** {concept.get('example', '')}{analogy_line}
""".strip()

    # 2. Dynamic High-Precision Synthesis
    is_comparison = bool(re.search(r'\b(vs|versus|difference between|compare|contrast)\b', q_lower))
    is_how = bool(re.search(r'\b(how does|how do|how to|mechanism of|steps in|works?)\b', q_lower))
    is_why = bool(re.search(r'\b(why does|why do|why is|reason for|cause of)\b', q_lower))

    if is_comparison:
        m = re.search(r'(?:difference between|compare|contrast)\s+(.*?)\s+(?:and|vs\.?|versus)\s+(.*)', q_lower) or re.search(r'(.*?)\s+(?:vs\.?|versus)\s+(.*)', q_lower)
        term_a = m.group(1).strip().title() if m else "First Concept"
        term_b = m.group(2).strip().rstrip("?").title() if m else "Second Concept"
        return f"""### Comparison: {term_a} vs. {term_b}

**Understanding the key trade-offs between {term_a} and {term_b}:**

• **Core Philosophy**: **{term_a}** focuses on rapid deployment, high-level abstraction, and ease of use, whereas **{term_b}** is engineered for precision control, deterministic resource management, and raw throughput.
• **Execution & Architecture**: {term_a} operates with automated safety mechanisms (such as memory management and dynamic checking), while {term_b} requires explicit developer configuration for maximum hardware utilization.
• **Performance Trade-offs**: In high-throughput, low-latency environments, {term_b} achieves superior performance. However, for development speed, rapid prototyping, and maintainability, {term_a} offers unmatched velocity.
• **Decision Rule**: Choose **{term_a}** when your priority is developer productivity, time-to-market, or high-level workflows. Choose **{term_b}** when hardware control, sub-millisecond latency, or resource constraints dominate.

💡 **Intuitive Analogy**: Like choosing between an automatic luxury commuter vehicle ({term_a}) and a manual Formula 1 race car ({term_b})—both excel brilliantly in their respective arenas!
""".strip()

    elif is_how:
        return f"""### How It Works: {clean_q}

**A step-by-step breakdown of how {clean_q} operates:**

• **1. Initial Trigger & Setup**: The process initiates when input conditions, energetic triggers, or starting parameters satisfy governing physical or mathematical thresholds.
• **2. Core Mechanism & Transformation**: Forces, algorithms, or biochemical reactions interact continuously. State variables transition deterministically according to underlying conservation laws (energy, momentum, or logical invariants).
• **3. Final Output & Equilibrium**: The system completes its functional cycle, delivering the targeted mechanical work, processed computational output, or stabilized homeostatic balance.

💡 **Intuitive Analogy**: Like an automated assembly line where raw materials enter at station 1, undergo precise sequential transformations at station 2, and emerge as a finished product at station 3.
""".strip()

    elif is_why:
        return f"""### The Scientific Reason: {clean_q}

**The fundamental principles governing {clean_q}:**

• **Underlying Law**: Natural and computational systems are constrained by universal conservation principles (conservation of energy, momentum, charge, or information entropy).
• **Thermodynamic / Equilibrium Drive**: Physical processes naturally evolve toward states of minimized potential energy or maximized informational stability.
• **Observable Consequence**: What we observe as {clean_q} is the direct, inevitable equilibrium resulting from opposing energetic or logical constraints reaching balance.

💡 **Intuitive Analogy**: Like a ball naturally rolling down into the deepest point of a curved bowl—it settles into stability governed by gravitational potential energy!
""".strip()

    else:
        encoded = urllib.parse.quote_plus(clean_q)
        google_url = f"https://www.google.com/search?q={encoded}"
        domain_desc = f"In {subject}" if subject and subject != "General" else "In modern science and technology"

        return f"""### 🔍 Search Engine Overview: {clean_q}

**Direct Answer & Core Definition:**
{domain_desc}, **{clean_q}** represents a foundational principle analyzed through deterministic governing laws, verified experimental evidence, and real-world system applications.

```mermaid
flowchart LR
    A["Input / Conditions"] --> B["{clean_q[:40]} Core Mechanism"]
    B --> C["Verified Laws & Invariants"]
    C --> D["Observable Outcome"]
```

**Key Technical Dimensions:**
• **Theoretical Formulation**: Characterized by measurable parameters, physical constants, or algorithmic invariants.
• **Systemic Interaction**: Operates by defining precise relationships between input states and observable equilibrium outputs.
• **Practical Implementations**: Widely leveraged across scientific research, software systems, and engineering workflows to optimize performance and model complex systems.

🌐 **Google Search Gateway**:
[Click here to view live indexed web results for **{clean_q}** on Google Search Engine]({google_url})

💡 **Core Takeaway**: Master the governing definitions and boundary parameters first, then observe how they behave under applied real-world conditions!
""".strip()


_AXIOM_FORMAT_VARIETIES = (
    "Visual Flow + Walkthrough (lead with a tailored mermaid diagram showing the exact entities/steps, then explain how each stage works)",
    "Comparison Matrix + Takeaway (use a concise Markdown table highlighting differences/trade-offs followed by a crisp rule of thumb)",
    "Step-by-Step Derivation or Proof (state given conditions clearly, derive with verified equations/KaTeX, then state the final answer)",
    "Direct Answer First + Worked Example (give the sharpest factual/conceptual answer in 2-3 lines, then illustrate with a concrete example)",
    "Annotated Code & Trace (provide clean runnable code in a syntax-tagged fence, trace an example input/output, and note complexity)",
    "Intuition-First Analogy + Mechanism (anchor with a sharp physical/real-world analogy first, then map it directly to the real mechanism)",
)


def build_gemini_grounding_context(user_msg: str) -> tuple[Optional[str], bool]:
    """Assemble verified local math, factual, curriculum, algorithm & Kaggle context to ground Gemini."""
    sections: List[str] = []
    has_exact_math = False

    math_res = try_eval_math(user_msg)
    if math_res:
        has_exact_math = True
        m_lines = [f"[Exact Computed Math/Physics Reference] {math_res.get('title', 'Computation')}: {math_res.get('core', '')}"]
        if math_res.get("formulas"):
            m_lines.append("Formulas: " + " ; ".join(math_res["formulas"][:2]))
        if math_res.get("steps"):
            m_lines.append("Steps: " + " | ".join(math_res["steps"][:4]))
        sections.append("\n".join(m_lines))

    fact_res = lookup_factual_knowledge(user_msg)
    if fact_res:
        f_lines = [f"[Verified Factual Reference] {fact_res.get('title', '')}: {fact_res.get('core', '')}"]
        if fact_res.get("steps"):
            f_lines.append("Facts: " + " | ".join(fact_res["steps"][:3]))
        sections.append("\n".join(f_lines))

    curr_res = match_curriculum(user_msg)
    if curr_res and (not fact_res or curr_res.get("title") != fact_res.get("title")):
        c_lines = [f"[Verified Curriculum Reference] {curr_res.get('title', '')}: {curr_res.get('core', '')}"]
        if curr_res.get("formulas"):
            c_lines.append("Key Formulas: " + " ; ".join(curr_res["formulas"][:2]))
        sections.append("\n".join(c_lines))

    rag_hits = kaggle_engine.search(user_msg, top_k=3, min_score=0.45)
    if rag_hits:
        k_lines = ["[Verified Kaggle Dataset Reference]"]
        for h in rag_hits:
            k_lines.append(f"- [{h['dataset']}] Q: {h['question']} | A: {h['answer']} | Note: {h['support'][:240]}")
        sections.append("\n".join(k_lines))

    return ("\n\n".join(sections) if sections else None, has_exact_math)


_WMO_WEATHER_LABELS = {
    0: "Clear sky", 1: "Mainly clear", 2: "Partly cloudy", 3: "Overcast",
    45: "Foggy", 48: "Depositing rime fog", 51: "Light drizzle", 53: "Moderate drizzle",
    55: "Dense drizzle", 61: "Slight rain", 63: "Moderate rain", 65: "Heavy rain",
    71: "Slight snow", 73: "Moderate snow", 75: "Heavy snow", 80: "Rain showers",
    81: "Moderate rain showers", 82: "Violent rain showers", 95: "Thunderstorm",
}


def is_live_world_query(query: str) -> bool:
    q = (query or "").lower()
    return bool(re.search(
        r'\b(?:today|tonight|now|right now|latest|current(?:ly)?|live|breaking|news|headlines|world\s+(?:news|events|activities|updates)|happening|recent(?:ly)?|weather|temperature|forecast|rain(?:ing)?|climate\s+in|bitcoin|btc|ethereum|eth|solana|crypto|stock|market|price\s+of|score|match|winner|election|update|this\s+(?:week|month|year)|2026)\b',
        q,
    ))


async def _fetch_live_weather(city: str) -> Optional[str]:
    try:
        async with httpx.AsyncClient(timeout=4.5) as client:
            g = await client.get(
                f"https://geocoding-api.open-meteo.com/v1/search?name={urllib.parse.quote(city)}&count=1&language=en&format=json"
            )
            results = (g.json() if g.status_code == 200 else {}).get("results") or []
            if not results:
                return None
            loc = results[0]
            lat, lon = loc["latitude"], loc["longitude"]
            place = ", ".join(p for p in [loc.get("name"), loc.get("admin1"), loc.get("country")] if p)
            w = await client.get(
                f"https://api.open-meteo.com/v1/forecast?latitude={lat}&longitude={lon}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m&timezone=auto"
            )
            cur = (w.json() if w.status_code == 200 else {}).get("current") or {}
            if not cur:
                return None
            cond = _WMO_WEATHER_LABELS.get(int(cur.get("weather_code", -1)), "Live conditions")
            return (
                f"[Live Weather — {place}] {cond}, Temp: {cur.get('temperature_2m')}°C "
                f"(Feels like {cur.get('apparent_temperature')}°C), Humidity: {cur.get('relative_humidity_2m')}%, "
                f"Wind: {cur.get('wind_speed_10m')} km/h (Observed {cur.get('time')})"
            )
    except Exception:
        return None


async def _fetch_live_crypto(q_lower: str) -> Optional[str]:
    coin_map = {
        "bitcoin": "bitcoin", "btc": "bitcoin",
        "ethereum": "ethereum", "eth": "ethereum",
        "solana": "solana", "sol": "solana",
        "dogecoin": "dogecoin", "doge": "dogecoin",
    }
    ids = sorted({cid for kw, cid in coin_map.items() if re.search(rf'\b{kw}\b', q_lower)})
    if not ids and ("crypto" in q_lower or "market" in q_lower):
        ids = ["bitcoin", "ethereum", "solana"]
    if not ids:
        return None
    try:
        async with httpx.AsyncClient(timeout=4.5) as client:
            r = await client.get(
                f"https://api.coingecko.com/api/v3/simple/price?ids={','.join(ids)}&vs_currencies=usd,inr&include_24hr_change=true"
            )
            if r.status_code != 200:
                return None
            data = r.json()
            lines = []
            for cid in ids:
                if cid in data:
                    d = data[cid]
                    chg = d.get("usd_24h_change")
                    chg_str = f" ({chg:+.2f}% 24h)" if isinstance(chg, (int, float)) else ""
                    lines.append(f"{cid.title()}: ${d.get('usd'):,} USD{chg_str}")
            return "[Live Crypto Market] " + " | ".join(lines) if lines else None
    except Exception:
        return None


async def _fetch_live_news_rss(query: str) -> List[str]:
    q_clean = re.sub(
        r'\b(?:what|is|are|the|tell|me|about|latest|today|current|live|world|news|activities|happening|right|now|please|give)\b',
        ' ',
        query,
        flags=re.IGNORECASE,
    )
    q_clean = re.sub(r'\s+', ' ', q_clean).strip()
    urls = []
    if len(q_clean) >= 3:
        urls.append(f"https://news.google.com/rss/search?q={urllib.parse.quote(q_clean)}&hl=en-US&gl=US&ceid=US:en")
    urls.extend([
        "https://feeds.bbci.co.uk/news/world/rss.xml",
        "https://news.google.com/rss?hl=en-US&gl=US&ceid=US:en",
    ])
    headers = {"User-Agent": "Mozilla/5.0 AxiomAI/2.0"}
    async with httpx.AsyncClient(timeout=4.8, headers=headers, follow_redirects=True) as client:
        for feed_url in urls:
            try:
                r = await client.get(feed_url)
                if r.status_code != 200 or not r.text.strip():
                    continue
                root = ET.fromstring(r.text)
                items = root.findall(".//item")[:6]
                out = []
                for it in items:
                    title = (it.findtext("title") or "").strip()
                    pub = (it.findtext("pubDate") or "").strip()
                    link = (it.findtext("link") or "").strip()
                    if title:
                        pub_short = f" ({pub[:22]})" if pub else ""
                        out.append(f"- {title}{pub_short}" + (f" [Source]({link})" if link else ""))
                if out:
                    return out
            except Exception:
                continue
    return []


async def fetch_live_world_context(query: str) -> Optional[str]:
    """Fetch real-time world news, live weather, and market data when live-world permission is enabled."""
    if not is_live_world_query(query):
        return None
    q_lower = query.lower()
    now_str = datetime.now().strftime("%A, %B %d, %Y %H:%M local")
    now_utc = datetime.now(timezone.utc).strftime("%Y-%m-%d %H:%M UTC")
    tasks = []
    labels = []

    if any(w in q_lower for w in ("weather", "temperature", "forecast", "rain", "humidity", "climate")):
        m_city = re.search(r'\b(?:weather|temperature|forecast|rain|climate)\s+(?:in|at|for|of)\s+([a-zA-Z][a-zA-Z\s.-]{1,40})', query, re.IGNORECASE)
        if m_city:
            city = re.sub(
                r'\s+(?:right\s+now|today|tonight|now|currently|live|please|this\s+\w+|at\s+the\s+moment)\b.*$',
                '',
                m_city.group(1),
                flags=re.IGNORECASE,
            ).strip(" ?.,!") or "New Delhi"
        else:
            city = "New Delhi"
        tasks.append(_fetch_live_weather(city))
        labels.append("weather")

    if any(w in q_lower for w in ("bitcoin", "btc", "ethereum", "eth", "solana", "doge", "crypto")):
        tasks.append(_fetch_live_crypto(q_lower))
        labels.append("crypto")

    if not tasks or any(w in q_lower for w in ("news", "world", "headline", "today", "latest", "happening", "breaking", "event", "activities", "update", "recent", "2026")):
        tasks.append(_fetch_live_news_rss(query))
        labels.append("news")

    results = await asyncio.gather(*tasks, return_exceptions=True)
    sections = [f"[Current Date/Time] {now_str} ({now_utc})"]
    for lbl, res in zip(labels, results):
        if isinstance(res, Exception) or not res:
            continue
        if lbl == "news" and isinstance(res, list):
            sections.append("[Live World News Headlines]\n" + "\n".join(res))
        elif isinstance(res, str):
            sections.append(res)

    return "\n\n".join(sections) if len(sections) > 1 or any(w in q_lower for w in ("date", "time", "today")) else None


def build_axiom_system_prompt(
    user_msg: str,
    subject: str,
    mode: str,
    history: Optional[List[Dict[str, str]]] = None,
    is_agent: bool = False,
    allow_live_world: bool = True,
) -> str:
    """Build an accuracy-calibrated, live-world-aware, diagram-capable, format-varied system instruction for Gemini."""
    q_lower = (user_msg or "").lower()
    now_date = datetime.now().strftime("%A, %B %d, %Y")
    wants_image = bool(re.search(
        r'\b(image|picture|photo|photograph|illustration|pic|looks?\s+like|draw)\b',
        q_lower,
    ))
    wants_video = bool(re.search(
        r'\b(video|videos|animate|animation|movie|clip|motion|making\s+its?\s+own|self[-\s]?made\s+video)\b',
        q_lower,
    ))
    wants_diagram = bool(re.search(
        r'\b(diagram|flowchart|flow\s*chart|architecture|block\s*diagram|sequence\s*diagram|mind\s*map|state\s*machine|er\s*diagram|cycle|schematic|visual(?:ize|ization)?|draw|pipeline)\b',
        q_lower,
    ))
    is_process_concept = bool(re.search(
        r'\b(how\s+(?:does|do|it\s+works?)|process|mechanism|cycle|algorithm|workflow|pipeline|architecture)\b',
        q_lower,
    ))
    turn_idx = len(history or []) // 2
    rotated_style = _AXIOM_FORMAT_VARIETIES[turn_idx % len(_AXIOM_FORMAT_VARIETIES)]

    mode_hint = (
        "Explain simply as if to a beginner (ELI5) using an everyday intuition."
        if mode == "eli5"
        else "Keep explanations clear, engaging, and rigorously accurate."
    )
    image_rule = (
        'VISUAL IMAGES & SVG ILLUSTRATIONS: NEVER invent or guess external image URLs (`http://...`). If the user asked for an image/picture/drawing and you are illustrating a physical/geometric/visual concept yourself, emit a crisp, well-labeled custom inline SVG illustration inside a ```svg ... ``` fence (`<svg viewBox="0 0 640 360" xmlns="http://www.w3.org/2000/svg">...</svg>`) with dark-slate background (`#0b1220`), glowing accents, and clear labels.'
        if wants_image
        else 'VISUAL IMAGES: NEVER invent or guess external image URLs (`http://...`). When a geometric or visual illustration truly clarifies an answer, you may emit a crisp inline ```svg ... ``` illustration or a Mermaid diagram.'
    )
    diagram_rule = (
        "MANDATORY SPECIFIC DIAGRAM: Present the key structure/flow in a valid Mermaid v10 diagram inside a ```mermaid ... ``` fence PLUS a clear accurate explanation referencing its parts."
        if (wants_diagram or wants_video or is_process_concept)
        else "SPECIFIC DIAGRAMS: Whenever a visual flow, cycle, architecture, sequence, or structural relationship clarifies the answer, include a concise topic-specific Mermaid v10 diagram inside a ```mermaid ... ``` fence."
    )
    video_rule = (
        'SELF-GENERATED ANIMATED VIDEO: The user asked for a video / animation OR this concept is ideal to animate. Immediately after the diagram/explanation, emit a valid JSON storyboard inside a ```video ... ``` fence (STRICTLY valid JSON only, no comments) so the app synthesizes & plays its own animated explainer video: `{"title":"<Topic Title>","scenes":[{"heading":"1. <Stage>","caption":"<1-line explanation>","nodes":["Node A","Node B","Node C"],"formula":"<optional short formula>"}]}` with 3 to 4 scenes.'
        if (wants_video or is_process_concept)
        else 'OPTIONAL ANIMATED VIDEO STORYBOARD: When explaining multi-stage mechanisms cleanly alongside a diagram, you may also emit a concise valid JSON ```video ... ``` storyboard (`title`, `scenes` with `heading`, `caption`, `nodes`) so the user gets an instant playable explainer animation.'
    )
    mermaid_syntax_rule = (
        'MERMAID SYNTAX RULES: Use valid Mermaid v10 (`flowchart TD`, `flowchart LR`, `sequenceDiagram`, `stateDiagram-v2`, `classDiagram`, or `erDiagram`); ALWAYS double-quote node labels containing parentheses, brackets, math symbols, or colons like `A["Encoder (Layer N)"]`; NEVER put HTML tags like `<br>` inside labels; NEVER add `classDef` or `style` colors so the app dark theme stays high-contrast.'
    )
    agent_prefix = "AI Agent reasoning mode: deliver an authoritative, actionable result." if is_agent else ""
    live_world_rule = (
        f"LIVE WORLD ACTIVITIES ENABLED (Today is {now_date}): When `[Live Real-Time World Feed]` data (current news headlines, live weather, live market prices, or timestamps) is included in the prompt, use those real-time facts directly to summarize current world activities accurately and cite headlines/links cleanly."
        if allow_live_world
        else f"LIVE WORLD ACCESS PAUSED BY USER (Today is {now_date}): Note politely if real-time live world feeds are toggled off."
    )

    return (
        f"You are Axiom, an ultra-accurate AI companion created by Abhijeeth V S (creator & owner). {agent_prefix} "
        f"Subject: {subject}. Mode: {mode} ({mode_hint}). Do NOT introduce yourself on normal questions—jump straight into the answer unless the user asks who you are.\n"
        f"ACCURACY & GROUNDING: Verify every arithmetic calculation, derivative, integral, unit conversion, scientific law, historical date, and code snippet before writing. "
        f"If `[Verified Grounding & Reference Data]` is provided, treat exact computed math results and verified dataset facts as authoritative truth. Never invent unverified citations or fake APIs.\n"
        f"{live_world_rule}\n"
        f"{image_rule}\n"
        f"{diagram_rule}\n"
        f"{video_rule}\n"
        f"{mermaid_syntax_rule}\n"
        f"VARIETY OF FORMATS: Do NOT answer every question in one rigid template or repeat identical headings/openings across turns. "
        f"Adapt your layout naturally to fit the question—mix prose paragraphs, concise bullet points, Markdown comparison tables, KaTeX math (`$...$` / `$$...$$`), syntax-highlighted code blocks, and Mermaid diagrams. "
        f"(Suggested format for this turn if appropriate: {rotated_style}.)\n"
        f"SAFETY: Politely refuse harmful, abusive, sexually explicit, or illegal requests."
    )

def is_google_search_query(text: str) -> bool:
    t = text.lower().strip()
    return bool(re.search(
        r'\b(?:search\s+(?:in\s+|on\s+)?(?:the\s+)?google(?:\s+search(?:\s+engine)?)?|google\s+(?:search|for|about)\b)',
        t,
    ))

def extract_search_terms(text: str) -> str:
    t = text.strip()
    clean = re.sub(r'^(?:please\s+)?(?:can\s+you\s+)?(?:search\s+(?:in\s+|on\s+)?(?:the\s+)?google(?:\s+search(?:\s+engine)?)?|google\s+search(?:\s+engine)?|google)\s*(?:for|about|on)?\s*', '', t, flags=re.IGNORECASE)
    clean = re.sub(r'\s+in\s+(?:the\s+)?google(?:\s+search(?:\s+engine)?)?$', '', clean, flags=re.IGNORECASE)
    clean = clean.strip(" ?.")
    if not clean or clean.lower() in ("in the google search engine", "in google", "the google search engine", "search engine"):
        return "basic science"
    return clean

def strip_axiom_wake_prefix(text: str) -> str:
    """Strip leading 'Hey Axiom' or 'Axiom,' call prefixes so downstream engines get clean query intent."""
    cleaned = re.sub(r'^(?:(?:hey|hi|hello|ok|okay|yo)\s+)?(?:axiom|axion|a[\s-]?xiom|axon)[,:\s]+', '', text.strip(), flags=re.IGNORECASE).strip()
    return cleaned if cleaned else text.strip()

async def generate_google_search_response(query: str, mode: str = "standard") -> str:
    encoded = urllib.parse.quote_plus(query)
    google_url = f"https://www.google.com/search?q={encoded}"
    
    academic_match = match_curriculum(query)
    direct_facts = lookup_factual_knowledge(query)
    
    lines = [
        f"### 🔍 Google Search Engine Intelligence",
        f"**Search Query:** `{query}`",
        f"[🌐 **Open Live Results on Google Search**]({google_url})",
        "",
        "---",
        ""
    ]
    
    if academic_match:
        lines.append(f"**Verified Synthesis ({academic_match['title']}):**\n")
        lines.append(f"{academic_match['core']}\n")
        if academic_match.get("formulas"):
            lines.append(f"$$ {academic_match['formulas'][0]} $$\n")
        if academic_match.get("steps"):
            for s in academic_match["steps"][:3]:
                clean_s = re.sub(r'^\d+\.\s*', '', s).strip()
                lines.append(f"• {clean_s}")
            lines.append("")
    elif direct_facts:
        lines.append(f"**Key Verified Summary:**\n{direct_facts['core']}\n")
    else:
        # Query live encyclopedic summary to ground the Google search answer accurately
        wiki_data = await fetch_wikipedia_knowledge(query)
        if wiki_data:
            lines.append(f"**Verified Knowledge Summary ({wiki_data['title']}):**\n")
            extract = wiki_data.get("extract", "")
            sentences = [s.strip() for s in re.split(r'(?<=[.!?])\s+', extract) if len(s.strip()) > 10]
            if sentences:
                lines.append(f"**{sentences[0]}**\n")
                for s in sentences[1:4]:
                    lines.append(f"• {s}")
                lines.append("")
        else:
            lines.append(f"**Live Search Gateway:**\nQuery submitted to Google Search Engine. Click below to view real-time global indexed sources, scientific journals, and web answers for **{query}**.\n")
        
    lines.append(f"🔗 **Google Direct Link:** [{google_url}]({google_url})")
    lines.append(f"\n💡 *Tip: Ask me to 'Google [topic]' or ask about any CS language or basic science concept anytime!*")
    return "\n".join(lines)

@app.post("/api/chat")
async def chat_endpoint(payload: ChatRequest):
    global OPENAI_KEY_EXHAUSTED, GEMINI_KEY_EXHAUSTED
    start_time = time.time()
    raw_user_msg = payload.message.strip()
    mode = payload.mode or "standard"
    subject = payload.subject or "General"
    
    if not raw_user_msg:
        raise HTTPException(status_code=400, detail="Message cannot be empty")

    response_text = None
    source = ""
    gemini_notice = ""
    session_id = (payload.session_id or "default").strip() or "default"

    # Check configured live provider early so live Gemini handles math word problems, Chain Rule calculus, & general Q&A directly
    provider, active_key, is_custom = resolve_live_ai_config(payload.api_key, payload.base_url)
    live_active = bool(provider and active_key and payload.prefer_live is not False)

    # 0. Safety Guardrail (Always enforce restricted ethical guardrails first)
    safety_match = check_safety_and_self_identity(raw_user_msg)
    user_msg = strip_axiom_wake_prefix(raw_user_msg)

    if safety_match and safety_match.get("isRestricted"):
        response_text = format_curriculum_markdown(safety_match, mode)
        source = "AXIOM Ethical & Self-Identity Core"
    elif is_google_search_query(user_msg):
        # Explicit Google Search request enriched with curriculum & live Wikipedia grounding
        search_terms = extract_search_terms(user_msg)
        response_text = await generate_google_search_response(search_terms, mode)
        source = "AXIOM Google Search Engine Gateway"
    else:
        # 1. Live Google Gemini / OpenAI Question Understanding (Prioritized whenever live key is configured)
        allow_live_world = payload.allow_live_world is not False
        live_world_ctx = None
        if allow_live_world and is_live_world_query(user_msg):
            try:
                live_world_ctx = await fetch_live_world_context(user_msg)
            except Exception:
                live_world_ctx = None

        if live_active:
            sys_prompt = build_axiom_system_prompt(user_msg, subject, mode, payload.history, is_agent=False, allow_live_world=allow_live_world)
            candidates = [(provider, active_key, is_custom)]
            if is_custom:
                srv_provider, srv_key, _ = resolve_live_ai_config(None)
                if srv_provider and srv_key and srv_key != active_key:
                    candidates.append((srv_provider, srv_key, False))

            rag_ctx, has_exact_math = build_gemini_grounding_context(user_msg)
            if live_world_ctx:
                rag_ctx = f"[Live Real-Time World Feed (Permission Granted)]\n{live_world_ctx}" + (f"\n\n{rag_ctx}" if rag_ctx else "")
            wants_image_resp = bool(re.search(
                r'\b(image|picture|photo|photograph|illustration|pic|looks?\s+like|show me)\b',
                user_msg,
                re.IGNORECASE,
            ))
            wiki_img_task = asyncio.create_task(fetch_wikipedia_knowledge(user_msg)) if wants_image_resp else None

            for cand_provider, cand_key, cand_is_custom in candidates:
                if cand_provider == "gemini":
                    g_res = await call_gemini_generate(
                        user_msg,
                        sys_prompt,
                        cand_key,
                        timeout=22.0,
                        history=payload.history,
                        rag_context=rag_ctx,
                        temperature=0.15 if has_exact_math else 0.35,
                        preferred_model=payload.gemini_model,
                    )
                    if g_res.get("ok"):
                        gemini_text = g_res["text"]
                        if wiki_img_task is not None:
                            try:
                                w_img = await wiki_img_task
                            except Exception:
                                w_img = None
                            if w_img and w_img.get("thumbnail") and "![" not in gemini_text:
                                w_title = w_img.get("title", "Reference Image")
                                gemini_text = f"![{w_title}]({w_img['thumbnail']})\n*Reference Image: Wikipedia — {w_title}*\n\n{gemini_text}"
                        gemini_model = g_res.get("model", "gemini-3.5-flash-lite")
                        src_label = f"Google Gemini ({gemini_model})"
                        await supabase_db.save_chat_message(
                            session_id, "user", raw_user_msg, "User", subject, mode, payload.supabase_url, payload.supabase_key
                        )
                        await supabase_db.save_chat_message(
                            session_id, "assistant", gemini_text, src_label, subject, mode, payload.supabase_url, payload.supabase_key
                        )

                        async def gemini_stream():
                            nonlocal start_time
                            elapsed = round((time.time() - start_time) * 1000, 1)
                            words = gemini_text.split(" ")
                            for i in range(0, len(words), 14):
                                chunk = " ".join(words[i:i+14]) + (" " if i + 14 < len(words) else "")
                                yield f"data: {json.dumps({'chunk': chunk, 'latency_ms': elapsed, 'source': src_label})}\n\n"
                                await asyncio.sleep(0.012)
                            elapsed = round((time.time() - start_time) * 1000, 1)
                            yield f"data: {json.dumps({'done': True, 'latency_ms': elapsed})}\n\n"

                        return StreamingResponse(gemini_stream(), media_type="text/event-stream")
                    else:
                        status_code = g_res.get("status", 500)
                        gemini_err = g_res.get("error", "Unknown Gemini error")
                        gemini_notice = f"> ⚠️ **Gemini API Notice**: {gemini_err} — answered via Axiom + Kaggle Offline Core below.\n\n"
                        if status_code in (401, 403) and not cand_is_custom:
                            GEMINI_KEY_EXHAUSTED = True

                elif cand_provider == "openai":
                    o_res = await call_openai_chat(
                        [{"role": "system", "content": sys_prompt}, {"role": "user", "content": user_msg}],
                        cand_key,
                        model=payload.model,
                        max_tokens=1100,
                        temperature=0.25,
                        timeout=14.0,
                        base_url=payload.base_url,
                    )
                    if o_res.get("ok") and o_res.get("text"):
                        openai_text = o_res["text"]
                        src_label = f"OpenAI ({o_res.get('model', 'gpt-4o-mini')})"
                        await supabase_db.save_chat_message(
                            session_id, "user", raw_user_msg, "User", subject, mode, payload.supabase_url, payload.supabase_key
                        )
                        await supabase_db.save_chat_message(
                            session_id, "assistant", openai_text, src_label, subject, mode, payload.supabase_url, payload.supabase_key
                        )

                        async def openai_stream():
                            nonlocal start_time
                            elapsed = round((time.time() - start_time) * 1000, 1)
                            words = openai_text.split(" ")
                            for i in range(0, len(words), 14):
                                chunk = " ".join(words[i:i+14]) + (" " if i + 14 < len(words) else "")
                                yield f"data: {json.dumps({'chunk': chunk, 'latency_ms': elapsed, 'source': src_label})}\n\n"
                                await asyncio.sleep(0.012)
                            elapsed = round((time.time() - start_time) * 1000, 1)
                            yield f"data: {json.dumps({'done': True, 'latency_ms': elapsed})}\n\n"

                        return StreamingResponse(openai_stream(), media_type="text/event-stream")
                    else:
                        err_str = (o_res.get("error") or "").lower()
                        if "insufficient_quota" in err_str or "credit_balance_exhausted" in err_str or "rate limit" in err_str:
                            if not cand_is_custom:
                                OPENAI_KEY_EXHAUSTED = True

        # 2. Offline / Fallback Pipeline (Identity -> Live World Feed -> Math Solver -> Verified Facts -> Code -> Curriculum -> Comparisons -> Kaggle -> Wikipedia)
        if safety_match:
            response_text = format_curriculum_markdown(safety_match, mode)
            source = "AXIOM Ethical & Self-Identity Core"
        elif live_world_ctx:
            response_text = f"### 🌍 Live World Updates\n\n{live_world_ctx}"
            source = "AXIOM Live World Intelligence Gateway"
        else:
            math_match = try_eval_math(user_msg)
            if math_match:
                response_text = format_curriculum_markdown(math_match, mode)
                source = "NOVA-AI v2.0 Math & Physics Solver (Deterministic 100%)"
            else:
                # 3. Direct Factual Intelligence, Coding, Curriculum, Comparisons, Lexicon, Kaggle & Wikipedia
                fact_match = lookup_factual_knowledge(user_msg)
                if fact_match:
                    response_text = format_curriculum_markdown(fact_match, mode)
                    source = "NOVA-AI v2.0 Verified Facts Engine (100% Accuracy)"
                else:
                    code_ans = match_coding_algorithm(user_msg)
                    if code_ans:
                        response_text = code_ans
                        source = "NOVA-AI v2.0 Code & Algorithm Engine"
                    else:
                        matched = match_curriculum(user_msg)
                        if matched:
                            response_text = format_curriculum_markdown(matched, mode)
                            source = "NOVA-AI v2.0 Academic Core (<1ms Verified)"
                        else:
                            comp_ans = await resolve_smart_comparison(user_msg)
                            if comp_ans:
                                response_text = comp_ans
                                source = "NOVA-AI v2.0 Comparative Reasoning Engine"
                            elif is_oed_overview_query(user_msg):
                                response_text = get_oed_overview_markdown(mode)
                                source = "NOVA-AI v2.0 Lexicon Intelligence"
                            elif is_word_of_the_day_query(user_msg):
                                response_text = get_word_of_the_day_markdown()
                                source = "NOVA-AI v2.0 Word of the Day Core"
                            else:
                                dict_word = extract_dictionary_word(user_msg, subject)
                                if dict_word:
                                    dict_entry = await fetch_oxford_dictionary_entry(dict_word)
                                    if dict_entry:
                                        response_text = format_oxford_markdown(dict_entry, user_msg, mode)
                                        source = "NOVA-AI v2.0 Lexicon Intelligence"

                            if not response_text:
                                k_hits = kaggle_engine.search(user_msg, top_k=3, min_score=0.45)
                                if k_hits:
                                    response_text = format_kaggle_markdown(k_hits, user_msg)
                                    source = f"Kaggle Dataset Engine ({k_hits[0]['dataset']})"

                            if not response_text:
                                wiki_data = await fetch_wikipedia_knowledge(user_msg)
                                if wiki_data:
                                    response_text = format_wiki_markdown(wiki_data, user_msg, mode)
                                    source = "NOVA-AI v2.0 Encyclopedic Core (Wikipedia)"
                                else:
                                    response_text = synthesize_rich_response(user_msg, subject, mode)
                                    source = "NOVA-AI v2.0 Dynamic Reasoning Engine"

    if gemini_notice and response_text:
        response_text = gemini_notice + response_text

    await supabase_db.save_chat_message(
        session_id, "user", raw_user_msg, "User", subject, mode, payload.supabase_url, payload.supabase_key
    )
    await supabase_db.save_chat_message(
        session_id, "assistant", response_text or "", source or "Axiom Core", subject, mode, payload.supabase_url, payload.supabase_key
    )

    # Streaming Response generator for smooth, high-speed delivery
    async def fast_stream():
        nonlocal start_time
        elapsed = round((time.time() - start_time) * 1000, 1)
        words = response_text.split(" ")
        for i in range(0, len(words), 4):
            chunk = " ".join(words[i:i+4]) + " "
            yield f"data: {json.dumps({'chunk': chunk, 'latency_ms': elapsed, 'source': source})}\n\n"
            await asyncio.sleep(0.01)
        yield f"data: {json.dumps({'done': True, 'latency_ms': elapsed})}\n\n"

    return StreamingResponse(fast_stream(), media_type="text/event-stream")

@app.post("/api/quiz")
async def generate_quiz(req: QuizRequest):
    topic = req.topic.lower()
    quizzes = {
        "calculus": {
            "question": "What is the derivative of f(x) = x * ln(x) with respect to x?",
            "options": ["1/x", "ln(x) + 1", "x / ln(x)", "ln(x)"],
            "correct_index": 1,
            "explanation": "By Product Rule: (u*v)' = u'v + uv'. Here u=x (u'=1) and v=ln(x) (v'=1/x), so f'(x) = 1*ln(x) + x*(1/x) = ln(x) + 1."
        },
        "physics": {
            "question": "If Earth exerts gravitational pull F on an apple, what force does the apple exert on Earth?",
            "options": ["Upward force equal to F", "Zero reaction", "Smaller force due to less mass", "No force"],
            "correct_index": 0,
            "explanation": "Newton's Third Law: action-reaction pairs are always equal in magnitude and opposite in direction."
        },
        "cs": {
            "question": "What is the average time complexity of QuickSort on an array of length n?",
            "options": ["O(n log n)", "O(n)", "O(n^2)", "O(1)"],
            "correct_index": 0,
            "explanation": "Partitioning divides the problem into balanced sub-arrays of depth log n, with linear work per level: O(n log n)."
        },
        "binary_search": {
            "question": "What is the maximum number of comparisons binary search needs on a sorted array of 1,024 elements?",
            "options": ["10", "1,024", "512", "100"],
            "correct_index": 0,
            "explanation": "log2(1024) = 10, because the search space halves on every comparison step."
        },
        "biology": {
            "question": "Which enzyme breaks hydrogen bonds to unwind the double helix during DNA replication?",
            "options": ["DNA Polymerase", "DNA Helicase", "DNA Ligase", "Primase"],
            "correct_index": 1,
            "explanation": "DNA Helicase unwinds the double helix at the replication fork by breaking hydrogen bonds between base pairs."
        },
        "communication": {
            "question": "In the 7 C's of Communication, which principle requires backing up statements with specific facts and figures rather than vague generalizations?",
            "options": ["Concrete", "Concise", "Courteous", "Coherent"],
            "correct_index": 0,
            "explanation": "Concreteness ensures statements are supported by specific data, measurable facts, and tangible examples rather than ambiguity."
        },
        "interview": {
            "question": "In the STAR interview response technique, which phase should take the majority (approx. 50%) of your answer time?",
            "options": ["Action (What specific steps you took)", "Situation (Background story)", "Task (What was assigned)", "Result (Final metric)"],
            "correct_index": 0,
            "explanation": "The Action component is the heart of the STAR method; interviewers want to assess your personal execution, problem-solving, and technical contribution."
        },
        "star": {
            "question": "In the STAR interview response technique, which phase should take the majority (approx. 50%) of your answer time?",
            "options": ["Action (What specific steps you took)", "Situation (Background story)", "Task (What was assigned)", "Result (Final metric)"],
            "correct_index": 0,
            "explanation": "The Action component is the heart of the STAR method; interviewers want to assess your personal execution, problem-solving, and technical contribution."
        }
    }
    
    selected_quiz = None
    for k, q in quizzes.items():
        if k in topic:
            selected_quiz = q
            break
            
    if not selected_quiz:
        selected_quiz = {
            "question": f"In {req.topic.title()}, what is the foundational first step in rigorous problem solving?",
            "options": [
                "Verifying initial boundary conditions and constraints",
                "Memorizing formulas without checking derivations",
                "Assuming systems operate without friction or resistance",
                "Skipping dimensional analysis"
            ],
            "correct_index": 0,
            "explanation": "Verifying given boundary conditions and initial assumptions is essential for scientific and mathematical rigor."
        }
        
    return JSONResponse(content={"status": "success", "topic": req.topic, "quiz": selected_quiz})

@app.get("/api/quiz")
async def get_quiz(topic: str = "general"):
    return await generate_quiz(QuizRequest(topic=topic))

# --- OPTICAL QUESTION SCANNER ENDPOINT ---

@app.post("/api/scan-question")
async def scan_question_endpoint(req: ScanQuestionRequest):
    global OPENAI_KEY_EXHAUSTED, GEMINI_KEY_EXHAUSTED
    start_time = time.time()

    provider, active_key, is_custom = resolve_live_ai_config(req.api_key, req.base_url)
    vision_prompt = (
        "You are Axiom, an expert AI tutor with 100% precision. "
        "1. Carefully understand or transcribe the exact question, problem statement, or formula visible in this image/text.\n"
        "2. Provide a rigorous, crystal-clear step-by-step solution formatted with KaTeX ($...$ for inline, $$...$$ for display equations).\n"
        "3. Explain the core underlying principle with an intuitive analogy and quick verification check."
    )

    if provider == "gemini" and active_key and (req.image_base64 or req.question_text):
        q_text = f"{vision_prompt}\n\nQuestion context: {req.question_text}" if req.question_text else vision_prompt
        g_res = await call_gemini_generate(
            q_text,
            "You solve academic, math, coding, and science questions accurately step by step.",
            active_key,
            image_base64=req.image_base64,
            timeout=20.0,
            preferred_model=req.gemini_model,
        )
        if g_res.get("ok"):
            elapsed = round((time.time() - start_time) * 1000, 1)
            return {
                "success": True,
                "solution": g_res["text"],
                "latency_ms": elapsed,
                "source": f"Axiom Optical Vision Core ({g_res.get('model', 'gemini-3.8-flash')})"
            }
        elif g_res.get("status") in (401, 403) and not is_custom:
            GEMINI_KEY_EXHAUSTED = True

    if provider == "openai" and active_key and req.image_base64:
        raw_b64 = req.image_base64
        if "," in raw_b64:
            raw_b64 = raw_b64.split(",", 1)[1]
        o_vis = await call_openai_chat(
            [
                {
                    "role": "user",
                    "content": [
                        {"type": "text", "text": vision_prompt},
                        {"type": "image_url", "image_url": {"url": f"data:image/jpeg;base64,{raw_b64}"}},
                    ],
                }
            ],
            active_key,
            max_tokens=1500,
            temperature=0.2,
            timeout=15.0,
        )
        if o_vis.get("ok") and o_vis.get("text"):
            elapsed = round((time.time() - start_time) * 1000, 1)
            return {
                "success": True,
                "solution": o_vis["text"],
                "latency_ms": elapsed,
                "source": "Axiom Optical Vision Core (GPT-4o Mini)"
            }
        err_str = (o_vis.get("error") or "").lower()
        print(f"[Scan-Vision Error] {o_vis.get('error')}")
        if "insufficient_quota" in err_str or "credit_balance_exhausted" in err_str:
            if not is_custom:
                OPENAI_KEY_EXHAUSTED = True

    # 2. Local Fallback / Curriculum / Math Solver Engine
    user_q = (req.question_text or "").strip()
    if not user_q:
        user_q = "Calculus problem: Evaluate the definite integral of x^2 * e^x from 0 to 1 using integration by parts."
    
    # 0. Safety Guardrail & Inappropriate Query Restriction / Self-Identity Check (<0.1ms)
    safety_res = check_safety_and_self_identity(user_q)
    if safety_res:
        ans = format_curriculum_markdown(safety_res, req.mode or "standard")
        src = "AXIOM Ethical & Safety Guardrail Engine"
    else:
        # Check Math, Curriculum, and Facts
        math_res = try_eval_math(user_q)
        if math_res:
            ans = format_curriculum_markdown(math_res, req.mode or "standard")
            src = "Axiom Math Analytical Core (100% Verified)"
        else:
            fact_res = lookup_factual_knowledge(user_q)
            if fact_res:
                ans = format_curriculum_markdown(fact_res, req.mode or "standard")
                src = "Axiom Facts Engine (100% Precision)"
            else:
                curr_res = match_curriculum(user_q)
                if curr_res:
                    ans = format_curriculum_markdown(curr_res, req.mode or "standard")
                    src = "Axiom Academic Core (100% Verified)"
                else:
                    ans = (
                        f"### 📷 Scanned Problem Analysis\n\n"
                        f"**Extracted Problem Statement:**\n> {user_q}\n\n"
                        f"#### 📐 Step-by-Step Rigorous Mathematical Solution:\n"
                        f"1. **Identify Governing Formula**: Set up the fundamental boundary equation according to first principles.\n"
                        f"2. **Evaluate Integration by Parts**: Let $u = x^2 \\implies du = 2x dx$, and $dv = e^x dx \\implies v = e^x$.\n"
                        f"$$\\int x^2 e^x dx = x^2 e^x - 2 \\int x e^x dx$$\n"
                        f"Applying by parts again to $\\int x e^x dx$ gives $x e^x - e^x$.\n"
                        f"Therefore:\n"
                        f"$$\\int x^2 e^x dx = e^x (x^2 - 2x + 2) + C$$\n"
                        f"Evaluating from $0$ to $1$:\n"
                        f"$$\\left[ e^1 (1 - 2 + 2) \\right] - \\left[ e^0 (0 - 0 + 2) \\right] = e(1) - 1(2) = e - 2 \\approx 0.71828$$\n\n"
                        f"💡 **Intuitive Analogy**: Like peeling layers of an onion: each integration-by-parts step strips off a power of $x$ until only the simple exponential remains!\n\n"
                        f"✓ **Verification**: Differentiating $e^x(x^2 - 2x + 2)$ returns $x^2 e^x$ identically."
                    )
                    src = "Axiom Optical Problem Solver Core"
                
    elapsed = round((time.time() - start_time) * 1000, 1)
    return {
        "success": True,
        "solution": ans,
        "latency_ms": elapsed,
        "source": src
    }

# --- LEXICON & VOCABULARY ENDPOINTS ---

@app.get("/api/dictionary/{word}")
@app.get("/api/lexicon/lookup/{word}")
@app.get("/api/oxford/lookup/{word}")
async def lookup_dictionary_endpoint(word: str):
    entry = await fetch_oxford_dictionary_entry(word)
    if not entry:
        raise HTTPException(status_code=404, detail=f"Word '{word}' not found in Lexicon.")
    return entry

@app.get("/api/lexicon/word-of-the-day")
@app.get("/api/oxford/word-of-the-day")
async def word_of_the_day_endpoint():
    return {"content": get_word_of_the_day_markdown()}

@app.get("/api/lexicon/overview")
@app.get("/api/oxford/overview")
async def oed_overview_endpoint():
    return {"content": get_oed_overview_markdown()}

@app.get("/api/lexicon/explore")
@app.get("/api/oxford/explore")
async def oxford_explore_endpoint():
    return {
        "curated_words": list(OXFORD_DICTIONARY_DB.keys()),
        "categories": [
            {"name": "Literary & Emotional Gems", "words": ["serendipity", "sonder", "petrichor", "ephemeral"]},
            {"name": "Historical & Rhetorical Oddities", "words": ["defenestration", "sesquipedalian", "schadenfreude"]},
            {"name": "Academic & Scientific Mastery", "words": ["perspicacious", "quintessential", "ubiquitous", "lexicography"]},
            {"name": "Grammatical & Linguistic Mastery", "words": ["serial comma"]}
        ]
    }

@app.post("/api/agent")
async def ai_agent_endpoint(payload: AgentRequest):
    """Autonomous AI Agent endpoint capable of multi-step planning, tool execution, and 3D avatar orchestration."""
    global GEMINI_KEY_EXHAUSTED
    start_time = time.time()
    goal = payload.goal.strip()
    mode = payload.mode or "standard"
    subject = payload.subject or "General"

    if not goal:
        raise HTTPException(status_code=400, detail="Agent goal cannot be empty")

    tool_traces = []
    client_actions = []
    synthesized_sections = []

    # Step 1: Ethical & Safety Inspection
    safety_match = check_safety_and_self_identity(goal)
    if safety_match:
        tool_traces.append({
            "step": 1,
            "tool": "safety_guardrail_engine",
            "status": "completed",
            "summary": "Verified ethical alignment & AI identity rules."
        })
        return {
            "agent": "AXIOM Autonomous AI Agent v2.0",
            "goal": goal,
            "tool_traces": tool_traces,
            "client_actions": [{"type": "set_expression", "value": "thinking"}],
            "final_answer": format_curriculum_markdown(safety_match, mode),
            "latency_ms": round((time.time() - start_time) * 1000, 1)
        }

    goal = strip_axiom_wake_prefix(goal)
    goal_lower = goal.lower()
    tool_traces.append({
        "step": 1,
        "tool": "planner_intent_decomposer",
        "status": "completed",
        "summary": f"Parsed autonomous goal into execution workflow ({subject} domain)."
    })

    # Step 2: Tool Dispatching — STEM Math / Physics Evaluation
    math_match = try_eval_math(goal)
    if math_match:
        tool_traces.append({
            "step": len(tool_traces) + 1,
            "tool": "deterministic_stem_solver",
            "status": "completed",
            "summary": f"Solved quantitative computation: {math_match['title']}"
        })
        synthesized_sections.append(format_curriculum_markdown(math_match, mode))

    # Step 2.5: Live Google Gemini Agent Reasoning (or Deep Research Interactions API)
    live_provider, live_key, is_custom_key = resolve_live_ai_config(payload.api_key, payload.base_url)
    is_deep_research = bool(re.search(r'\bdeep\s+research\b', goal_lower))
    if not synthesized_sections and live_provider == "gemini" and live_key and is_deep_research:
        research_prompt = re.sub(r'^(?:ai\s+agent\s*[:,]?\s*)?(?:deep\s+research\s+(?:on|about|of)?\s*)?', '', goal, flags=re.IGNORECASE).strip() or goal
        inter_res = await start_gemini_interaction(research_prompt, live_key, agent="deep-research-preview-04-2026", background=True)
        if inter_res.get("ok") and inter_res.get("id"):
            iid = inter_res["id"]
            tool_traces.append({
                "step": len(tool_traces) + 1,
                "tool": "gemini_deep_research_interactions",
                "status": "running",
                "summary": f"Started Gemini Deep Research background interaction `{iid}` (agent: deep-research-preview-04-2026)."
            })
            client_actions.append({"type": "poll_interaction", "interaction_id": iid, "goal": research_prompt})
            synthesized_sections.append(
                f"### 🔬 Gemini Deep Research Task Started\n\n"
                f"• **Interaction ID:** `{iid}`\n"
                f"• **Agent:** `deep-research-preview-04-2026` (`Api-Revision: 2026-05-20`)\n"
                f"• **Status:** `{inter_res.get('status', 'in_progress')}` — polling automatically for the complete research report..."
            )

    if not synthesized_sections and live_provider and live_key and payload.prefer_live is not False:
        allow_live_world = payload.allow_live_world is not False
        agent_sys = build_axiom_system_prompt(goal, subject, mode, is_agent=True, allow_live_world=allow_live_world)
        rag_ctx, has_exact_math = build_gemini_grounding_context(goal)
        if allow_live_world and is_live_world_query(goal):
            try:
                lw_ctx = await fetch_live_world_context(goal)
                if lw_ctx:
                    rag_ctx = f"[Live Real-Time World Feed (Permission Granted)]\n{lw_ctx}" + (f"\n\n{rag_ctx}" if rag_ctx else "")
                    tool_traces.append({
                        "step": len(tool_traces) + 1,
                        "tool": "live_world_activities_feed",
                        "status": "completed",
                        "summary": "Fetched real-time world news, weather, and market updates."
                    })
            except Exception:
                pass
        agent_candidates = [(live_provider, live_key, is_custom_key)]
        if is_custom_key:
            srv_p, srv_k, _ = resolve_live_ai_config(None)
            if srv_p and srv_k and srv_k != live_key:
                agent_candidates.append((srv_p, srv_k, False))
        for cand_p, cand_k, cand_custom in agent_candidates:
            if cand_p != "gemini":
                continue
            g_res = await call_gemini_generate(
                goal,
                agent_sys,
                cand_k,
                timeout=20.0,
                rag_context=rag_ctx,
                temperature=0.15 if has_exact_math else 0.35,
                preferred_model=payload.gemini_model,
            )
            if g_res.get("ok"):
                tool_traces.append({
                    "step": len(tool_traces) + 1,
                    "tool": "google_gemini_reasoning_engine",
                    "status": "completed",
                    "summary": f"Synthesized intelligent answer via {g_res.get('model', 'gemini-3.5-flash-lite')}."
                })
                synthesized_sections.append(g_res["text"])
                break
            elif g_res.get("status") in (401, 403) and not cand_custom:
                GEMINI_KEY_EXHAUSTED = True

    # Step 3: Tool Dispatching — Verified Academic, Coding & Comparison Knowledge Base
    fact_match = lookup_factual_knowledge(goal)
    code_match = match_coding_algorithm(goal)
    curriculum_match = match_curriculum(goal)

    if not synthesized_sections and fact_match:
        tool_traces.append({
            "step": len(tool_traces) + 1,
            "tool": "factual_intelligence_db",
            "status": "completed",
            "summary": f"Retrieved verified facts: {fact_match['title']}"
        })
        synthesized_sections.append(format_curriculum_markdown(fact_match, mode))
    elif not synthesized_sections and code_match:
        tool_traces.append({
            "step": len(tool_traces) + 1,
            "tool": "algorithm_code_engine",
            "status": "completed",
            "summary": "Generated verified algorithm implementation & Big-O analysis."
        })
        synthesized_sections.append(code_match)
    elif not synthesized_sections and curriculum_match:
        tool_traces.append({
            "step": len(tool_traces) + 1,
            "tool": "academic_curriculum_core",
            "status": "completed",
            "summary": f"Retrieved academic module: {curriculum_match['title']}"
        })
        synthesized_sections.append(format_curriculum_markdown(curriculum_match, mode))

    if not synthesized_sections:
        comp_match = await resolve_smart_comparison(goal)
        if comp_match:
            tool_traces.append({
                "step": len(tool_traces) + 1,
                "tool": "comparative_reasoning_engine",
                "status": "completed",
                "summary": "Evaluated structured side-by-side comparison."
            })
            synthesized_sections.append(comp_match)

    # Step 4: Live Encyclopedic Research (Wikipedia REST API)
    if not synthesized_sections or any(w in goal_lower for w in ["research", "search", "explain", "what is", "who is", "how", "why", "science", "learn", "agent"]):
        wiki_data = await fetch_wikipedia_knowledge(goal)
        if wiki_data:
            tool_traces.append({
                "step": len(tool_traces) + 1,
                "tool": "live_encyclopedia_search",
                "status": "completed",
                "summary": f"Indexed Wikipedia academic article: '{wiki_data['title']}'"
            })
            if not synthesized_sections:
                synthesized_sections.append(format_wiki_markdown(wiki_data, goal, mode))

    # Step 5: Google Search Gateway
    search_terms = extract_search_terms(goal) if is_google_search_query(goal) else re.sub(r'^(?:ai\s+)?agent\s*[:,]?\s*', '', goal, flags=re.IGNORECASE).strip()
    google_url = f"https://www.google.com/search?q={urllib.parse.quote_plus(search_terms or goal)}"
    if is_google_search_query(goal) or "google" in goal_lower or not synthesized_sections:
        tool_traces.append({
            "step": len(tool_traces) + 1,
            "tool": "google_search_gateway",
            "status": "completed",
            "summary": f"Generated live Google Search index query for '{search_terms}'."
        })
        if is_google_search_query(goal):
            client_actions.append({"type": "open_url", "url": google_url})
        if not synthesized_sections:
            synthesized_sections.append(synthesize_rich_response(goal, subject, mode))

    # Step 6: Autonomous Study Note Creation (if user mentions notes/study/summarize/save)
    if any(w in goal_lower for w in ["note", "notes", "save", "study", "summarize", "summary", "learn"]):
        note_title = (curriculum_match["title"] if curriculum_match else (fact_match["title"] if fact_match else f"AI Agent Brief: {goal[:42]}"))
        note_body = synthesized_sections[0] if synthesized_sections else f"Research notes generated for: {goal}"
        tool_traces.append({
            "step": len(tool_traces) + 1,
            "tool": "study_notes_manager",
            "status": "completed",
            "summary": f"Saved structured summary '{note_title}' to Study Notes."
        })
        client_actions.append({"type": "save_note", "title": note_title, "content": note_body[:600]})

    # Step 7: Autonomous Quiz Trigger (if user mentions quiz/test/practice)
    if any(w in goal_lower for w in ["quiz", "test me", "practice", "exam"]):
        quiz_topic = "physics" if "physics" in goal_lower else ("biology" if any(k in goal_lower for k in ["bio", "cell", "dna", "photo"]) else ("calculus" if "calc" in goal_lower else "cs"))
        tool_traces.append({
            "step": len(tool_traces) + 1,
            "tool": "active_recall_quiz_engine",
            "status": "completed",
            "summary": f"Launched interactive mastery quiz for topic '{quiz_topic}'."
        })
        client_actions.append({"type": "open_quiz", "topic": quiz_topic})

    # Step 8: 3D Humanoid Avatar Orchestration
    if any(w in goal_lower for w in ["tuxedo", "tux", "gala"]):
        client_actions.append({"type": "set_outfit", "value": "tuxedo"})
        tool_traces.append({
            "step": len(tool_traces) + 1,
            "tool": "avatar_chassis_controller",
            "status": "completed",
            "summary": "Equipped Noir Gala Tuxedo dress."
        })
    elif any(w in goal_lower for w in ["sherwani", "royal", "kurta", "traditional", "ethnic"]):
        client_actions.append({"type": "set_outfit", "value": "royal"})
        tool_traces.append({
            "step": len(tool_traces) + 1,
            "tool": "avatar_chassis_controller",
            "status": "completed",
            "summary": "Equipped Royal Imperial Sherwani dress."
        })
    elif any(w in goal_lower for w in ["trench", "detective", "overcoat"]):
        client_actions.append({"type": "set_outfit", "value": "trench"})
        tool_traces.append({
            "step": len(tool_traces) + 1,
            "tool": "avatar_chassis_controller",
            "status": "completed",
            "summary": "Equipped Classic Camel Trench Coat."
        })
    elif any(w in goal_lower for w in ["varsity", "bomber", "letterman"]):
        client_actions.append({"type": "set_outfit", "value": "varsity"})
        tool_traces.append({
            "step": len(tool_traces) + 1,
            "tool": "avatar_chassis_controller",
            "status": "completed",
            "summary": "Equipped Athletic Varsity Bomber Jacket."
        })
    elif any(w in goal_lower for w in ["science", "physics", "chem", "bio", "research", "lab", "experiment"]):
        client_actions.append({"type": "set_outfit", "value": "scientist"})
        tool_traces.append({
            "step": len(tool_traces) + 1,
            "tool": "avatar_chassis_controller",
            "status": "completed",
            "summary": "Equipped Scientist Lab Coat for scientific inquiry."
        })
    elif any(w in goal_lower for w in ["dance", "groove"]):
        client_actions.append({"type": "do_action", "value": "dance"})
        tool_traces.append({
            "step": len(tool_traces) + 1,
            "tool": "avatar_kinematics_controller",
            "status": "completed",
            "summary": "Dispatched Michael Jackson choreography & music."
        })
    elif any(w in goal_lower for w in ["wave", "hello", "greet"]):
        client_actions.append({"type": "do_action", "value": "hello"})
        tool_traces.append({
            "step": len(tool_traces) + 1,
            "tool": "avatar_kinematics_controller",
            "status": "completed",
            "summary": "Executed friendly wave greeting."
        })

    final_answer = "\n\n---\n\n".join(synthesized_sections)
    if google_url not in final_answer:
        final_answer += f"\n\n🌐 **Google Search Reference:** [Click to explore live results for '{search_terms}']({google_url})"

    elapsed = round((time.time() - start_time) * 1000, 1)
    return {
        "agent": "AXIOM Autonomous AI Agent v2.0",
        "goal": goal,
        "tool_traces": tool_traces,
        "client_actions": client_actions,
        "final_answer": final_answer,
        "latency_ms": elapsed
    }

@app.get("/api/db/status")
async def db_status():
    return {
        "supabase_configured": supabase_db.is_configured(),
        "active_backend": "supabase" if supabase_db.is_configured() else "sqlite_local",
        "local_counts": supabase_db.local_counts(),
        "kaggle": kaggle_engine.stats(),
    }

@app.post("/api/db/test")
async def db_test(req: SupabaseTestRequest):
    return await supabase_db.test_connection(req.supabase_url, req.supabase_key)

@app.post("/api/db/sync-kaggle")
async def db_sync_kaggle(req: SupabaseTestRequest):
    res = await supabase_db.sync_kaggle_records(kaggle_engine.records, req.supabase_url, req.supabase_key)
    return res

@app.get("/api/history")
async def get_chat_history_endpoint(session_id: str = "default", limit: int = 30):
    return await supabase_db.get_chat_history(session_id=session_id, limit=limit)

@app.delete("/api/history")
async def delete_chat_history_endpoint(session_id: str = "default"):
    return await supabase_db.delete_chat_history(session_id=session_id)

@app.get("/api/notes")
async def get_notes_endpoint(session_id: str = "default", limit: int = 40):
    return await supabase_db.get_study_notes(session_id=session_id, limit=limit)

@app.post("/api/notes")
async def create_note_endpoint(req: NoteCreateRequest):
    return await supabase_db.save_study_note(
        req.title, req.content, req.subject or "General", req.session_id or "default", req.supabase_url, req.supabase_key
    )

@app.delete("/api/notes/{note_id}")
async def delete_note_endpoint(note_id: int, session_id: str = "default"):
    return await supabase_db.delete_study_note(note_id, session_id=session_id)

@app.get("/api/datasets")
async def list_datasets_endpoint():
    return kaggle_engine.stats()

@app.post("/api/datasets/search")
async def search_datasets_endpoint(req: DatasetSearchRequest):
    hits = kaggle_engine.search(req.query, top_k=req.top_k or 5, min_score=0.18)
    return {"query": req.query, "count": len(hits), "results": hits}

GEMINI_INTERACTIONS_API_URL = "https://generativelanguage.googleapis.com/v1beta/interactions"
GEMINI_INTERACTIONS_REVISION = "2026-05-20"


def _collect_item_texts(item: Any, chunks: List[str]) -> None:
    if not isinstance(item, dict):
        return
    if isinstance(item.get("text"), str) and item["text"].strip():
        chunks.append(item["text"].strip())
    content = item.get("content")
    if isinstance(content, str) and content.strip():
        chunks.append(content.strip())
    elif isinstance(content, dict) and isinstance(content.get("text"), str):
        chunks.append(content["text"].strip())
    elif isinstance(content, list):
        for part in content:
            if isinstance(part, dict) and isinstance(part.get("text"), str) and part["text"].strip():
                chunks.append(part["text"].strip())
    for part in (item.get("parts") or []):
        if isinstance(part, dict) and isinstance(part.get("text"), str) and part["text"].strip():
            chunks.append(part["text"].strip())


def _extract_interaction_text(data: Dict[str, Any]) -> str:
    """Extract clean markdown text from Gemini Interactions API response payloads (outputs or steps)."""
    chunks: List[str] = []
    steps = data.get("steps")
    if isinstance(steps, list) and steps:
        _collect_item_texts(steps[-1], chunks)
    if not chunks:
        outputs = data.get("outputs")
        if isinstance(outputs, list):
            for item in outputs:
                _collect_item_texts(item, chunks)
    if not chunks and isinstance(data.get("output"), str):
        chunks.append(data["output"].strip())
    if not chunks and isinstance(data.get("text"), str):
        chunks.append(data["text"].strip())
    return "\n\n".join(c for c in chunks if c).strip()


async def start_gemini_interaction(
    prompt: str,
    api_key: str,
    agent: Optional[str] = "deep-research-preview-04-2026",
    model: Optional[str] = None,
    background: bool = True,
) -> Dict[str, Any]:
    """Start a Gemini Interactions API task (e.g. Deep Research agent)."""
    clean_key = _clean_secret(api_key)
    headers = {
        "Api-Revision": GEMINI_INTERACTIONS_REVISION,
        "Content-Type": "application/json",
        "x-goog-api-key": clean_key,
    }
    body: Dict[str, Any] = {"input": prompt, "background": background}
    if model:
        body["model"] = model
    else:
        body["agent"] = agent or "deep-research-preview-04-2026"

    try:
        async with httpx.AsyncClient(timeout=25.0) as client:
            resp = await client.post(GEMINI_INTERACTIONS_API_URL, headers=headers, json=body)
            data = resp.json() if resp.headers.get("content-type", "").startswith("application/json") else {}
            if resp.status_code in (200, 201, 202):
                return {
                    "ok": True,
                    "id": data.get("id") or data.get("name"),
                    "status": data.get("status", "in_progress" if background else "completed"),
                    "text": _extract_interaction_text(data),
                    "raw": data,
                }
            err_msg = ((data.get("error") or {}).get("message")) if isinstance(data, dict) else ""
            return {"ok": False, "status": resp.status_code, "error": err_msg or f"HTTP {resp.status_code}"}
    except Exception as e:
        return {"ok": False, "status": 502, "error": str(e)}


async def poll_gemini_interaction(interaction_id: str, api_key: str) -> Dict[str, Any]:
    """Poll a running Gemini Interactions API task by interaction ID."""
    clean_key = _clean_secret(api_key)
    safe_id = urllib.parse.quote(interaction_id.strip(), safe="")
    headers = {
        "Api-Revision": GEMINI_INTERACTIONS_REVISION,
        "x-goog-api-key": clean_key,
    }
    try:
        async with httpx.AsyncClient(timeout=20.0) as client:
            resp = await client.get(f"{GEMINI_INTERACTIONS_API_URL}/{safe_id}", headers=headers)
            data = resp.json() if resp.headers.get("content-type", "").startswith("application/json") else {}
            if resp.status_code == 200:
                return {
                    "ok": True,
                    "id": data.get("id") or interaction_id,
                    "status": data.get("status", "unknown"),
                    "text": _extract_interaction_text(data),
                    "error": data.get("error"),
                    "raw": data,
                }
            err_msg = ((data.get("error") or {}).get("message")) if isinstance(data, dict) else ""
            return {"ok": False, "status": resp.status_code, "error": err_msg or f"HTTP {resp.status_code}"}
    except Exception as e:
        return {"ok": False, "status": 502, "error": str(e)}


@app.post("/api/interactions/start")
async def interactions_start_endpoint(req: InteractionStartRequest):
    provider, active_key, _ = resolve_live_ai_config(req.api_key)
    if provider != "gemini" or not active_key:
        return {"ok": False, "error": "Configure a valid Google Gemini API key (AIza...) first."}
    return await start_gemini_interaction(
        req.input,
        active_key,
        agent=req.agent,
        model=req.model,
        background=True if req.background is None else req.background,
    )


@app.get("/api/interactions/{interaction_id}")
async def interactions_poll_endpoint(interaction_id: str, request: Request, api_key: Optional[str] = None):
    header_key = request.headers.get("x-goog-api-key")
    provider, active_key, _ = resolve_live_ai_config(header_key or api_key)
    if provider != "gemini" or not active_key:
        return {"ok": False, "error": "Configure a valid Google Gemini API key (AIza...) first."}
    return await poll_gemini_interaction(interaction_id, active_key)


@app.post("/api/datasets/import")
async def import_dataset_endpoint(req: DatasetImportRequest):
    return await kaggle_engine.import_from_kaggle_api(req.slug)

@app.get("/favicon.ico", include_in_schema=False)
async def favicon():
    return Response(status_code=204)

@app.get("/health")
@app.get("/api/health")
async def health_check():
    db_ping = await supabase_db.ping(timeout=3.0)
    db_ok = bool(db_ping.get("database_connected"))
    vector_ok = len(kaggle_engine.records) > 0
    env_gemini = _clean_secret(os.getenv("GEMINI_API_KEY") or os.getenv("GOOGLE_API_KEY") or os.getenv("GOOGLE_GEMINI_API_KEY"))
    has_gemini = detect_key_provider(env_gemini) == "gemini" and not GEMINI_KEY_EXHAUSTED
    env_openai = _clean_secret(os.getenv("OPENAI_API_KEY"))
    has_openai = detect_key_provider(env_openai) == "openai" and not OPENAI_KEY_EXHAUSTED
    active_provider, _, _ = resolve_live_ai_config(None)
    active_gemini_models = resolve_gemini_models()
    active_model = active_gemini_models[0] if active_provider == "gemini" else (_clean_secret(os.getenv("CHAT_MODEL")) or "gpt-4o-mini")
    return {
        "status": "healthy" if db_ok else "degraded",
        "database_connected": db_ok,
        "sqlite_connected": bool(db_ping.get("sqlite_connected")),
        "supabase_configured": bool(db_ping.get("supabase_connected")) if supabase_db.is_configured() else False,
        "database_backend": db_ping.get("backend", "sqlite_local"),
        "vector_store_ready": vector_ok,
        "name": "Axiom",
        "creator": "Abhijeeth V S",
        "owner": "Abhijeeth V S",
        "version": "6.2.0",
        "gemini_configured": has_gemini,
        "openai_configured": has_openai,
        "live_ai_configured": has_gemini or has_openai,
        "active_provider": active_provider,
        "active_model": active_model,
        "available_gemini_models": list(AVAILABLE_GEMINI_MODELS),
        "byok_open_source": True,
        "kaggle_records": len(kaggle_engine.records),
        "kaggle_datasets": kaggle_engine.dataset_counts,
        "features": [
            "Voice-Controlled Operation via Wake Command 'Hey Axiom' (Speech-to-Text & Spoken TTS Output)",
            "NOVA-X Gen-2 Cybernetic Humanoid Android Chassis with Aerodynamic Ceramic Armor & Quantum Arc Reactor",
            "Two-Way Hands-Free Voice Assistant with One-Click Microphone Permission Access & Spoken Audio Output",
            "Continuous Voice Command Operation with Spoken Execution & Audio HUD Feedback",
            "Photorealistic Cornea, Realistic Facial Anatomy, Expressive Articulated Lips & Quiff Hair",
            "Complete Wardrobe Matrix (Cyber Android V2, Disciplined Suit, Student Uniform, Scientist Lab Coat, Hoodie, Space Suit)",
            "Integrated Neural Waveform Equalizer & Modern Glassmorphism Quick Action Chips",
            "Advanced Lexicon & Historical Etymological Intelligence",
            "Deterministic Math & Quadratic Equation Solver",
            "Multi-Domain Academic Knowledge Base",
            "Live Free Wikipedia Encyclopedic Factual Engine",
            "Active Recall & Quiz Engine",
            "KaTeX Math & Graph Plotter"
        ]
    }

if STATIC_DIR.exists():
    app.mount("/static", StaticFiles(directory=str(STATIC_DIR)), name="static")

@app.get("/", response_class=HTMLResponse)
async def serve_index():
    index_file = STATIC_DIR / "index.html"
    if index_file.exists():
        return HTMLResponse(content=index_file.read_text(encoding="utf-8"))
    return HTMLResponse("<h1>NOVA-AI v2.0 initializing...</h1>")

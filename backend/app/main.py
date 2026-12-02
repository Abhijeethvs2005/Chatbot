"""Re-export app from main.py for compatibility with 'uvicorn backend.app.main:app', 'uvicorn app.main:app', and 'uvicorn main:app'."""
try:
    from backend.main import app
except ImportError:
    from main import app

__all__ = ["app"]

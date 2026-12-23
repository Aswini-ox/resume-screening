"""Thin Redis wrapper that degrades gracefully when Redis isn't available —
so the app runs fine with `uvicorn ...` and no Redis installed."""
import json
from typing import Any, Optional

from ..config import settings

_client = None
_available = False

try:
    import redis

    _client = redis.from_url(settings.redis_url, socket_connect_timeout=1)
    _client.ping()
    _available = True
except Exception:
    _client = None
    _available = False


def get_cache(key: str) -> Optional[Any]:
    if not _available:
        return None
    try:
        raw = _client.get(key)
        return json.loads(raw) if raw else None
    except Exception:
        return None


def set_cache(key: str, value: Any, ttl_seconds: int = 300) -> None:
    if not _available:
        return
    try:
        _client.set(key, json.dumps(value), ex=ttl_seconds)
    except Exception:
        pass


def invalidate(key: str) -> None:
    if not _available:
        return
    try:
        _client.delete(key)
    except Exception:
        pass


def invalidate_prefix(prefix: str) -> None:
    if not _available:
        return
    try:
        for key in _client.scan_iter(f"{prefix}*"):
            _client.delete(key)
    except Exception:
        pass

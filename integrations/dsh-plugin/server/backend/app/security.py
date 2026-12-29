import base64
import hashlib
import hmac
import json
import time

from .config import AppSettings
from .errors import AppError

COOKIE_NAME = "rc_session"


def _encode(data: bytes) -> str:
    return base64.urlsafe_b64encode(data).decode().rstrip("=")


def _decode(value: str) -> bytes:
    return base64.urlsafe_b64decode(value + "=" * (-len(value) % 4))


def create_session(settings: AppSettings, username: str) -> str:
    payload = _encode(json.dumps({"sub": username, "exp": int(time.time()) + 12 * 3600}).encode())
    signature = hmac.new(settings.session_secret.encode(), payload.encode(), hashlib.sha256).digest()
    return f"{payload}.{_encode(signature)}"


def verify_session(settings: AppSettings, token: str | None) -> str:
    if not token or "." not in token:
        raise AppError(401, "请先登录")
    payload, signature = token.rsplit(".", 1)
    expected = _encode(hmac.new(settings.session_secret.encode(), payload.encode(), hashlib.sha256).digest())
    if not hmac.compare_digest(signature, expected):
        raise AppError(401, "登录状态无效")
    try:
        data = json.loads(_decode(payload))
    except Exception as exc:
        raise AppError(401, "登录状态无效") from exc
    if data.get("exp", 0) < int(time.time()):
        raise AppError(401, "登录已过期")
    username = data.get("sub")
    if not username or not hmac.compare_digest(username, settings.admin_username):
        raise AppError(401, "登录状态无效")
    return username


def authenticate(settings: AppSettings, username: str, password: str) -> None:
    user_ok = hmac.compare_digest(username, settings.admin_username)
    password_ok = hmac.compare_digest(password, settings.admin_password)
    if not (user_ok and password_ok):
        raise AppError(401, "用户名或密码错误")

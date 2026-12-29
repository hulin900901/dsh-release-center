#!/usr/bin/env python3
"""Release Center shared plugin core (pure stdlib, cross-platform: Windows / macOS / Linux).
Used by:
  - plugin/mcp_server.py (stdio MCP server for Zcode, Codex, DSH MCP, [CC], etc.)
  - dsh-plugin (native DSH Host bundle calls `python core.py ensure` and proxies REST to FastAPI)
Configuration precedence (lowest -> highest):
  1. Built-in auto-detected defaults (relative to repo location / current directory)
  2. User config file: ~/.release-center-plugin/config.json (or RELEASE_CENTER_PLUGIN_CONFIG)
  3. Environment variables: RC_* (see ENV_MAP)
  4. Overrides passed programmatically / CLI --set key=value
"""
from __future__ import annotations

import argparse
import hashlib
import json
import os
import socket
import subprocess
import sys
import time
import urllib.error
import urllib.parse
import urllib.request
from pathlib import Path

PLUGIN_DIR = Path(__file__).resolve().parent


def _detect_default_repo_dir() -> Path:
    """Locate the release-center server directory for bundled or in-repo layouts."""
    # Prefer full source checkout (PLUGIN_DIR.parent) when present so rebuilds never collide with bundled server dirs
    for cand in (PLUGIN_DIR.parent, PLUGIN_DIR, PLUGIN_DIR / "server", PLUGIN_DIR.parent / "server"):
        if (cand / "backend" / "app" / "main.py").is_file():
            return cand
    return PLUGIN_DIR.parent


DEFAULT_REPO_DIR = _detect_default_repo_dir()

ENV_MAP = {
    "repo_dir": "RC_REPO_DIR",
    "workspace_dir": "RC_WORKSPACE_DIR",
    "data_dir": "RC_DATA_DIR",
    "config_dir": "RC_CONFIG_DIR",
    "static_dir": "RC_STATIC_DIR",
    "host": "RC_HOST",
    "port": "RC_PORT",
    "python_bin": "RC_PYTHON_BIN",
    "default_branch": "RC_DEFAULT_BRANCH",
    "maven_bin": "RC_MAVEN_BIN",
    "npm_bin": "RC_NPM_BIN",
    "pnpm_bin": "RC_PNPM_BIN",
    "maven_repo": "RC_MAVEN_REPO",
    "maven_extra_args": "RC_MAVEN_EXTRA_ARGS",
    "maven_jvm_opts": "RC_MAVEN_JVM_OPTS",
    "java_home": "RC_JAVA_HOME",
    "use_maven_settings": "RC_USE_MAVEN_SETTINGS",
    "maven_test_skip": "RC_MAVEN_TEST_SKIP",
    "web_enabled": "RC_WEB_ENABLED",
    "frontend_pm": "RC_FRONTEND_PM",
    "frontend_build_script": "RC_FRONTEND_BUILD_SCRIPT",
    "frontend_prod_script": "RC_FRONTEND_PROD_SCRIPT",
    "backend_dir_name": "RC_BACKEND_DIR_NAME",
    "frontend_dir_name": "RC_FRONTEND_DIR_NAME",
}


def _safe_home() -> Path:
    for key in ("USERPROFILE", "HOME"):
        val = os.environ.get(key)
        if val:
            return Path(val)
    try:
        return Path.home()
    except Exception:
        return Path.cwd()


def plugin_home() -> Path:
    raw = os.environ.get("RELEASE_CENTER_PLUGIN_HOME", "").strip()
    return Path(raw).expanduser() if raw else (_safe_home() / ".release-center-plugin")


def user_config_path() -> Path:
    raw = os.environ.get("RELEASE_CENTER_PLUGIN_CONFIG", "").strip()
    return Path(raw).expanduser() if raw else (plugin_home() / "config.json")


def _parse_bool(val, default=False) -> bool:
    if isinstance(val, bool):
        return val
    if val is None:
        return default
    s = str(val).strip().lower()
    if s in {"1", "true", "yes", "on"}:
        return True
    if s in {"0", "false", "no", "off"}:
        return False
    return default


def _parse_extra_args(val) -> list[str]:
    if isinstance(val, list):
        return [str(x) for x in val if str(x).strip()]
    if isinstance(val, str) and val.strip():
        try:
            return json.loads(val)
        except Exception:
            import shlex
            return shlex.split(val, posix=(os.name != "nt"))
    return []


def resolve_config(overrides: dict | None = None) -> dict:
    cfg: dict = {
        "repo_dir": str(DEFAULT_REPO_DIR),
        "workspace_dir": "",
        "data_dir": str(plugin_home() / "data"),
        "config_dir": "",
        "static_dir": "",
        "host": "127.0.0.1",
        "port": 18765,
        "python_bin": sys.executable,
        "default_branch": "main-dev",
        "maven_bin": "mvn",
        "npm_bin": "npm",
        "pnpm_bin": "pnpm",
        "maven_repo": "",
        "maven_extra_args": [],
        "maven_jvm_opts": "",
        "java_home": os.environ.get("JAVA_HOME", ""),
        "use_maven_settings": True,
        "maven_test_skip": True,
        "web_enabled": False,
        "frontend_pm": "auto",
        "frontend_build_script": "",
        "frontend_prod_script": "",
        "backend_dir_name": "data-platform-server",
        "frontend_dir_name": "data-platform-ui-admin",
    }
    if os.environ.get("RELEASE_CENTER_WORKSPACE_DIR"):
        cfg["workspace_dir"] = os.environ["RELEASE_CENTER_WORKSPACE_DIR"]
    uc_path = user_config_path()
    if uc_path.is_file():
        try:
            data = json.loads(uc_path.read_text(encoding="utf-8"))
            if isinstance(data, dict):
                for k in cfg:
                    if k in data and data[k] is not None:
                        cfg[k] = data[k]
        except Exception as exc:
            raise RuntimeError(f"配置文件读取失败 {uc_path}: {exc}") from exc
    for key, env_key in ENV_MAP.items():
        val = os.environ.get(env_key)
        if val is None:
            continue
        # Allow "" to clear user-config values for path/list/string settings, but never for host/port/python_bin
        if val == "" and key in {"host", "port", "python_bin"}:
            continue
        cfg[key] = val
    if overrides:
        for k, v in overrides.items():
            if v is not None:
                cfg[k] = v

    cfg["repo_dir"] = str(Path(str(cfg["repo_dir"])).expanduser().resolve())
    cfg["data_dir"] = str(Path(str(cfg["data_dir"])).expanduser().resolve())
    cfg["port"] = int(cfg["port"])
    cfg["use_maven_settings"] = _parse_bool(cfg["use_maven_settings"], True)
    cfg["maven_test_skip"] = _parse_bool(cfg["maven_test_skip"], True)
    cfg["web_enabled"] = _parse_bool(cfg["web_enabled"], False)
    cfg["maven_extra_args"] = _parse_extra_args(cfg["maven_extra_args"])
    cfg["config_dir"] = str(Path(str(cfg["config_dir"] or (Path(cfg["repo_dir"]) / "config"))).expanduser().resolve())
    cfg["static_dir"] = str(Path(str(cfg["static_dir"] or (Path(cfg["repo_dir"]) / "frontend" / "dist"))).expanduser().resolve())
    if cfg["workspace_dir"]:
        cfg["workspace_dir"] = str(Path(str(cfg["workspace_dir"])).expanduser().resolve())
    return cfg


def build_backend_env(cfg: dict) -> dict:
    env = os.environ.copy()
    data_dir = Path(cfg["data_dir"])
    data_dir.mkdir(parents=True, exist_ok=True)
    local_settings = {
        "maven_bin": cfg["maven_bin"],
        "npm_bin": cfg["npm_bin"],
        "pnpm_bin": cfg["pnpm_bin"],
        "maven_repo": cfg["maven_repo"],
        "maven_extra_args": cfg["maven_extra_args"],
        "maven_jvm_opts": cfg["maven_jvm_opts"],
        "java_home": cfg["java_home"],
        "use_maven_settings": cfg["use_maven_settings"],
        "maven_test_skip": cfg["maven_test_skip"],
        "web_enabled": cfg["web_enabled"],
        "frontend_pm": cfg["frontend_pm"],
        "frontend_build_script": cfg["frontend_build_script"],
        "frontend_prod_script": cfg["frontend_prod_script"],
        "backend_dir_name": cfg["backend_dir_name"],
        "frontend_dir_name": cfg["frontend_dir_name"],
    }
    if cfg.get("workspace_dir"):
        local_settings["default_workspace_dir"] = cfg["workspace_dir"]
    ls_path = data_dir / "plugin-local-settings.json"
    ls_path.write_text(json.dumps(local_settings, ensure_ascii=False, indent=2), encoding="utf-8")

    base_path = env.get("PATH") or env.get("Path") or ""
    # Windows env vars are case-insensitive: drop "Path" duplicates to avoid PATH/PATH collisions
    if os.name == "nt":
        for k in list(env.keys()):
            if k.lower() == "path":
                env.pop(k, None)
    env["PATH"] = base_path
    extra_bins = []
    if cfg.get("java_home"):
        env["JAVA_HOME"] = cfg["java_home"]
        extra_bins.append(os.path.join(cfg["java_home"], "bin"))
    if extra_bins:
        env["PATH"] = os.pathsep.join(extra_bins) + os.pathsep + base_path
    backend_dir = str(Path(cfg["repo_dir"]) / "backend")
    env["PYTHONPATH"] = backend_dir + (os.pathsep + env["PYTHONPATH"] if env.get("PYTHONPATH") else "")
    env["PYTHONUTF8"] = "1"
    env["PYTHONIOENCODING"] = "utf-8"
    env["RELEASE_CENTER_ROOT"] = cfg["data_dir"]
    env["RELEASE_CENTER_CONFIG_DIR"] = cfg["config_dir"]
    env["RELEASE_CENTER_STATIC_DIR"] = cfg["static_dir"]
    env["RELEASE_CENTER_LOCAL_SETTINGS"] = str(ls_path)
    if cfg.get("workspace_dir"):
        env["RELEASE_CENTER_WORKSPACE_DIR"] = cfg["workspace_dir"]
    return env


def _probe(url: str, timeout: float = 1.2) -> bool:
    try:
        req = urllib.request.Request(url.rstrip("/") + "/api/health", headers={"Accept": "application/json"})
        with urllib.request.urlopen(req, timeout=timeout) as resp:
            if resp.status != 200:
                return False
            data = json.loads(resp.read().decode("utf-8", errors="replace"))
            return isinstance(data, dict) and data.get("service") == "release-center"
    except Exception:
        return False


def _get_json_at(url: str, path: str, timeout: float = 10.0):
    """GET JSON from a known service URL without triggering ensure_server recursion."""
    req = urllib.request.Request(url.rstrip("/") + path, headers={"Accept": "application/json"})
    with urllib.request.urlopen(req, timeout=timeout) as resp:
        raw = resp.read().decode("utf-8", errors="replace")
        return json.loads(raw) if raw else {}


def _active_tasks_at(url: str) -> list[dict]:
    """Directly ask a running service for queued/running tasks; never starts or restarts it."""
    try:
        items = _get_json_at(url, "/api/builds?limit=20", timeout=10)
    except Exception:
        return []
    rows = items if isinstance(items, list) else (items.get("items", []) if isinstance(items, dict) else [])
    return [r for r in rows if isinstance(r, dict) and r.get("status") in {"queued", "running", "cancel_requested"}]


def _running_service_url(cfg: dict) -> str:
    """Locate the currently healthy service without calling ensure_server (no side effects)."""
    data_dir = Path(cfg["data_dir"])
    candidates = []
    state_path = data_dir / "runtime.json"
    if state_path.is_file():
        try:
            saved = json.loads(state_path.read_text(encoding="utf-8"))
            if saved.get("url"):
                candidates.append(saved["url"])
        except Exception:
            pass
    default_url = f"http://{cfg['host']}:{cfg['port']}"
    if default_url not in candidates:
        candidates.append(default_url)
    for cand in candidates:
        if _probe(cand):
            return cand
    return ""


def _find_free_port(host: str, start_port: int) -> int:
    for candidate in range(start_port, min(start_port + 50, 65535)):
        try:
            with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as s:
                s.setsockopt(socket.SOL_SOCKET, socket.SO_REUSEADDR, 1)
                s.bind((host, candidate))
                return candidate
        except OSError:
            continue
    with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as s:
        s.bind((host, 0))
        return s.getsockname()[1]


def _config_fingerprint(cfg: dict) -> str:
    keys = [
        "repo_dir", "config_dir", "static_dir", "data_dir", "python_bin",
        "maven_bin", "npm_bin", "pnpm_bin", "maven_repo", "maven_extra_args",
        "maven_jvm_opts", "java_home", "use_maven_settings", "maven_test_skip", "web_enabled",
        "frontend_pm", "frontend_build_script", "frontend_prod_script", "backend_dir_name",
        "frontend_dir_name", "workspace_dir",
    ]
    payload = json.dumps({k: cfg.get(k) for k in keys}, sort_keys=True, ensure_ascii=False)
    return hashlib.sha256(payload.encode("utf-8")).hexdigest()[:16]


def ensure_server(overrides: dict | None = None) -> dict:
    cfg = resolve_config(overrides)
    data_dir = Path(cfg["data_dir"])
    (data_dir / "logs").mkdir(parents=True, exist_ok=True)
    state_path = data_dir / "runtime.json"

    candidates = []
    if state_path.is_file():
        try:
            saved = json.loads(state_path.read_text(encoding="utf-8"))
            if saved.get("url"):
                candidates.append(saved["url"])
        except Exception:
            pass
    default_url = f"http://{cfg['host']}:{cfg['port']}"
    if default_url not in candidates:
        candidates.append(default_url)
    want_fp = _config_fingerprint(cfg)
    saved_fp = None
    if state_path.is_file():
        try:
            sj = json.loads(state_path.read_text(encoding="utf-8"))
            saved_fp = sj.get("fp")
        except Exception:
            pass
    default_url = f"http://{cfg['host']}:{cfg['port']}"
    url = None
    for cand in candidates:
        if _probe(cand):
            url = cand
            break
    if url is not None:
        # Restart on mismatched build params only when no build is active; also unify non-default port back to configured port
        need_restart = (saved_fp is not None and saved_fp != want_fp) or (url != default_url)
        if need_restart:
            busy = _active_tasks_at(url)
            if busy or not stop_managed_service(cfg["data_dir"]):
                return {"ok": True, "url": url, "started": False, "stale_config": True, "data_dir": cfg["data_dir"], "config": public_config(cfg)}
            # Stopped cleanly: fall through to start fresh backend below on preferred port
        else:
            return {"ok": True, "url": url, "started": False, "data_dir": cfg["data_dir"], "config": public_config(cfg)}

    port = _find_free_port(cfg["host"], cfg["port"])
    url = f"http://{cfg['host']}:{port}"
    backend_cwd = Path(cfg["repo_dir"]) / "backend"
    if not (backend_cwd / "app" / "main.py").is_file():
        raise RuntimeError(f"release-center 后端目录不存在: {backend_cwd}（请检查 repo_dir 配置）")

    log_file = open(data_dir / "logs" / "service.log", "a", encoding="utf-8")
    argv = [
        str(cfg["python_bin"]), "-m", "uvicorn", "app.main:app",
        "--host", cfg["host"], "--port", str(port), "--log-level", "info",
    ]
    popen_kwargs = {
        "cwd": str(backend_cwd),
        "env": build_backend_env(cfg),
        "stdin": subprocess.DEVNULL,
        "stdout": log_file,
        "stderr": subprocess.STDOUT,
    }
    if os.name == "nt":
        # CREATE_NO_WINDOW (0x08000000) | CREATE_NEW_PROCESS_GROUP (0x00000200):
        # Gives child console tools (git/ssh/cmd) a private hidden console instead of zero console,
        # avoiding STATUS_CONTROL_C_EXIT (0xC000013A) in grandchildren, and isolates Ctrl+C signals.
        popen_kwargs["creationflags"] = 0x08000000 | 0x00000200
    else:
        popen_kwargs["start_new_session"] = True
    try:
        proc = subprocess.Popen(argv, **popen_kwargs)
    finally:
        log_file.close()

    deadline = time.monotonic() + 45
    while time.monotonic() < deadline:
        if _probe(url):
            state_path.write_text(
                json.dumps({"url": url, "pid": proc.pid, "port": port, "fp": want_fp, "started_at": time.time()}, indent=2),
                encoding="utf-8",
            )
            return {"ok": True, "url": url, "started": True, "pid": proc.pid, "data_dir": cfg["data_dir"], "config": public_config(cfg)}
        if proc.poll() is not None:
            log_tail = (data_dir / "logs" / "service.log").read_text(encoding="utf-8", errors="replace")[-3000:]
            raise RuntimeError(f"release-center 服务启动失败（退出码 {proc.returncode}）。日志:\n{log_tail}")
        time.sleep(0.4)
    raise RuntimeError(f"release-center 服务启动超时: {url}，请查看 {data_dir / 'logs' / 'service.log'}")


def load_user_config_file() -> dict:
    p = user_config_path()
    if p.is_file():
        try:
            d = json.loads(p.read_text(encoding="utf-8"))
            return d if isinstance(d, dict) else {}
        except Exception:
            return {}
    return {}


BACKEND_ENV_KEYS = {
    "maven_bin", "npm_bin", "pnpm_bin", "maven_repo", "maven_extra_args",
    "maven_jvm_opts", "java_home", "use_maven_settings", "maven_test_skip", "web_enabled", "frontend_pm",
    "frontend_build_script", "frontend_prod_script", "backend_dir_name",
    "frontend_dir_name", "python_bin", "repo_dir", "config_dir", "static_dir",
    "workspace_dir",
}


def _powershell_exe() -> str:
    root = os.environ.get("SystemRoot") or os.environ.get("windir") or r"C:\Windows"
    cand = os.path.join(root, "System32", "WindowsPowerShell", "v1.0", "powershell.exe")
    return cand if os.path.isfile(cand) else "powershell.exe"


def stop_managed_service(data_dir: str) -> bool:
    """Stop the release-center backend recorded in runtime.json (never kills unrelated processes)."""
    state_path = Path(data_dir) / "runtime.json"
    if not state_path.is_file():
        return False
    try:
        saved = json.loads(state_path.read_text(encoding="utf-8"))
    except Exception:
        state_path.unlink(missing_ok=True)
        return False
    pid = saved.get("pid")
    stopped = False
    if pid:
        if os.name == "nt":
            # Verify target process command line belongs to uvicorn before stopping
            try:
                check = subprocess.run(
                    [_powershell_exe(), "-NoProfile", "-Command",
                     f"(Get-CimInstance Win32_Process -Filter 'ProcessId = {int(pid)}').CommandLine"],
                    capture_output=True, text=True, timeout=15,
                )
                cmdline = check.stdout or ""
            except Exception:
                cmdline = ""
            if "uvicorn" in cmdline and "app.main" in cmdline:
                subprocess.run(["taskkill", "/F", "/T", "/PID", str(int(pid))], capture_output=True, timeout=15)
                stopped = True
        else:
            try:
                os.kill(int(pid), 15)
                stopped = True
            except Exception:
                pass
    state_path.unlink(missing_ok=True)
    time.sleep(1.0 if stopped else 0.1)
    return stopped


def _apply_saved_config_env(clean: dict) -> None:
    """Keep RC_* env in this process in sync with freshly saved values.

    Hosts such as the DSH plugin pass the effective config back through RC_* env
    variables. Without updating them here, stale env values (which take precedence
    over the config file) would mask the values just saved and prevent auto-restart
    and immediate effect.
    """
    for key, value in clean.items():
        env_key = ENV_MAP.get(key)
        if not env_key:
            continue
        if key in {"host", "port", "python_bin"} and (value is None or str(value).strip() == ""):
            continue
        if value is None or (isinstance(value, str) and value == ""):
            os.environ.pop(env_key, None)
        elif isinstance(value, bool):
            os.environ[env_key] = "true" if value else "false"
        elif isinstance(value, (list, dict)):
            os.environ[env_key] = json.dumps(value, ensure_ascii=False)
        else:
            os.environ[env_key] = str(value)


def save_user_config_values(values: dict) -> dict:
    """Persist plugin-level config to ~/.release-center-plugin/config.json (never touches host profile files)."""
    clean = {k: v for k, v in values.items() if k in ENV_MAP and v is not None}
    # An empty python_bin means auto-detect: remove it instead of persisting an unusable empty command.
    if "python_bin" in clean and str(clean["python_bin"]).strip() == "":
        clean.pop("python_bin", None)
    p = user_config_path()
    p.parent.mkdir(parents=True, exist_ok=True)
    old_cfg = resolve_config()
    merged = load_user_config_file()
    if "python_bin" in values and str(values.get("python_bin") or "").strip() == "":
        merged.pop("python_bin", None)
    merged.update(clean)
    p.write_text(json.dumps(merged, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    _apply_saved_config_env(clean)
    new_cfg = resolve_config()
    changed_port = (old_cfg.get("port") != new_cfg.get("port")) or (old_cfg.get("host") != new_cfg.get("host"))
    changed_backend = any(old_cfg.get(k) != new_cfg.get(k) for k in BACKEND_ENV_KEYS) or (old_cfg.get("web_enabled") != new_cfg.get("web_enabled"))
    restarted = False
    restart_note = ""
    if changed_backend or changed_port:
        running_url = _running_service_url(old_cfg)
        busy = _active_tasks_at(running_url) if running_url else []
        if busy:
            restart_note = "有正在执行或排队的构建任务，新构建环境参数将在这些任务完成后重启服务时生效（当前端口配置立即保存）。"
        else:
            try:
                stop_managed_service(old_cfg["data_dir"])
                srv = ensure_server({"port": new_cfg["port"], "host": new_cfg["host"]})
                restarted = True
                restart_note = f"打包服务已自动重启使新参数立即生效：{srv['url']}"
            except Exception as exc:
                restart_note = f"配置已保存到文件，自动重启服务未执行（{exc}）。重启会话或手动重启服务后生效。"
    return {
        "ok": True,
        "config_file": str(p),
        "saved": clean,
        "effective": public_config(resolve_config()),
        "service_restarted": restarted,
        "note": restart_note or "配置已保存并立即生效。",
    }


def public_config(cfg: dict) -> dict:
    keys = {
        "repo_dir", "workspace_dir", "data_dir", "config_dir", "static_dir",
        "host", "port", "default_branch", "maven_bin", "npm_bin", "pnpm_bin",
        "maven_repo", "maven_extra_args", "maven_jvm_opts", "java_home",
        "use_maven_settings", "maven_test_skip", "web_enabled", "frontend_pm", "frontend_build_script",
        "frontend_prod_script", "backend_dir_name", "frontend_dir_name",
    }
    return {k: v for k, v in cfg.items() if k in keys}


def api_call(cfg: dict, method: str, path: str, body: dict | None = None, query: dict | None = None, timeout: float = 180):
    srv = ensure_server({"data_dir": cfg["data_dir"], "repo_dir": cfg["repo_dir"], "port": cfg["port"], "host": cfg["host"]})
    url = srv["url"].rstrip("/") + path
    if query:
        qs = urllib.parse.urlencode({k: v for k, v in query.items() if v is not None and v != ""})
        if qs:
            url += "?" + qs
    data = json.dumps(body, ensure_ascii=False).encode("utf-8") if body is not None else None
    headers = {"Accept": "application/json"}
    if data is not None:
        headers["Content-Type"] = "application/json"
        headers["x-requested-with"] = "release-center"
    req = urllib.request.Request(url, data=data, headers=headers, method=method)
    try:
        with urllib.request.urlopen(req, timeout=timeout) as resp:
            raw = resp.read().decode("utf-8", errors="replace")
            return json.loads(raw) if raw else {}
    except urllib.error.HTTPError as exc:
        detail = exc.read().decode("utf-8", errors="replace")
        try:
            parsed = json.loads(detail)
            msg = parsed.get("detail", detail) if isinstance(parsed, dict) else detail
        except Exception:
            msg = detail
        raise RuntimeError(f"HTTP {exc.code}: {msg}") from None


def _load_repo_modules(cfg: dict) -> dict[str, list[dict]]:
    repos_path = Path(cfg["config_dir"]) / "repos.json"
    repos = json.loads(repos_path.read_text(encoding="utf-8"))
    return {r["id"]: r.get("modules", []) for r in repos}


def normalize_modules(module_inputs, available: list[dict]) -> list[str] | None:
    if module_inputs is None or module_inputs == []:
        return None
    if not isinstance(module_inputs, list):
        raise RuntimeError("backend_modules 必须是字符串数组")
    by_id = {m["id"]: m for m in available}
    ordered_ids = [m["id"] for m in available]
    selected: set[str] = set()
    for raw in module_inputs:
        s = str(raw).strip()
        if not s:
            continue
        for token in s.split(","):
            token = token.strip()
            if not token:
                continue
            if token in by_id:
                selected.add(token)
                continue
            matched = False
            for m in available:
                parts = [p.strip() for p in m.get("reactor", "").split(",") if p.strip()]
                for p in parts:
                    if token == p or token in p or p.startswith(token + "/"):
                        selected.add(m["id"])
                        matched = True
                        break
                if matched:
                    break
            if not matched:
                valid = ", ".join(ordered_ids)
                raise RuntimeError(f"未知模块 {token}，可选模块 id: {valid}（也可传 reactor 路径前缀）")
    return [mid for mid in ordered_ids if mid in selected] or None


def _build_body(args: dict, cfg: dict) -> dict:
    ws = args.get("workspace_dir")
    if ws is None:
        ws = cfg.get("workspace_dir", "")
    backend_enabled = bool(args.get("backend_enabled", True))
    frontend_enabled = bool(args.get("frontend_enabled", False))
    if args.get("backend") and isinstance(args["backend"], dict):
        b = args["backend"]
        backend_enabled = bool(b.get("enabled", backend_enabled))
    else:
        b = {}
    if args.get("frontend") and isinstance(args["frontend"], dict):
        f = args["frontend"]
        frontend_enabled = bool(f.get("enabled", frontend_enabled))
    else:
        f = {}
    avail = _load_repo_modules(cfg)
    repo_modules = normalize_modules(
        args.get("backend_modules") if args.get("backend_modules") is not None else b.get("modules"),
        avail.get("backend", []),
    )
    body = {
        "environment": args.get("environment", "test"),
        "note": args.get("note", ""),
        "workspace_dir": ws or "",
        "backend": {
            "enabled": backend_enabled,
            "branch": args.get("backend_branch") or b.get("branch") or cfg["default_branch"],
        },
        "frontend": {
            "enabled": frontend_enabled,
            "branch": args.get("frontend_branch") or f.get("branch") or cfg["default_branch"],
        },
    }
    sha_b = args.get("backend_expected_sha") or b.get("expected_sha")
    sha_f = args.get("frontend_expected_sha") or f.get("expected_sha")
    if sha_b:
        body["backend"]["expected_sha"] = sha_b
    if sha_f:
        body["frontend"]["expected_sha"] = sha_f
    if repo_modules is not None:
        body["backend"]["modules"] = repo_modules
    return body


TERMINAL = {"success", "failed", "cancelled"}


def _base_url(cfg: dict) -> str:
    if cfg.get("_url"):
        return cfg["_url"]
    return ensure_server({"data_dir": cfg["data_dir"], "repo_dir": cfg["repo_dir"], "port": cfg["port"], "host": cfg["host"]})["url"]


def _summarize_task(cfg: dict, task: dict, log_tail_chars: int = 0) -> dict:
    url = _base_url(cfg)
    plan = task.get("plan") or {}
    summary = {
        "task_id": task.get("id"),
        "status": task.get("status"),
        "error": task.get("error"),
        "is_latest_success": bool(task.get("is_latest_success")),
        "can_delete": bool(task.get("can_delete")),
        "delete_block_reason": task.get("delete_block_reason") or "",
        "created_at": task.get("created_at"),
        "started_at": task.get("started_at"),
        "finished_at": task.get("finished_at"),
        "artifact_dir": task.get("artifact_dir"),
        "artifacts": [
            {"name": a.get("filename"), "kind": a.get("kind"), "size": a.get("size"), "path": str(Path(task.get("artifact_dir", "")) / a.get("relative_path", ""))}
            for a in task.get("artifacts", [])
        ],
        "plan_summary": {
            "environment": plan.get("environment"),
            "local_mode": plan.get("local_mode"),
            "workspace_dir": plan.get("workspace_dir"),
            "backend": ({"branch": plan["backend"]["branch"], "short_sha": plan["backend"].get("short_sha"),
                         "modules": [m["id"] for m in plan["backend"].get("modules", [])]} if plan.get("backend") else None),
            "frontend": ({"branch": plan["frontend"]["branch"], "short_sha": plan["frontend"].get("short_sha")} if plan.get("frontend") else None),
        },
        "web_url": url,
    }
    if log_tail_chars > 0 and task.get("id"):
        try:
            lg = api_call(cfg, "GET", f"/api/builds/{task['id']}/log", query={"tail_bytes": max(log_tail_chars, 4096)})
            content = lg.get("content", "")
            summary["log_tail"] = content[-log_tail_chars:] if len(content) > log_tail_chars else content
        except Exception as exc:
            summary["log_error"] = str(exc)
    return summary


def _wait_task(cfg: dict, task_id: str, timeout_seconds: int, poll_interval: int, log_tail_chars: int) -> dict:
    timeout_seconds = max(1, min(timeout_seconds, 3600))
    poll_interval = max(1, min(poll_interval, 30))
    deadline = time.monotonic() + timeout_seconds
    detail = api_call(cfg, "GET", f"/api/builds/{task_id}")
    while detail.get("status") not in TERMINAL and time.monotonic() < deadline:
        time.sleep(min(poll_interval, max(0.5, deadline - time.monotonic())))
        detail = api_call(cfg, "GET", f"/api/builds/{task_id}")
    done = detail.get("status") in TERMINAL
    summary = _summarize_task(cfg, detail, log_tail_chars if done else 1500)
    summary["wait_completed"] = done
    if not done:
        summary["hint"] = "构建仍在进行中，可再次调用 rc_wait（小 timeout_seconds）或 rc_build_status / rc_logs 轮询。"
    return summary


def _git_env() -> dict:
    env = os.environ.copy()
    env["GIT_TERMINAL_PROMPT"] = "0"
    env["GIT_CONFIG_COUNT"] = "1"
    env["GIT_CONFIG_KEY_0"] = "core.quotepath"
    env["GIT_CONFIG_VALUE_0"] = "false"
    return env


def _git_run(repo: Path, args: list[str], timeout: int = 30) -> str:
    try:
        p = subprocess.run(["git", "-C", str(repo), *args], capture_output=True, text=True, encoding="utf-8", errors="replace", timeout=timeout, env=_git_env())
    except FileNotFoundError:
        raise RuntimeError("未找到 git 可执行文件，请确认 git 已安装并加入 PATH")
    except subprocess.TimeoutExpired:
        raise RuntimeError(f"git 命令执行超时（>{timeout}s）")
    if p.returncode != 0:
        raise RuntimeError(f"git 失败（exit={p.returncode}）: {((p.stderr or p.stdout) or '').strip()[:500]}")
    return p.stdout


def _resolve_repo_dir(args: dict, cfg: dict) -> Path:
    raw = args.get("repo_path")
    raw = raw.strip() if isinstance(raw, str) else ""
    if raw:
        p = Path(raw).expanduser().resolve()
    else:
        repo_id = str(args.get("repo_id") or "backend").strip()
        ws = str(args.get("workspace_dir") or cfg.get("workspace_dir") or "").strip()
        sub_name = cfg.get("backend_dir_name", "data-platform-server") if repo_id == "backend" else cfg.get("frontend_dir_name", "data-platform-ui-admin")
        if ws:
            cand = Path(ws).expanduser().resolve() / sub_name
            p = cand if cand.is_dir() else Path(ws).expanduser().resolve()
        else:
            p = Path.cwd().resolve()
    if not p.is_dir():
        raise RuntimeError(f"仓库目录不存在: {p}")
    return p


def _safe_git_ref(val, label: str = "ref") -> str:
    s = str(val or "").strip()
    if s.startswith("-"):
        raise RuntimeError(f"{label} 不能以 - 开头（防止参数注入）: {s}")
    return s


def git_read_tool(name: str, args: dict, cfg: dict) -> dict:
    """Read-only git operations for MCP / Zcode / Codex / DSH (pure subprocess, never mutates repo)."""
    try:
        repo = _resolve_repo_dir(args, cfg)
        _git_run(repo, ["rev-parse", "--git-dir"])

        if name == "rc_git_log":
            limit = max(1, min(int(args.get("limit") or 30), 200))
            skip = max(0, int(args.get("skip") or 0))
            fmt = "%H%x1f%h%x1f%P%x1f%an%x1f%aI%x1f%s%x1f%D"
            cmd = ["log", f"--pretty=format:{fmt}%x1e", f"--max-count={limit + 1}", f"--skip={skip}"]
            if args.get("all_branches"):
                cmd.append("--all")
            elif args.get("rev"):
                cmd.append(_safe_git_ref(args["rev"], "rev"))
            if args.get("author"):
                cmd.append("--author=" + str(args["author"]).replace("\n", "")[:120])
            if args.get("text"):
                t = str(args["text"])[:120]
                # Match either subject grep or exact hex hash prefix
                import re as _re
                if _re.fullmatch(r"[0-9a-fA-F]{4,40}", t):
                    pass
                else:
                    cmd.extend(["--grep", t, "--fixed-strings"])
            path_arg = args.get("path")
            if path_arg:
                if str(path_arg).startswith("-"):
                    raise RuntimeError("path 不能以 - 开头")
                cmd.extend(["--", str(path_arg)])
            out = _git_run(repo, cmd)
            rows = [r for r in out.split("\x1e") if r.strip()]
            commits = []
            for r in rows:
                parts = r.strip("\r\n").split("\x1f")
                if len(parts) < 7:
                    continue
                commits.append({
                    "hash": parts[0], "short_hash": parts[1], "parents": parts[2].split() if parts[2] else [],
                    "author": parts[3], "date": parts[4], "subject": parts[5],
                    "refs": [x.strip() for x in parts[6].split(",") if x.strip()],
                })
            if args.get("text"):
                t = str(args["text"]).lower()
                commits = [c for c in commits if t in c["subject"].lower() or t in c["hash"].lower() or t in c["short_hash"].lower()]
            has_more = len(commits) > limit
            return {"repo": str(repo), "count": min(len(commits), limit), "has_more": has_more, "commits": commits[:limit]}

        if name == "rc_git_branches":
            current = _git_run(repo, ["rev-parse", "--abbrev-ref", "HEAD"]).strip()
            fmt = "%(refname:short)%09%(refname)%09%(objectname:short)%09%(upstream:short)%09%(subject)"
            out = _git_run(repo, ["for-each-ref", f"--format={fmt}", "refs/heads", "refs/remotes", "refs/tags"])
            local, remote, tags = [], [], []
            for line in out.splitlines():
                cols = line.split("\t")
                if len(cols) < 5:
                    continue
                short_name, full_ref, sha, upstream, subj = cols[0], cols[1], cols[2], cols[3], cols[4]
                if full_ref.startswith("refs/heads/"):
                    local.append({"name": short_name, "current": short_name == current, "short_sha": sha, "upstream": upstream or None, "subject": subj})
                elif full_ref.startswith("refs/remotes/"):
                    if not short_name.endswith("/HEAD"):
                        remote.append({"name": short_name, "short_sha": sha, "subject": subj})
                else:
                    tags.append({"name": short_name, "short_sha": sha, "subject": subj})
            return {"repo": str(repo), "current_branch": current, "local": local, "remote": remote, "tags": tags}

        if name == "rc_git_commit_detail":
            sha = _safe_git_ref(args.get("hash") or "HEAD", "hash")
            fmt = "%H%x1f%h%x1f%an%x1f%ae%x1f%aI%x1f%s%x1f%b"
            meta = _git_run(repo, ["show", "-s", f"--pretty=format:{fmt}", sha]).split("\x1f")
            numstat = _git_run(repo, ["show", "--numstat", "--pretty=format:", sha])
            files = []
            for ln in numstat.splitlines():
                cols = ln.split("\t")
                if len(cols) >= 3 and cols[0] and cols[1]:
                    files.append({"additions": cols[0], "deletions": cols[1], "path": cols[-1]})
            return {
                "hash": meta[0] if meta else sha, "short_hash": meta[1] if len(meta) > 1 else sha[:8],
                "author": meta[2] if len(meta) > 2 else "", "email": meta[3] if len(meta) > 3 else "",
                "date": meta[4] if len(meta) > 4 else "", "subject": meta[5] if len(meta) > 5 else "",
                "body": meta[6] if len(meta) > 6 else "", "files": files,
            }

        if name == "rc_git_diff":
            cmd = ["diff", "--no-color"]
            if args.get("hash"):
                cmd = ["show", "--pretty=format:", "--no-color", _safe_git_ref(args["hash"], "hash")]
            elif args.get("staged"):
                cmd.append("--cached")
            if args.get("path"):
                p_arg = str(args["path"])
                if p_arg.startswith("-"):
                    raise RuntimeError("path 不能以 - 开头")
                cmd.extend(["--", p_arg])
            diff = _git_run(repo, cmd, timeout=60)
            truncated = len(diff) > 300000
            if truncated:
                diff = diff[:300000] + "\n... (diff 过长已截断，请用 path 参数指定单个文件查看) ...\n"
            return {"repo": str(repo), "diff": diff, "truncated": truncated}

        return {"error": f"未知 git 工具: {name}"}
    except RuntimeError as exc:
        return {"error": str(exc)}


def call_tool(name: str, args: dict | None = None, config_overrides: dict | None = None) -> dict:
    args = args or {}
    cfg = resolve_config(config_overrides)
    if name in {"rc_git_log", "rc_git_branches", "rc_git_diff", "rc_git_commit_detail"}:
        return git_read_tool(name, args, cfg)
    try:
        if name == "rc_config_get":
            return {"config_file": str(user_config_path()), "effective": public_config(cfg), "file_values": load_user_config_file()}
        if name == "rc_config_set":
            values = args.get("values") if isinstance(args.get("values"), dict) else {k: v for k, v in args.items() if k in ENV_MAP and v is not None}
            if not values:
                return {"error": "请通过 values 对象传入要修改的配置项（例如 values: {maven_repo: 'D:/m2'}）"}
            return save_user_config_values(values)
        if name == "rc_service_status":
            srv = ensure_server(config_overrides)
            cfg["_url"] = srv["url"]
            runtime = api_call(cfg, "GET", "/api/runtime")
            recent = api_call(cfg, "GET", "/api/builds", query={"limit": 5})
            rows = recent if isinstance(recent, list) else recent.get("items", [])
            return {
                "ok": True, "url": srv["url"], "started_by_this_call": srv["started"],
                "config": srv["config"], "runtime": runtime,
                "recent_builds": [{"task_id": t.get("id"), "status": t.get("status")} for t in rows],
            }
        if name == "rc_policy_get":
            policy_path = Path(cfg["config_dir"]) / "branch-policy.json"
            policy = json.loads(policy_path.read_text(encoding="utf-8")) if policy_path.is_file() else {}
            return {"policy": policy, "policy_file": str(policy_path)}
        srv = ensure_server(config_overrides)
        cfg["_url"] = srv["url"]
        if name == "rc_policy_set":
            body = args.get("policy") if isinstance(args.get("policy"), dict) else args
            return api_call(cfg, "PUT", "/api/policy", body=body)
        if name == "rc_workspace_inspect":
            ws = args.get("workspace_dir")
            if ws is None:
                ws = cfg.get("workspace_dir", "")
            return api_call(cfg, "GET", "/api/workspace/inspect", query={"path": ws})
        if name == "rc_repos":
            repos = api_call(cfg, "GET", "/api/repos")
            policy_path = Path(cfg["config_dir"]) / "branch-policy.json"
            policy = json.loads(policy_path.read_text(encoding="utf-8")) if policy_path.is_file() else {}
            return {"repos": repos, "branch_policy": policy, "default_workspace_dir": cfg.get("workspace_dir", "")}
        if name == "rc_branches":
            repo_id = args.get("repo_id", "backend")
            ws = args.get("workspace_dir")
            if ws is None:
                ws = cfg.get("workspace_dir", "")
            return api_call(cfg, "GET", f"/api/repos/{repo_id}/refs", query={"workspace_dir": ws})
        if name == "rc_preview":
            body = _build_body(args, cfg)
            return api_call(cfg, "POST", "/api/builds/preview", body=body)
        if name == "rc_build":
            body = _build_body(args, cfg)
            task = api_call(cfg, "POST", "/api/builds", body=body)
            task_id = task["id"]
            if args.get("wait"):
                return _wait_task(cfg, task_id, int(args.get("wait_timeout_seconds", 600)), int(args.get("poll_interval_seconds", 5)), int(args.get("log_tail_chars", 3000)))
            detail = api_call(cfg, "GET", f"/api/builds/{task_id}")
            return _summarize_task(cfg, detail)
        if name == "rc_wait":
            return _wait_task(cfg, args["task_id"], int(args.get("timeout_seconds", 45)), int(args.get("poll_interval_seconds", 4)), int(args.get("log_tail_chars", 3000)))
        if name == "rc_builds":
            items = api_call(cfg, "GET", "/api/builds", query={"limit": int(args.get("limit", 10))})
            rows = items if isinstance(items, list) else items.get("items", [])
            return {"items": [_summarize_task(cfg, x) for x in rows]}
        if name == "rc_build_status":
            detail = api_call(cfg, "GET", f"/api/builds/{args['task_id']}")
            return _summarize_task(cfg, detail, int(args.get("log_tail_chars", 0) or 0))
        if name == "rc_logs":
            q = {}
            if args.get("offset") is not None:
                q["offset"] = int(args["offset"])
            else:
                q["tail_bytes"] = int(args.get("tail_bytes", 32768))
            return api_call(cfg, "GET", f"/api/builds/{args['task_id']}/log", query=q)
        if name == "rc_cancel":
            detail = api_call(cfg, "POST", f"/api/builds/{args['task_id']}/cancel", body={})
            return _summarize_task(cfg, detail)
        if name == "rc_open_artifacts":
            target = args.get("target", "folder")
            return api_call(cfg, "POST", f"/api/builds/{args['task_id']}/open-artifacts", body={"target": target})
        if name == "rc_delete_build":
            task_id = str(args.get("task_id") or "").strip()
            if not task_id:
                return {"error": "task_id 不能为空", "tool": name}
            return api_call(cfg, "DELETE", f"/api/builds/{urllib.parse.quote(task_id, safe='')}", body={})
        raise RuntimeError(f"未知工具: {name}")
    except RuntimeError as exc:
        return {"error": str(exc), "tool": name}


def _schema(props: dict, required: list[str] | None = None) -> dict:
    out = {"type": "object", "properties": props, "additionalProperties": False}
    if required:
        out["required"] = required
    return out


COMMON_BUILD_PROPS = {
    "workspace_dir": {"type": "string", "description": "本地工程所在目录（其下为前后端工程目录）。省略时使用插件配置的 workspace_dir。"},
    "environment": {"type": "string", "enum": ["test", "prod"], "description": "打包环境：test=测试打包，prod=生产打包（prod 仅允许生产分支）。默认 test。"},
    "note": {"type": "string", "description": "本次构建备注说明"},
    "backend_enabled": {"type": "boolean", "description": "是否打包后端，默认 true"},
    "backend_branch": {"type": "string", "description": "后端分支名，默认取插件 default_branch（如 feat-integration-test 或 main-dev，需按团队约定确认）"},
    "backend_modules": {"type": "array", "items": {"type": "string"}, "description": "后端模块：模块 id（如 gateway、app-module）或 reactor 路径前缀，自动去重合并；省略则打全部模块"},
    "backend_expected_sha": {"type": "string", "description": "可选：锁定后端远程提交 SHA。若远程已变化则拒绝构建（409）"},
    "frontend_enabled": {"type": "boolean", "description": "是否打包前端，默认 false（只打改动涉及的一端）"},
    "frontend_branch": {"type": "string", "description": "前端分支名，默认取插件 default_branch"},
    "frontend_expected_sha": {"type": "string", "description": "可选：锁定前端远程提交 SHA"},
}

TOOL_SPECS = [
    {"name": "rc_git_log", "description": "只读查询本地 Git 仓库提交历史（支持分支/提交、全分支、作者、关键字与文件路径过滤），返回 SHA、作者、时间、标题与引用标签。", "inputSchema": _schema({"repo_path": {"type": "string", "description": "仓库目录（与 repo_id 二选一）"}, "repo_id": {"type": "string", "enum": ["backend", "frontend"], "description": "使用打包仓库后端/前端（结合 workspace_dir）"}, "workspace_dir": {"type": "string", "description": "工作区目录"}, "rev": {"type": "string", "description": "分支名或提交哈希，默认当前 HEAD"}, "all_branches": {"type": "boolean", "description": "查询所有本地与远程分支历史"}, "text": {"type": "string", "description": "按提交标题或哈希关键字过滤"}, "author": {"type": "string", "description": "按作者过滤"}, "path": {"type": "string", "description": "按仓库内文件路径过滤"}, "limit": {"type": "integer", "description": "返回条数，默认 30，最大 200"}})},
    {"name": "rc_git_branches", "description": "只读列出本地 Git 仓库的本地分支、远程分支与标签，包含当前分支标记与上游跟踪信息。", "inputSchema": _schema({"repo_path": {"type": "string"}, "repo_id": {"type": "string", "enum": ["backend", "frontend"]}, "workspace_dir": {"type": "string"}})},
    {"name": "rc_git_commit_detail", "description": "只读查看指定提交的元信息（作者、时间、完整说明）与文件变更统计。", "inputSchema": _schema({"repo_path": {"type": "string"}, "repo_id": {"type": "string", "enum": ["backend", "frontend"]}, "workspace_dir": {"type": "string"}, "hash": {"type": "string", "description": "提交哈希"}}, ["hash"])},
    {"name": "rc_git_diff", "description": "只读查看指定提交、工作区或暂存区的代码 diff 补丁（支持指定单个文件路径）。", "inputSchema": _schema({"repo_path": {"type": "string"}, "repo_id": {"type": "string", "enum": ["backend", "frontend"]}, "workspace_dir": {"type": "string"}, "hash": {"type": "string", "description": "提交哈希（留空看工作区 diff）"}, "path": {"type": "string", "description": "仓库内文件路径"}, "staged": {"type": "boolean", "description": "true 查看已暂存改动"}})},
    {"name": "rc_config_get", "description": "查看打包中心当前生效的所有可配置项（工作区目录、数据/产物目录、Maven 仓库、JDK、工具路径、默认分支、端口等）及配置文件路径。直接在插件/对话中查看配置，无需打开网页。", "inputSchema": _schema({})},
    {"name": "rc_config_set", "description": "直接修改打包中心配置并保存到用户配置文件（无需打开网页、不手改 JSON）。传入 values 对象，可修改键：workspace_dir, data_dir, default_branch, maven_repo, maven_extra_args, java_home, maven_jvm_opts, maven_bin, pnpm_bin, npm_bin, use_maven_settings, maven_test_skip, web_enabled, frontend_pm, frontend_build_script, frontend_prod_script, backend_dir_name, frontend_dir_name, port, python_bin。若打包相关参数变化且无正在执行的任务，会自动重启本地打包服务使其立即生效。仅改端口时服务重启后会用新端口（旧端口释放）。", "inputSchema": _schema({"values": {"type": "object", "description": "要修改的配置键值对（只传需要改的键）"}})},
    {"name": "rc_service_status", "description": "检查打包中心本地服务状态、内部端口、当前生效的可配置路径（工作区、Maven 仓库、JDK、工具路径等）与最近构建（插件内直接查看，无需打开网页）。", "inputSchema": _schema({})},
    {"name": "rc_workspace_inspect", "description": "检查本地工程目录：前后端目录是否存在、当前 Git 分支、HEAD、是否有未提交改动、前端 node_modules 是否已安装。", "inputSchema": _schema({"workspace_dir": {"type": "string", "description": "工作区目录，省略用默认配置"}})},
    {"name": "rc_repos", "description": "列出打包中心已配置的前后端仓库、可选模块（id/reactor 映射）以及分支策略（生产分支、独立分支、归档前缀、磁盘阈值）。", "inputSchema": _schema({})},
    {"name": "rc_branches", "description": "查询远端/本地仓库的分支与最新提交（带分支策略标签）。", "inputSchema": _schema({"repo_id": {"type": "string", "enum": ["backend", "frontend"], "description": "仓库标识"}, "workspace_dir": {"type": "string", "description": "可选本地工作区目录"}}, ["repo_id"])}
    ,{"name": "rc_preview", "description": "预演构建（不执行 Maven/pnpm）：返回计划、锁定 commit SHA 与完整命令行预览。打包前建议先预览确认分支与命令。", "inputSchema": _schema(COMMON_BUILD_PROPS)},
    {"name": "rc_build", "description": "创建异步构建任务。默认立即返回 task_id（不阻塞），随后用 rc_wait / rc_build_status / rc_logs 查询。注意：本地模式下若目标分支等于当前分支，会包含本地未提交改动；切分支时若有未提交改动会保护现场并报错（409）。归档分支与策略禁止分支会被拒绝。", "inputSchema": _schema({**COMMON_BUILD_PROPS, "wait": {"type": "boolean", "description": "是否在本次调用内等待完成，默认 false"}, "wait_timeout_seconds": {"type": "integer", "description": "wait=true 时最长等待秒数，默认 600"}, "log_tail_chars": {"type": "integer", "description": "完成或超时时附带日志尾部字符数，默认 3000"}})}
    ,{"name": "rc_wait", "description": "等待指定构建任务进入终态（success/failed/cancelled），超时则返回当前进度。若宿主 MCP 工具超时较短（如 Codex 默认 60s），把 timeout_seconds 设为 30~45 并循环调用。", "inputSchema": _schema({"task_id": {"type": "string", "description": "构建任务 ID"}, "timeout_seconds": {"type": "integer", "description": "最长等待秒数，默认 45"}, "poll_interval_seconds": {"type": "integer", "description": "轮询间隔秒数，默认 4"}, "log_tail_chars": {"type": "integer", "description": "日志尾部字符数，默认 3000"}}, ["task_id"])}
    ,{"name": "rc_builds", "description": "列出最近的构建任务及状态（含 is_latest_success/can_delete/delete_block_reason；保留最近一次成功构建，失败/已取消的已结束任务可删除，进行中的任务保留）。", "inputSchema": _schema({"limit": {"type": "integer", "description": "返回条数，默认 10"}})}
    ,{"name": "rc_build_status", "description": "查询单个构建任务状态、错误信息、产物路径与下载条目，可选附带日志尾部。", "inputSchema": _schema({"task_id": {"type": "string", "description": "构建任务 ID"}, "log_tail_chars": {"type": "integer", "description": "附带日志尾部字符数，默认 0"}}, ["task_id"])}
    ,{"name": "rc_logs", "description": "读取构建日志尾部（按字节数）或从指定字节 offset 增量读取（用于长构建进度跟踪）。", "inputSchema": _schema({"task_id": {"type": "string", "description": "构建任务 ID"}, "tail_bytes": {"type": "integer", "description": "读取末尾字节数，默认 32768"}, "offset": {"type": "integer", "description": "可选：从该字节偏移量继续读取"}}, ["task_id"])}
    ,{"name": "rc_cancel", "description": "取消正在运行的构建任务并终止其 Maven/pnpm 子进程。", "inputSchema": _schema({"task_id": {"type": "string", "description": "构建任务 ID"}}, ["task_id"])}
    ,{"name": "rc_open_artifacts", "description": "在本机文件管理器中打开构建产物目录（folder）或定位完整物料压缩包（bundle）。仅本机桌面环境可用。", "inputSchema": _schema({"task_id": {"type": "string", "description": "构建任务 ID"}, "target": {"type": "string", "enum": ["folder", "bundle"], "description": "打开目标，默认 folder"}}, ["task_id"])}
    ,{"name": "rc_delete_build", "description": "删除历史构建记录及其产物目录（含日志、JAR、物料包等，不可恢复）。保留最近一次成功构建；失败或已取消的已结束任务可删除；排队、运行、取消中的任务必须保留，不能删除。", "inputSchema": _schema({"task_id": {"type": "string", "description": "历史构建任务 ID（可在 rc_builds 查看）"}}, ["task_id"])}
]


def main() -> None:
    if sys.platform == "win32":
        try:
            sys.stdout.reconfigure(encoding="utf-8")
            sys.stderr.reconfigure(encoding="utf-8")
        except Exception:
            pass
    parser = argparse.ArgumentParser(description="Release Center plugin core")
    parser.add_argument("command", choices=["ensure", "call", "config"])
    parser.add_argument("tool", nargs="?", default="")
    parser.add_argument("args_json", nargs="?", default="{}")
    parser.add_argument("--set", action="append", default=[], help="key=value config override")
    opts = parser.parse_args()
    overrides: dict = {}
    for item in opts.set:
        if "=" in item:
            k, v = item.split("=", 1)
            overrides[k.strip()] = v
    if opts.command == "ensure":
        print(json.dumps(ensure_server(overrides), ensure_ascii=False))
    elif opts.command == "config":
        print(json.dumps(resolve_config(overrides), ensure_ascii=False, indent=2))
    elif opts.command == "call":
        result = call_tool(opts.tool, json.loads(opts.args_json or "{}"), overrides)
        print(json.dumps(result, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()

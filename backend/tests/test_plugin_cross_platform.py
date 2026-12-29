"""Cross-platform and config tests for release-center plugin & backend."""
import json
import os
import sys
from pathlib import Path

import pytest

BACKEND = Path(__file__).resolve().parents[1]
ROOT = BACKEND.parent
sys.path.insert(0, str(BACKEND))
sys.path.insert(0, str(ROOT / "plugin"))

from app.platform_utils import (
    resolve_executable,
    build_popen_argv,
    pick_frontend_script,
    resolve_package_manager,
)
import core


def test_frontend_script_os_matching(tmp_path: Path, monkeypatch):
    (tmp_path / "package.json").write_text(json.dumps({"scripts": {"build": "NODE_OPTIONS=x vue-cli-service build", "build:win": "set NODE_OPTIONS=x && vue-cli-service build", "prod": "NODE_OPTIONS=y vue-cli-service build --mode prod", "prod:win": "set NODE_OPTIONS=y && vue-cli-service build --mode prod"}}), encoding="utf-8")
    monkeypatch.setattr("app.platform_utils.is_windows", lambda: True)
    assert pick_frontend_script(tmp_path, "test") == "build:win"
    assert pick_frontend_script(tmp_path, "prod") == "prod:win"
    assert pick_frontend_script(tmp_path, "test", "custom") == "custom"
    monkeypatch.setattr("app.platform_utils.is_windows", lambda: False)
    assert pick_frontend_script(tmp_path, "test") == "build"
    assert pick_frontend_script(tmp_path, "prod") == "prod"


def test_frontend_script_fallback_to_win_when_only_win_exists(tmp_path: Path, monkeypatch):
    (tmp_path / "package.json").write_text(json.dumps({"scripts": {"build:win": "..."}}), encoding="utf-8")
    monkeypatch.setattr("app.platform_utils.is_windows", lambda: False)
    assert pick_frontend_script(tmp_path, "test") == "build:win"


def test_resolve_executable_ignores_ps1_on_windows_and_cmd_on_posix(tmp_path: Path, monkeypatch):
    cmd_file = tmp_path / "pnpm.CMD"
    ps1_file = tmp_path / "pnpm.ps1"
    cmd_file.write_text("@echo off", encoding="utf-8")
    ps1_file.write_text("echo ps1", encoding="utf-8")
    monkeypatch.setattr("app.platform_utils.shutil.which", lambda name: str(ps1_file) if "ps1" not in name else None)
    monkeypatch.setattr("app.platform_utils.is_windows", lambda: True)
    # Explicit .ps1 with sibling .cmd should resolve sibling .cmd
    resolved = resolve_executable(str(ps1_file))
    assert resolved.lower().endswith(".cmd")
    monkeypatch.setattr("app.platform_utils.is_windows", lambda: False)
    assert not resolve_executable("pnpm.cmd").endswith(".cmd")


def test_build_popen_argv_for_python_scripts_and_cmd(tmp_path: Path):
    py_file = tmp_path / "fake.py"
    py_file.write_text("print(1)", encoding="utf-8")
    argv = build_popen_argv([str(py_file), "--flag"])
    assert argv[0] == sys.executable
    assert argv[1:] == [str(py_file), "--flag"]
    if os.name == "nt":
        cmd_file = tmp_path / "run.cmd"
        cmd_file.write_text("@echo ok", encoding="utf-8")
        c_argv = build_popen_argv([str(cmd_file), "run", "build:win"])
        assert c_argv[0].lower() == "cmd.exe"
        assert "build:win" in c_argv


def test_package_manager_and_npm_run_script(tmp_path: Path, monkeypatch):
    (tmp_path / "package.json").write_text(json.dumps({"scripts": {"build": "vite build"}}), encoding="utf-8")
    assert resolve_package_manager(tmp_path, "npm") == "npm"
    (tmp_path / "package-lock.json").write_text("{}", encoding="utf-8")
    assert resolve_package_manager(tmp_path, "auto") == "npm"


def test_core_config_precedence(tmp_path: Path, monkeypatch):
    cfg_file = tmp_path / "user-config.json"
    cfg_file.write_text(json.dumps({"port": 19191, "workspace_dir": str(tmp_path), "maven_extra_args": "-o -llr -T 4"}), encoding="utf-8")
    monkeypatch.setenv("RELEASE_CENTER_PLUGIN_CONFIG", str(cfg_file))
    monkeypatch.setenv("RC_PORT", "19292")
    c1 = core.resolve_config({"port": 19393})
    assert c1["port"] == 19393  # override beats env
    c2 = core.resolve_config()
    assert c2["port"] == 19292  # env beats user config file
    assert c2["maven_extra_args"] == ["-o", "-llr", "-T", "4"]
    assert c2["workspace_dir"] == str(tmp_path.resolve())


def test_module_normalization_accepts_ids_and_reactor_prefixes():
    avail = [
        {"id": "gateway", "reactor": "platform-gateway-2.0"},
        {"id": "app-module", "reactor": "platform-module-app-module/platform-module-app-module-api,platform-module-app-module/platform-module-app-module-biz"},
    ]
    assert core.normalize_modules(["gateway,app-module", "app-module"], avail) == ["gateway", "app-module"]
    assert core.normalize_modules(["platform-module-app-module"], avail) == ["app-module"]
    with pytest.raises(RuntimeError):
        core.normalize_modules(["nonexistent-mod"], avail)


def test_planner_uses_configured_extra_args_and_os_script(tmp_path: Path):
    from app.config import AppSettings
    from app.local_workspace import resolve_project_dir
    s = AppSettings(
        root=tmp_path / "r", config_dir=ROOT / "config", static_dir=tmp_path / "s",
        maven_bin="mvn", pnpm_bin="pnpm", admin_username="a", admin_password="p", session_secret="x",
        maven_repo=str(tmp_path / "m2"), maven_extra_args=["-o", "-llr", "-T", "4"],
        frontend_pm="npm", java_home="", project_dir_names={"backend": "server", "frontend": "web"},
    )
    s.ensure_directories()
    ws = tmp_path / "ws"
    (ws / "server").mkdir(parents=True)
    (ws / "web").mkdir(parents=True)
    (ws / "web" / "package.json").write_text(json.dumps({"scripts": {"build": "echo b", "build:win": "echo bw"}}), encoding="utf-8")
    assert resolve_project_dir(str(ws), "backend", True, s.effective_project_dir_names) == (ws / "server").resolve()
    assert resolve_project_dir(str(ws), "frontend", True, s.effective_project_dir_names) == (ws / "web").resolve()

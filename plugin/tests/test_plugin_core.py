import json
import sys
from pathlib import Path

import pytest

PLUGIN_DIR = Path(__file__).resolve().parents[1]
if str(PLUGIN_DIR) not in sys.path:
    sys.path.insert(0, str(PLUGIN_DIR))
import core


def test_default_port_is_not_18080(tmp_path, monkeypatch):
    monkeypatch.setenv("RELEASE_CENTER_PLUGIN_CONFIG", str(tmp_path / "none.json"))
    for k in list(core.ENV_MAP.values()):
        monkeypatch.delenv(k, raising=False)
    cfg = core.resolve_config()
    assert cfg["port"] == 18765


def test_config_set_and_get_persists_without_web(tmp_path, monkeypatch):
    cfg_file = tmp_path / "config.json"
    monkeypatch.setenv("RELEASE_CENTER_PLUGIN_CONFIG", str(cfg_file))
    monkeypatch.setattr(core, "stop_managed_service", lambda *a, **k: False)
    monkeypatch.setattr(core, "api_call", lambda *a, **k: [])
    res = core.call_tool("rc_config_set", {"values": {"default_branch": "feat-integration-test", "maven_repo": "D:/m2"}})
    assert res["ok"] is True
    saved = json.loads(cfg_file.read_text(encoding="utf-8"))
    assert saved["default_branch"] == "feat-integration-test"
    got = core.call_tool("rc_config_get", {})
    assert got["file_values"]["maven_repo"] == "D:/m2"


def test_config_set_rejects_unknown_keys(tmp_path, monkeypatch):
    cfg_file = tmp_path / "config.json"
    monkeypatch.setenv("RELEASE_CENTER_PLUGIN_CONFIG", str(cfg_file))
    monkeypatch.setattr(core, "stop_managed_service", lambda *a, **k: False)
    monkeypatch.setattr(core, "api_call", lambda *a, **k: [])
    core.call_tool("rc_config_set", {"values": {"unknown_evil_key": 123, "port": "18766"}})
    saved = json.loads(cfg_file.read_text(encoding="utf-8"))
    assert "unknown_evil_key" not in saved
    assert saved["port"] == "18766"


def test_tools_specs_count_and_config_tools_present():
    names = {t["name"] for t in core.TOOL_SPECS}
    assert "rc_config_get" in names and "rc_config_set" in names
    assert len(core.TOOL_SPECS) == 19
    assert "rc_delete_build" in names
    for n in ("rc_git_log", "rc_git_branches", "rc_git_diff", "rc_git_commit_detail"):
        assert n in names


import subprocess


def _init_git_repo(tmp_path):
    repo = tmp_path / "repo"
    repo.mkdir()
    for cmd in (["init", "-b", "main-dev"], ["config", "user.email", "t@t"], ["config", "user.name", "T"]):
        subprocess.run(["git", "-C", str(repo), *cmd], check=True, capture_output=True)
    (repo / "a.txt").write_text("hello", encoding="utf-8")
    subprocess.run(["git", "-C", str(repo), "add", "a.txt"], check=True, capture_output=True)
    subprocess.run(["git", "-C", str(repo), "commit", "-m", "feat: init"], check=True, capture_output=True)
    (repo / "a.txt").write_text("hello world", encoding="utf-8")
    return repo


def test_git_read_tools_real_execution(tmp_path, monkeypatch):
    monkeypatch.setenv("RELEASE_CENTER_PLUGIN_CONFIG", str(tmp_path / "cfg.json"))
    repo = _init_git_repo(tmp_path)
    log = core.call_tool("rc_git_log", {"repo_path": str(repo), "limit": 5})
    assert "error" not in log, log
    assert log["count"] == 1 and log["commits"][0]["subject"] == "feat: init"
    branches = core.call_tool("rc_git_branches", {"repo_path": str(repo)})
    assert "error" not in branches and branches["current_branch"] == "main-dev"
    sha = log["commits"][0]["hash"]
    det = core.call_tool("rc_git_commit_detail", {"repo_path": str(repo), "hash": sha})
    assert det.get("subject") == "feat: init" and len(det["files"]) == 1
    df = core.call_tool("rc_git_diff", {"repo_path": str(repo), "hash": sha})
    assert "hello" in df["diff"]
    df2 = core.call_tool("rc_git_diff", {"repo_path": str(repo)})
    assert "hello world" in df2["diff"]
    bad = core.call_tool("rc_git_log", {"repo_path": str(repo), "rev": "--output=/tmp/evil"})
    assert "error" in bad


def test_delete_build_tool_calls_delete_endpoint(tmp_path, monkeypatch):
    cfg = {"data_dir": str(tmp_path), "repo_dir": str(tmp_path), "port": 18765, "host": "127.0.0.1"}
    monkeypatch.setattr(core, "resolve_config", lambda overrides=None: dict(cfg))
    monkeypatch.setattr(core, "ensure_server", lambda overrides=None: {"url": "http://127.0.0.1:18765", "started": False, "config": {}})
    calls = []
    def fake_api(config, method, path, body=None, query=None, timeout=180):
        calls.append((method, path, body))
        return {"deleted": True, "task_id": "abc123"}
    monkeypatch.setattr(core, "api_call", fake_api)
    result = core.call_tool("rc_delete_build", {"task_id": "abc123"})
    assert result["deleted"] is True
    assert calls == [("DELETE", "/api/builds/abc123", {})]
    missing = core.call_tool("rc_delete_build", {})
    assert "task_id" in missing.get("error", "")
    summary = core._summarize_task(dict(cfg), {
        "id": "old-task", "status": "success", "is_latest_success": False, "can_delete": True, "delete_block_reason": "",
    })
    assert summary["is_latest_success"] is False and summary["can_delete"] is True


def test_config_save_updates_stale_env_and_web_toggle(tmp_path, monkeypatch):
    cfg_file = tmp_path / "config.json"
    monkeypatch.setenv("RELEASE_CENTER_PLUGIN_CONFIG", str(cfg_file))
    monkeypatch.setenv("RC_MAVEN_REPO", "D:/old-maven-repo")
    monkeypatch.setenv("RC_WEB_ENABLED", "true")
    monkeypatch.setattr(core, "api_call", lambda *a, **k: [])
    monkeypatch.setattr(core, "stop_managed_service", lambda *a, **k: False)
    monkeypatch.setattr(core, "ensure_server", lambda overrides=None: {"url": "http://127.0.0.1:18765", "started": True, "config": {}})
    res = core.call_tool("rc_config_set", {"values": {"maven_repo": "D:/new-maven-repo", "web_enabled": False}})
    assert res["ok"] is True
    # The stale RC_* env values passed by a host must not mask freshly saved config.
    assert res["effective"]["maven_repo"] == "D:/new-maven-repo"
    assert res["effective"]["web_enabled"] is False
    got = core.call_tool("rc_config_get", {})
    assert got["effective"]["maven_repo"] == "D:/new-maven-repo"
    assert got["effective"]["web_enabled"] is False
    saved = json.loads(cfg_file.read_text(encoding="utf-8"))
    assert saved["web_enabled"] is False and saved["maven_repo"] == "D:/new-maven-repo"

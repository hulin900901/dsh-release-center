#!/usr/bin/env python3
"""Build self-contained plugin bundles and distributable zip archives (Windows / macOS / Linux).

Usage: python plugin/scripts/build_packages.py
Prerequisite: frontend/dist exists (build with `cd frontend && npm run build`).
"""
from __future__ import annotations

import hashlib
import json
import os
import shutil
import sys
import zipfile
from pathlib import Path

REPO = Path(__file__).resolve().parents[2]
VERSION = "1.3.0"

USER_CONFIG_FIELDS = {
    "python_bin": {"type": "string", "default": "python", "title": "Python executable", "description": "Python 3 command or absolute path with fastapi, uvicorn, pydantic installed (macOS/Linux often python3)."},
    "workspace_dir": {"type": "string", "default": "", "title": "Default workspace directory", "description": "Directory containing frontend and backend project folders. Can also be given per tool call."},
    "default_branch": {"type": "string", "default": "feat-integration-test", "title": "Default build branch", "description": "Branch used when build call omits backend_branch / frontend_branch."},
    "maven_repo": {"type": "string", "default": "", "title": "Maven local repository", "description": "Path for -Dmaven.repo.local. Empty means auto-detect."},
    "java_home": {"type": "string", "default": "", "title": "JDK JAVA_HOME", "description": "JDK root directory for Maven builds."},
    "maven_extra_args": {"type": "string", "default": "", "title": "Extra Maven arguments", "description": "Space-separated extra args, e.g. -o -llr -T 4 (JSON array string also supported)."},
    "data_dir": {"type": "string", "default": "", "title": "Build data and artifacts directory", "description": "Root for SQLite, logs, and artifacts. Defaults to ~/.release-center-plugin/data."},
    "port": {"type": "string", "default": "18765", "title": "Local service port", "description": "Internal HTTP port for local service communication (default 18765, auto-increments if busy)."},
    "frontend_pm": {"type": "string", "default": "auto", "title": "Frontend package manager", "description": "auto, pnpm, or npm."},
    "maven_bin": {"type": "string", "default": "mvn", "title": "Maven executable", "description": "Maven command or absolute path (auto-resolves mvn.cmd on Windows)."},
    "web_enabled": {"type": "boolean", "default": True, "title": "Enable browser web console", "description": "Enable the full browser web console served on the internal port. DSH panel and tools keep working when disabled."},
}


def ignore_copy(_src: str, names: list[str]) -> set[str]:
    skip = {"__pycache__", ".pytest_cache", "node_modules"}
    for n in names:
        if n.endswith(".pyc") or n in {"auth.json", "local-settings.json", ".DS_Store"}:
            skip.add(n)
    return skip


def copy_tree_clean(src: Path, dst: Path) -> None:
    if dst.exists():
        shutil.rmtree(dst)
    shutil.copytree(src, dst, ignore=ignore_copy)


def _powershell_exe() -> str:
    root = os.environ.get("SystemRoot") or os.environ.get("windir") or r"C:\Windows"
    cand = os.path.join(root, "System32", "WindowsPowerShell", "v1.0", "powershell.exe")
    return cand if os.path.isfile(cand) else "powershell.exe"


def _force_rmtree(dest: Path) -> None:
    import subprocess as sp, time
    for attempt in range(3):
        try:
            shutil.rmtree(dest)
            return
        except PermissionError:
            if sys.platform == "win32":
                ps_script = (
                    "Get-CimInstance Win32_Process | Where-Object { "
                    "($_.CommandLine -like '*uvicorn*') -and ($_.CommandLine -like '*app.main*') "
                    "} | ForEach-Object { Stop-Process -Id $_.ProcessId -Force -ErrorAction SilentlyContinue }"
                )
                sp.run([_powershell_exe(), "-NoProfile", "-Command", ps_script], capture_output=True, timeout=30)
            time.sleep(1.5)
    shutil.rmtree(dest)


def copy_server(dest: Path) -> None:
    if dest.exists():
        _force_rmtree(dest)
    (dest / "backend").mkdir(parents=True)
    copy_tree_clean(REPO / "backend" / "app", dest / "backend" / "app")
    copy_tree_clean(REPO / "config", dest / "config")
    dist_src = REPO / "frontend" / "dist"
    if not (dist_src / "index.html").is_file():
        raise SystemExit("frontend/dist 不存在，请先构建前端：cd frontend && npm run build")
    copy_tree_clean(dist_src, dest / "frontend" / "dist")
    # Shared Git engine is also needed by the web bridge (Node runner) in the bundled server.
    shutil.copy2(REPO / "integrations" / "dsh-plugin" / "git-workspace.js", dest / "backend" / "app" / "git-workspace.js")


def zip_dir(src_dir: Path, zip_path: Path) -> None:
    zip_path.parent.mkdir(parents=True, exist_ok=True)
    with zipfile.ZipFile(zip_path, "w", zipfile.ZIP_DEFLATED) as zf:
        for p in sorted(src_dir.rglob("*")):
            if p.is_file() and "__pycache__" not in p.parts and not p.name.endswith(".pyc"):
                zf.write(p, p.relative_to(src_dir).as_posix())


def mcp_env_block() -> dict:
    mapping = {
        "workspace_dir": "RC_WORKSPACE_DIR",
        "default_branch": "RC_DEFAULT_BRANCH",
        "maven_repo": "RC_MAVEN_REPO",
        "java_home": "RC_JAVA_HOME",
        "maven_extra_args": "RC_MAVEN_EXTRA_ARGS",
        "data_dir": "RC_DATA_DIR",
        "port": "RC_PORT",
        "python_bin": "RC_PYTHON_BIN",
        "frontend_pm": "RC_FRONTEND_PM",
        "maven_bin": "RC_MAVEN_BIN",
        "web_enabled": "RC_WEB_ENABLED",
    }
    env = {"PYTHONUTF8": "1", "PYTHONIOENCODING": "utf-8"}
    for uk, ek in mapping.items():
        env[ek] = "${user_config." + uk + "}"
    return env


def build_mcp_manifest(root_var: str) -> dict:
    return {
        "name": "release-center",
        "version": VERSION,
        "description": "Local build center for Maven/pnpm frontend and backend projects (configurable paths, cross-platform).",
        "description_i18n": {
            "en": "Local build center for Maven/pnpm frontend and backend projects. Bundled FastAPI server and MCP tools for workspace inspection, build preview, Maven module builds, cross-platform frontend scripts, logs, cancel, and artifacts.",
            "zh-CN": "面向前后端工程的本地构建工具。内置打包服务与 MCP 工具，支持工作区检查、命令预演、指定模块构建、跨平台前端脚本、日志、取消与产物管理，路径与 JDK/Maven 参数可配置。",
        },
        "license": "MIT",
        "keywords": ["build", "maven", "app-module", "local", "mcp"],
        "skills": "skills",
        "mcpServers": {
            "release-center": {
                "type": "stdio",
                "command": "${user_config.python_bin}",
                "args": [root_var + "/plugin/mcp_server.py"],
                "env": mcp_env_block(),
                "timeoutMs": 120000,
            }
        },
        "userConfig": USER_CONFIG_FIELDS,
    }


def main() -> None:
    # 1. DSH native Host bundle (self-contained: server/ + core.py bundled inside)
    dsh_dir = REPO / "integrations" / "dsh-plugin"
    copy_server(dsh_dir / "server")
    shutil.copy2(REPO / "plugin" / "core.py", dsh_dir / "core.py")
    shutil.copy2(REPO / "plugin" / "tools.json", dsh_dir / "tools.json")
    pkg_path = dsh_dir / "package.json"
    pkg = json.loads(pkg_path.read_text(encoding="utf-8"))
    pkg["files"] = ["index.js", "git-workspace.js", "core.py", "server", "tools.json", "cordis.patch.yml", "locale/*.json", "docs", "icon.svg"]
    pkg_path.write_text(json.dumps(pkg, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")

    # 2. Cross-tool MCP plugin (Zcode / Claude-compatible / Codex skills)
    mcp_dir = REPO / "integrations" / "release-center-mcp-plugin"
    for sub in (".zcode-plugin", ".claude-plugin", ".codex-plugin", "plugin", "skills", ".mcp.json", "marketplace.json"):
        p = mcp_dir / sub
        if p.is_dir():
            shutil.rmtree(p)
        elif p.exists():
            p.unlink()
    copy_server(mcp_dir / "server")
    (mcp_dir / "plugin").mkdir(parents=True)
    for fn in ("core.py", "mcp_server.py", "tools.json"):
        shutil.copy2(REPO / "plugin" / fn, mcp_dir / "plugin" / fn)
    (mcp_dir / "skills" / "release-center").mkdir(parents=True)
    shutil.copy2(REPO / "plugin" / "skill" / "release-center" / "SKILL.md", mcp_dir / "skills" / "release-center" / "SKILL.md")

    for dot_dir, root_var in ((".zcode-plugin", "${ZCODE_PLUGIN_ROOT}"), (".claude-plugin", "${CLAUDE_PLUGIN_ROOT}")):
        (mcp_dir / dot_dir).mkdir(parents=True, exist_ok=True)
        (mcp_dir / dot_dir / "plugin.json").write_text(
            json.dumps(build_mcp_manifest(root_var), ensure_ascii=False, indent=2) + "\n", encoding="utf-8"
        )
    dot_mcp = {"mcpServers": build_mcp_manifest("${ZCODE_PLUGIN_ROOT}")["mcpServers"]}
    (mcp_dir / ".mcp.json").write_text(json.dumps(dot_mcp, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")

    # Codex plugin manifest (Codex scans .codex-plugin/plugin.json in plugin dirs)
    codex_manifest = {
        "name": "release-center",
        "version": VERSION,
        "description": "前后端工程本地构建工具（内置本地打包服务 + MCP 工具，路径可配置）",
        "skills": "skills",
        "mcpServers": {
            "release-center": {
                "command": "python3",
                "args": ["plugin/mcp_server.py"],
                "env": {"PYTHONUTF8": "1"},
            }
        },
    }
    (mcp_dir / ".codex-plugin").mkdir(parents=True, exist_ok=True)
    (mcp_dir / ".codex-plugin" / "plugin.json").write_text(
        json.dumps(codex_manifest, ensure_ascii=False, indent=2) + "\n", encoding="utf-8"
    )
    (mcp_dir / "README.md").write_text(
        "\n".join([
            "# release-center MCP 插件包",
            "",
            "本目录是一个自包含的 MCP 插件包（内置后端服务与 Web 前端静态资源），适用于 Zcode、Codex 及其他支持 stdio MCP 的工具。",
            "",
            "- **Zcode**：在插件管理中添加本地市场（本目录的 `marketplace.json`）或直接安装本目录；也可直接复制 `plugin/` 与 `server/` 并用 `plugin/scripts/install.py` 写入 `config.json` 的 `mcp.servers`。",
            "- **Codex**：推荐用 `plugin/scripts/install.py --target codex` 自动写入 `~/.codex/config.toml` 与 `~/.codex/skills/release-center/SKILL.md`（使用当前 Python 绝对路径，最稳妥）。",
            "- 所有路径（`workspace_dir`、`data_dir`、`maven_repo`、`java_home`、`port` 等）均通过 `userConfig` / 环境变量 `RC_*` 或 `~/.release-center-plugin/config.json` 配置，无需改代码。",
            "",
        ]), encoding="utf-8"
    )
    marketplace = {
        "name": "release-center-local",
        "version": 1,
        "description": "Local marketplace for Release Center build plugin",
        "plugins": [
            {"name": "release-center", "version": VERSION, "description": "前后端工程本地构建工具（MCP + Skill）", "source": "."}
        ],
    }
    (mcp_dir / "marketplace.json").write_text(json.dumps(marketplace, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")

    dist = REPO / "dist"
    if dist.exists():
        shutil.rmtree(dist)
    dist.mkdir(parents=True)
    zip_dsh = dist / f"release-center-dsh-plugin-{VERSION}.zip"
    zip_mcp = dist / f"release-center-mcp-plugin-{VERSION}.zip"
    zip_dir(dsh_dir, zip_dsh)
    zip_dir(mcp_dir, zip_mcp)
    sums = [f"{hashlib.sha256(z.read_bytes()).hexdigest()}  {z.name}" for z in (zip_dsh, zip_mcp)]
    (dist / "SHA256SUMS.txt").write_text("\n".join(sums) + "\n", encoding="utf-8")
    print(f"Built DSH bundle dir: {dsh_dir} ({zip_dsh.stat().st_size // 1024} KiB zip)")
    print(f"Built MCP plugin dir: {mcp_dir} ({zip_mcp.stat().st_size // 1024} KiB zip)")


if __name__ == "__main__":
    main()

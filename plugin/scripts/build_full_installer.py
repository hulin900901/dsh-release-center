#!/usr/bin/env python3
"""Build all-in-one full installer zip and component zips (cross-platform)."""
from __future__ import annotations

import hashlib
import json
import shutil
import stat
import subprocess
import sys
import zipfile
from pathlib import Path

REPO = Path(__file__).resolve().parents[2]
VERSION = "1.1.0"

BAT_INSTALL = """@echo off
chcp 65001 >nul
setlocal
set "SCRIPT_DIR=%~dp0"
set "PY="
where python >nul 2>nul && set "PY=python"
if "%PY%"=="" (where py >nul 2>nul && set "PY=py -3")
if "%PY%"=="" (echo [ERROR] Python 3 not found. Please install Python 3 and add it to PATH & pause & exit /b 1)
"%PY%" "%SCRIPT_DIR%installer/install.py" --target all %*
set "EXIT_CODE=%ERRORLEVEL%"
if "%EXIT_CODE%"=="0" (echo Installation finished successfully) else (echo Installation failed with code %ERRORLEVEL%)
pause
exit /b %EXIT_CODE%
"""

BAT_UNINSTALL = """@echo off
chcp 65001 >nul
setlocal
set "SCRIPT_DIR=%~dp0"
set "PY="
where python >nul 2>nul && set "PY=python"
if "%PY%"=="" (where py >nul 2>nul && set "PY=py -3")
if "%PY%"=="" (echo [ERROR] Python 3 not found & pause & exit /b 1)
"%PY%" "%SCRIPT_DIR%installer/install.py" --uninstall --target all --yes %*
pause
"""

SH_INSTALL = """#!/usr/bin/env bash
set -euo pipefail
DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PY=""
if command -v python3 >/dev/null 2>&1; then PY=python3; elif command -v python >/dev/null 2>&1; then PY=python; fi
if [ -z "$PY" ]; then echo "Python 3 not found. Please install Python 3.9+ first." >&2; exit 1; fi
exec "$PY" "$DIR/installer/install.py" --target all "$@"
"""

SH_UNINSTALL = """#!/usr/bin/env bash
set -euo pipefail
DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PY=""
if command -v python3 >/dev/null 2>&1; then PY=python3; elif command -v python >/dev/null 2>&1; then PY=python; fi
if [ -z "$PY" ]; then echo "Python 3 not found." >&2; exit 1; fi
exec "$PY" "$DIR/installer/install.py" --uninstall --target all --yes "$@"
"""

README_MD = """# Release Center（前后端系统构建与 Git 工作台）完整安装包 v1.1.0

本安装包适用于 **DSH、Zcode、Codex**，支持 **Windows / macOS / Linux**。所有操作都能在插件内或对话中完成；也可以打开浏览器网页端 `http://127.0.0.1:18765`（默认开启，可手动关闭）使用与 DSH「打包中心」相同的完整面板。默认内部通信端口为 **18765**（绑定 `127.0.0.1`）。

## 一、包里有什么

- `dsh/dsh-release-center/`：**DSH 原生插件完整目录**（19 个原生工具 + 「打包中心」完整面板：打包工作台、Git 工作台（含工作区变更/分支操作/提交历史与行级 diff）、任务与日志、路径与参数配置）。内置后端服务与前端构建产物（同时作为浏览器网页端），无需 npm 编译；可通过 `webEnabled` / `web_enabled` 开关手动启用或关闭网页端。
- `mcp/`：**Zcode / Codex 通用自包含 MCP 插件包**（19 个工具，含 4 个 Git 只读查询工具 + `release-center` Skill，含 Zcode `.zcode-plugin/plugin.json` 与本地市场 `marketplace.json`）。
- `installer/install.py`：跨平台一键安装/卸载脚本（纯标准库，修改配置前自动备份）。
- 一键脚本：`一键安装-Windows.bat`、`一键卸载-Windows.bat`（Windows 双击）；`install.sh` / `install-macOS.command` / `uninstall.sh`（Linux/macOS）。

## 二、最快安装方式

### 方式 A：一键安装（推荐）

1. 解压本 zip（安装器会把运行文件复制一份到 `~/.release-center-plugin/runtime` 固定目录，所以装完后删掉解压目录也不影响使用）。
2. 前置环境：Python 3（需安装 `fastapi`、`uvicorn`、`pydantic`，缺失时加 `--install-deps` 自动安装）；Java / Maven / pnpm（打包时需要，路径均可配置）。
   - **Windows**：双击 `一键安装-Windows.bat`。也可在命令行加参数运行，例如：
     `一键安装-Windows.bat --workspace-dir "D:/workspace/demo" --maven-repo "D:/m2/repository" --install-deps`
   - **macOS**：终端运行 `bash install.sh --install-deps`（或先 `chmod +x install-macOS.command` 后双击）。
   - **Linux**：终端运行 `./install.sh`（或 `bash install.sh`）。
3. 安装器自动完成：
   - 运行文件复制到固定目录 `~/.release-center-plugin/runtime`；
   - 写入 Zcode 配置 `~/.zcode/cli/config.json` 的 `mcp.servers.release-center`（自动备份原文件）；
   - 写入 Codex 配置 `~/.codex/config.toml` 的 `[mcp_servers.release-center]`（含 `tool_timeout_sec=120`，自动备份）；
   - 安装 `release-center` Skill 到 `~/.zcode/skills`、`~/.codex/skills`、`~/.agents/skills`、`~/.dsh/skills`；
   - 将 DSH 原生插件复制到固定目录 `~/.release-center-plugin/runtime/dsh-bundle/dsh-release-center`，并生成一份可直接发给 DSH Agent 的安装指令文本。
4. **安装 DSH 原生工具与原生面板**（任选其一）：
   - 在 [DSH] 对话里直接发：「请用 plugin_manager 的 `install_bundle` 安装目录 `<安装器打印的路径>`」；
   - 或在 [DSH] 设置 → 插件 → 添加本地插件目录，选择上面那个 `dsh-release-center` 目录。
5. 重启 Zcode / Codex 会话后生效。DSH 安装新 bundle 后按提示重启一次 DSH 即可看到「打包中心」标签页（Chat 旁）。

### 方式 B：只想在 Zcode 里通过插件市场装

在 Zcode 插件管理中添加本地市场目录：`mcp/`（其内含 `marketplace.json`），然后安装 `release-center` 插件，并在插件配置 `userConfig` 里填写 `python_bin` 绝对路径、`workspace_dir` 等参数。

## 三、可配置项（全部不写死）

优先级：**单次工具参数** > **DSH 插件行配置 / `RC_*` 环境变量** > **`~/.release-center-plugin/config.json`** > 自动探测。

| 配置键 | 说明 | 默认值 |
| --- | --- | --- |
| `workspace_dir` | 本地工程工作区目录；留空则打包时从远端拉干净 worktree | 空（自动探测） |
| `data_dir` | SQLite、日志与构建产物存放目录 | `~/.release-center-plugin/data` |
| `default_branch` | 默认打包分支 | `main-dev`（可在安装参数或配置文件中改为团队集成分支） |
| `port` | 内部服务端口（仅绑 127.0.0.1） | `18765`（被占用自动顺延） |
| `maven_bin` / `maven_repo` / `maven_extra_args` | Maven 命令、本地仓库路径、额外参数 | 自动探测 |
| `java_home` / `maven_jvm_opts` | JDK 路径与 JVM 参数 | 环境变量 `JAVA_HOME` |
| `frontend_pm` / `frontend_build_script` / `frontend_prod_script` | 前端包管理器与脚本名（Windows 自动 `build:win`/`prod:win`） | `auto` |
| `backend_dir_name` / `frontend_dir_name` | 前后端工程子目录名 | `data-platform-server` / `data-platform-ui-admin` |
| `python_bin` | Python 3 解释器路径 | 安装时当前 Python 绝对路径 |

安装器支持的常用命令行参数：`--workspace-dir`、`--data-dir`、`--default-branch`、`--maven-repo`、`--java-home`、`--maven-bin`、`--port`、`--python-bin`、`--install-root`、`--install-deps`、`--yes`（非交互静默安装）。

## 四、卸载

- Windows：双击 `一键卸载-Windows.bat`。
- macOS / Linux：运行 `bash uninstall.sh`。
- 手动卸载 DSH 原生插件：在 DSH 设置 → 插件里找到 `dsh-release-center` 点卸载（或用 `plugin_manager` 的 `remove_bundle`）。卸载脚本不会删除你的构建产物目录与 `~/.release-center-plugin/config.json`。

## 五、常见问题

1. **Git 提交历史页签不显示或报错？** 确认在 DSH 里安装的是本包 `dsh/dsh-release-center` 目录，并且安装后重启过一次 DSH（Host 端 `/api/git` 路由在 DSH 主进程中加载）。
2. **本地打包保护机制**：本地模式下若目标分支等于当前分支，会包含未提交改动；切分支遇到未提交改动会被 409 拦截以保护现场。可用「隔离 worktree（工作区留空）」打包远端已提交代码。
3. **Codex 工具超时**：长构建建议用 `rc_wait(timeout_seconds=30~45)` 循环查询（安装器已把 `tool_timeout_sec` 设为 120）。
"""


def ignore_copy(_src, names):
    return {n for n in names if n == "__pycache__" or n.endswith(".pyc") or n in {"auth.json", "local-settings.json", ".DS_Store"}}


def copy_tree(src: Path, dst: Path) -> None:
    if dst.exists():
        shutil.rmtree(dst)
    shutil.copytree(src, dst, ignore=ignore_copy)


def write_zip(src_dir: Path, zip_path: Path, arc_prefix: str) -> None:
    if zip_path.exists():
        zip_path.unlink()
    with zipfile.ZipFile(zip_path, "w", zipfile.ZIP_DEFLATED) as zf:
        for p in sorted(src_dir.rglob("*")):
            if p.is_file() and "__pycache__" not in p.parts and not p.name.endswith(".pyc"):
                rel = (Path(arc_prefix) / p.relative_to(src_dir)).as_posix() if arc_prefix else p.relative_to(src_dir).as_posix()
                info = zipfile.ZipInfo.from_file(p, arcname=rel)
                info.external_attr = ((stat.S_IFREG | 0o755) if p.suffix in (".sh", ".command") else (stat.S_IFREG | 0o644)) << 16
                info.compress_type = zipfile.ZIP_DEFLATED
                zf.writestr(info, p.read_bytes())


def build_full_installer() -> Path:
    dist = REPO / "dist"
    build_dir = dist / "_full_build"
    if build_dir.exists():
        shutil.rmtree(build_dir)
    root = build_dir / "release-center-full-installer"
    root.mkdir(parents=True)

    dsh_src = REPO / "integrations" / "dsh-plugin"
    copy_tree(dsh_src, root / "dsh" / "dsh-release-center")

    mcp_src = REPO / "integrations" / "release-center-mcp-plugin"
    copy_tree(mcp_src, root / "mcp")
    shutil.copy2(REPO / "plugin" / "scripts" / "install.py", root / "mcp" / "plugin" / "install.py")

    (root / "installer").mkdir()
    shutil.copy2(REPO / "plugin" / "scripts" / "install.py", root / "installer" / "install.py")

    (root / "config").mkdir()
    shutil.copy2(REPO / "config" / "local-settings.example.json", root / "config" / "local-settings.example.json")
    (root / "config" / "install-config.example.json").write_text(
        json.dumps({"default_branch": "main", "port": 18765, "frontend_pm": "auto"}, ensure_ascii=False, indent=2) + "\n", encoding="utf-8"
    )

    # bat files use CRLF and ASCII-only text to avoid Windows codepage parsing issues
    (root / "一键安装-Windows.bat").write_bytes(BAT_INSTALL.replace("\n", "\r\n").encode("ascii"))
    (root / "一键卸载-Windows.bat").write_bytes(BAT_UNINSTALL.replace("\n", "\r\n").encode("ascii"))
    for name, body in (("install.sh", SH_INSTALL), ("install-macOS.command", SH_INSTALL), ("uninstall.sh", SH_UNINSTALL)):
        (root / name).write_text(body, encoding="utf-8", newline="\n")
    (root / "README-安装说明.md").write_text(README_MD, encoding="utf-8")

    zip_path = dist / f"release-center-full-installer-v{VERSION}.zip"
    write_zip(root, zip_path, "release-center-full-installer")
    shutil.rmtree(build_dir)
    return zip_path


def main() -> None:
    subprocess.run([sys.executable, str(REPO / "plugin" / "scripts" / "build_packages.py")], cwd=str(REPO), check=True)
    dist = REPO / "dist"
    legacy_dsh = dist / "release-center-dsh-plugin-1.1.0.zip"
    legacy_mcp = dist / "release-center-mcp-plugin-1.1.0.zip"
    ver_dsh = dist / f"release-center-dsh-plugin-v{VERSION}.zip"
    ver_mcp = dist / f"release-center-mcp-plugin-v{VERSION}.zip"
    shutil.copy2(legacy_dsh, ver_dsh)
    shutil.copy2(legacy_mcp, ver_mcp)

    full_zip = build_full_installer()
    sums = []
    for z in (full_zip, ver_dsh, ver_mcp):
        sums.append(f"{hashlib.sha256(z.read_bytes()).hexdigest()}  {z.name}")
    (dist / "SHA256SUMS.txt").write_text("\n".join(sums) + "\n", encoding="utf-8")
    for z in (full_zip, ver_dsh, ver_mcp):
        print(f"{z.name} -> {z.stat().st_size // 1024} KiB")


if __name__ == "__main__":
    main()

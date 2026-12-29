#!/usr/bin/env python3
"""Release Center cross-platform installer / uninstaller (pure Python stdlib, Windows / macOS / Linux).

Works from any of these locations:
  - Full installer root or its `installer/` subdir
  - MCP plugin `plugin/` dir
  - Repository `plugin/scripts/` dir

Install behavior:
  1. Copies self-contained runtime (plugin/ + server/) into a fixed runtime dir
     (~/.release-center-plugin/runtime by default, override with --install-root),
     so you can delete the downloaded zip / extracted folder afterwards.
  2. Writes MCP server config for Zcode and/or Codex pointing to that fixed runtime dir
     (timestamped backup created before touching any existing config).
  3. Installs the `release-center` Skill for Zcode / Codex / DSH.
  4. For DSH native tools: places the native bundle in a fixed folder and prints the
     exact path to install via DSH Plugin Manager (never hand-edits DSH profile files).

Examples:
  python install.py --target all --workspace-dir "D:/workspace/demo" --yes
  python install.py --target zcode --default-branch main --maven-repo "D:/m2/repository"
  python install.py --uninstall
"""
from __future__ import annotations

import argparse
import json
import os
import shutil
import subprocess
import sys
import time
from pathlib import Path

HERE = Path(__file__).resolve().parent


def safe_home() -> Path:
    for k in ("USERPROFILE", "HOME"):
        if os.environ.get(k):
            return Path(os.environ[k])
    try:
        return Path.home()
    except Exception:
        return Path.cwd()


def backup_file(p: Path) -> None:
    if p.exists():
        bak = p.with_suffix(p.suffix + f".bak-{time.strftime('%Y%m%d-%H%M%S')}")
        shutil.copy2(p, bak)


def first_existing(candidates: list[Path]) -> Path | None:
    for c in candidates:
        if c.exists():
            return c.resolve()
    return None


def find_source_root() -> Path | None:
    """Find a directory that holds both plugin/core.py (or core.py) and server or backend."""
    candidates = [
        HERE,
        HERE / "mcp",
        HERE.parent,
        HERE.parent / "mcp",
        HERE.parent.parent / "plugin",
        Path.cwd(),
    ]
    for base in candidates:
        for plug in (base / "plugin", base):
            if (plug / "core.py").is_file() and (plug / "mcp_server.py").is_file():
                return base.resolve()
    return None


def find_skill_src(source_root: Path | None) -> Path:
    candidates = []
    if source_root is not None:
        candidates += [
            source_root / "plugin" / "skill" / "release-center" / "SKILL.md",
            source_root / "skills" / "release-center" / "SKILL.md",
        ]
    candidates += [
        HERE.parent.parent / "skill" / "release-center" / "SKILL.md",
        HERE.parent / "skills" / "release-center" / "SKILL.md",
        HERE.parent / "mcp" / "skills" / "release-center" / "SKILL.md",
        HERE / "mcp" / "skills" / "release-center" / "SKILL.md",
        HERE / "skills" / "release-center" / "SKILL.md",
    ]
    found = first_existing(candidates)
    if not found:
        raise SystemExit("未找到 release-center SKILL.md，安装包文件不完整")
    return found


def find_dsh_bundle(source_root: Path | None) -> Path | None:
    candidates = []
    if source_root is not None:
        candidates += [
            source_root / "dsh" / "dsh-release-center",
            source_root / "integrations" / "dsh-plugin",
            source_root / "dsh-release-center",
        ]
    candidates += [
        HERE.parent / "integrations" / "dsh-plugin",
        HERE.parent / "dsh" / "dsh-release-center",
        HERE / "dsh" / "dsh-release-center",
    ]
    for c in candidates:
        if (c / "package.json").is_file() and (c / "index.js").is_file() and (c / "client.js").is_file():
            return c.resolve()
    return None


def check_python_deps(python_bin: str, auto_install: bool) -> tuple[bool, str]:
    check_code = "import fastapi, uvicorn, pydantic; print('ok')"
    try:
        r = subprocess.run([python_bin, "-c", check_code], capture_output=True, text=True, timeout=30)
        if r.returncode == 0 and "ok" in r.stdout:
            return True, "Python 依赖已就绪 (fastapi / uvicorn / pydantic)"
    except Exception as exc:
        return False, f"无法运行 Python ({python_bin}): {exc}"
    if not auto_install:
        return False, f"缺少打包服务依赖 (fastapi / uvicorn / pydantic)。请先执行: {python_bin} -m pip install fastapi uvicorn pydantic，或给安装脚本加 --install-deps 自动安装。"
    print("正在自动安装 fastapi / uvicorn / pydantic ...")
    r = subprocess.run([python_bin, "-m", "pip", "install", "fastapi>=0.115", "uvicorn>=0.34", "pydantic>=2.10"], timeout=600)
    ok = r.returncode == 0
    return ok, "自动安装依赖" + ("成功" if ok else "失败，请检查网络或 pip 源")


def deploy_runtime(source_root: Path, runtime_root: Path) -> Path:
    """Copy plugin/ and server/ files into fixed runtime_root (overwrite in place, no rmtree needed)."""
    src_plug = source_root / "plugin" if (source_root / "plugin" / "core.py").is_file() else source_root
    src_server = None
    for cand in (source_root / "server", source_root):
        if (cand / "backend" / "app" / "main.py").is_file():
            src_server = cand
            break
    if src_server is None:
        raise SystemExit(f"安装包缺少自包含后端 server 目录: {source_root}")

    dst_plug = runtime_root / "plugin"
    dst_server = runtime_root / "server"
    dst_plug.mkdir(parents=True, exist_ok=True)
    for fn in ("core.py", "mcp_server.py", "tools.json"):
        shutil.copy2(src_plug / fn, dst_plug / fn)

    for sub in ("backend", "config", "frontend"):
        s_dir = src_server / sub
        d_dir = dst_server / sub
        if not s_dir.is_dir():
            continue
        for item in s_dir.rglob("*"):
            rel = item.relative_to(s_dir)
            if "__pycache__" in rel.parts or item.name.endswith(".pyc") or item.name in {"auth.json", "local-settings.json"}:
                continue
            target = d_dir / rel
            if item.is_dir():
                target.mkdir(parents=True, exist_ok=True)
            else:
                target.parent.mkdir(parents=True, exist_ok=True)
                shutil.copy2(item, target)
    return dst_plug / "mcp_server.py"


def write_user_config(updates: dict) -> None:
    home_cfg = safe_home() / ".release-center-plugin" / "config.json"
    home_cfg.parent.mkdir(parents=True, exist_ok=True)
    data = {}
    if home_cfg.is_file():
        try:
            data = json.loads(home_cfg.read_text(encoding="utf-8"))
        except Exception:
            data = {}
    clean = {k: v for k, v in updates.items() if v is not None and v != ""}
    if clean:
        backup_file(home_cfg)
        data.update(clean)
        home_cfg.write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
        print(f"已更新打包中心用户配置: {home_cfg} -> {clean}")


def build_mcp_entry(opts, mcp_script: Path, runtime_server: Path) -> dict:
    py_bin = opts.python_bin or sys.executable
    env = {"PYTHONUTF8": "1", "PYTHONIOENCODING": "utf-8", "RC_REPO_DIR": runtime_server.resolve().as_posix()}
    for extra in opts.set:
        if "=" in extra:
            k, v = extra.split("=", 1)
            env[k.strip()] = v.strip()
    if opts.workspace_dir:
        env["RC_WORKSPACE_DIR"] = Path(opts.workspace_dir).expanduser().resolve().as_posix()
    if opts.data_dir:
        env["RC_DATA_DIR"] = Path(opts.data_dir).expanduser().resolve().as_posix()
    return {
        "type": "stdio",
        "command": py_bin,
        "args": [mcp_script.resolve().as_posix()],
        "env": env,
        "enabled": True,
    }


def copy_skill_to(dest_dir: Path, skill_src: Path, uninstall: bool) -> None:
    target = dest_dir / "release-center"
    if uninstall:
        if target.is_dir():
            shutil.rmtree(target)
        print(f"已移除 Skill: {target}")
        return
    target.mkdir(parents=True, exist_ok=True)
    shutil.copy2(skill_src, target / "SKILL.md")
    print(f"已安装 Skill: {target / 'SKILL.md'}")


def install_zcode(opts, entry: dict | None, skill_src: Path) -> None:
    if opts.scope == "project":
        base = Path(opts.project_dir or Path.cwd()).expanduser().resolve()
        cfg_path = base / ".zcode" / "config.json"
        skill_root = base / ".zcode" / "skills"
    else:
        cfg_path = safe_home() / ".zcode" / "cli" / "config.json"
        skill_root = safe_home() / ".zcode" / "skills"
    cfg_path.parent.mkdir(parents=True, exist_ok=True)
    data = {}
    if cfg_path.is_file():
        data = json.loads(cfg_path.read_text(encoding="utf-8"))
    if opts.uninstall:
        if cfg_path.is_file():
            backup_file(cfg_path)
            ((data.get("mcp") or {}).get("servers") or {}).pop("release-center", None)
            cfg_path.write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
        copy_skill_to(skill_root, skill_src, True)
        print(f"已从 Zcode 移除 MCP 配置: {cfg_path}")
        return
    backup_file(cfg_path)
    data.setdefault("mcp", {}).setdefault("servers", {})["release-center"] = entry
    cfg_path.write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"已写入 Zcode MCP 配置: {cfg_path}")
    copy_skill_to(skill_root, skill_src, False)


BEGIN_MARK = "# >>> release-center mcp (managed) >>>"
END_MARK = "# <<< release-center mcp (managed) <<<"


def toml_str(v: str) -> str:
    return json.dumps(str(v), ensure_ascii=False)


def install_codex(opts, entry: dict | None, skill_src: Path) -> None:
    codex_home = Path(opts.codex_home or os.environ.get("CODEX_HOME") or (safe_home() / ".codex")).expanduser()
    codex_home.mkdir(parents=True, exist_ok=True)
    toml_path = codex_home / "config.toml"
    text = toml_path.read_text(encoding="utf-8") if toml_path.is_file() else ""
    if BEGIN_MARK in text and END_MARK in text:
        pre = text[: text.index(BEGIN_MARK)].rstrip()
        post = text[text.index(END_MARK) + len(END_MARK):].lstrip("\r\n")
        text = (pre + ("\n\n" + post if post else "\n"))
    elif not opts.uninstall and "[mcp_servers.release-center]" in text:
        raise SystemExit(f"在 {toml_path} 中检测到非托管的 [mcp_servers.release-center] 配置，为避免破坏未自动覆盖，请手动删除后重试。")
    if opts.uninstall:
        if toml_path.exists():
            backup_file(toml_path)
            toml_path.write_text(text if text.endswith("\n") else text + "\n", encoding="utf-8")
        copy_skill_to(codex_home / "skills", skill_src, True)
        copy_skill_to(safe_home() / ".agents" / "skills", skill_src, True)
        print(f"已从 Codex 移除 MCP 配置: {toml_path}")
        return

    block = [
        BEGIN_MARK,
        "[mcp_servers.release-center]",
        f"command = {toml_str(entry['command'])}",
        "args = [" + ", ".join(toml_str(a) for a in entry["args"]) + "]",
        "startup_timeout_sec = 60",
        "tool_timeout_sec = 120",
    ]
    if entry["env"]:
        block.append("env = { " + ", ".join(f"{k} = {toml_str(v)}" for k, v in entry["env"].items()) + " }")
    block.extend([END_MARK, ""])
    backup_file(toml_path)
    new_text = (text.rstrip() + "\n\n" if text.strip() else "") + "\n".join(block)
    toml_path.write_text(new_text, encoding="utf-8")
    print(f"已写入 Codex MCP 配置: {toml_path} (tool_timeout_sec=120)")
    copy_skill_to(codex_home / "skills", skill_src, False)
    copy_skill_to(safe_home() / ".agents" / "skills", skill_src, False)


def install_dsh(opts, skill_src: Path, source_root: Path | None, runtime_root: Path) -> None:
    if opts.uninstall:
        copy_skill_to(safe_home() / ".dsh" / "skills", skill_src, True)
        copy_skill_to(safe_home() / ".agents" / "skills", skill_src, True)
        return
    copy_skill_to(safe_home() / ".dsh" / "skills", skill_src, False)
    copy_skill_to(safe_home() / ".agents" / "skills", skill_src, False)
    bundle_src = find_dsh_bundle(source_root)
    bundle_dir = runtime_root / "dsh-bundle" / "dsh-release-center"
    if bundle_src is not None:
        # Copy files in place (preserve link target / update latest)
        for item in bundle_src.rglob("*"):
            rel = item.relative_to(bundle_src)
            if "__pycache__" in rel.parts or item.name.endswith(".pyc"):
                continue
            dst = bundle_dir / rel
            if item.is_dir():
                dst.mkdir(parents=True, exist_ok=True)
            else:
                dst.parent.mkdir(parents=True, exist_ok=True)
                try:
                    shutil.copy2(item, dst)
                except PermissionError:
                    pass
    prompt_text = (
        "请帮我安装 DSH 原生插件「前后端系统构建中心」（含 19 个原生工具与 Git 提交历史工作台面板）。\n"
        f"请直接调用你的 plugin_manager 工具，参数为：action=\"install_bundle\"，target=\"{bundle_dir.resolve().as_posix()}\"。\n"
        "如果返回 already-installed 或提示需要重新组合，请告诉我重启 DSH 一次即可。\n"
    )
    prompt_file = runtime_root / "安装DSH原生插件-发给Agent的话.txt"
    prompt_file.parent.mkdir(parents=True, exist_ok=True)
    prompt_file.write_text(prompt_text, encoding="utf-8")
    print(f"DSH 原生插件包已就绪: {bundle_dir.resolve().as_posix()}")
    print("DSH 原生插件安装方式（任选其一，不要手改 profile 文件）：")
    print(f"  1) 在 DSH 设置 -> 插件 -> 添加本地插件目录，选择上述目录；")
    print(f"  2) 或在 DSH 对话中发送「请用 plugin_manager 的 install_bundle 安装目录 {bundle_dir.resolve().as_posix()}」。")
    print(f"  （上述指令也已写入：{prompt_file}）")


def resolve_python_bin(requested: str) -> str:
    if requested:
        return requested
    # Always prefer current interpreter absolute path so MCP does not depend on PATH
    return str(Path(sys.executable).resolve())


def main() -> None:
    for s in (sys.stdout, sys.stderr):
        if hasattr(s, "reconfigure"):
            try:
                s.reconfigure(encoding="utf-8")
            except Exception:
                pass
    p = argparse.ArgumentParser(description="Release Center 完整安装/卸载工具（跨平台）")
    p.add_argument("--target", default="all", choices=["all", "zcode", "codex", "dsh", "dsh-skill"])
    p.add_argument("--scope", default="user", choices=["user", "project"])
    p.add_argument("--project-dir", default="")
    p.add_argument("--codex-home", default="")
    p.add_argument("--install-root", default="", help="固定运行文件安装目录，默认 ~/.release-center-plugin/runtime")
    p.add_argument("--workspace-dir", default="")
    p.add_argument("--data-dir", default="")
    p.add_argument("--default-branch", default="")
    p.add_argument("--maven-repo", default="")
    p.add_argument("--java-home", default="")
    p.add_argument("--maven-bin", default="")
    p.add_argument("--port", default="")
    p.add_argument("--python-bin", default="")
    p.add_argument("--config-json", default="", help="从指定 JSON 文件导入用户配置")
    p.add_argument("--set", action="append", default=[], help="给 MCP 进程传额外环境变量 KEY=VALUE")
    p.add_argument("--install-deps", action="store_true", help="若缺少 fastapi/uvicorn/pydantic 则自动 pip 安装")
    p.add_argument("--yes", action="store_true", help="非交互模式（全部用参数或已有配置，不提问）")
    p.add_argument("--uninstall", action="store_true")
    opts = p.parse_args()

    skill_src = find_skill_src(None)
    source_root = find_source_root()
    runtime_root = Path(opts.install_root).expanduser().resolve() if opts.install_root else (safe_home() / ".release-center-plugin" / "runtime")

    if opts.uninstall:
        z_entry = c_entry = None
        if opts.target in ("all", "zcode"):
            install_zcode(opts, None, skill_src)
        if opts.target in ("all", "codex"):
            install_codex(opts, None, skill_src)
        if opts.target in ("all", "dsh", "dsh-skill"):
            install_dsh(opts, skill_src, source_root, runtime_root)
        if runtime_root.is_dir() and not opts.scope == "project":
            shutil.rmtree(runtime_root, ignore_errors=True)
            print(f"已删除固定运行目录: {runtime_root}（用户配置 ~/.release-center-plugin/config.json 保留未删）")
        return

    if source_root is None:
        raise SystemExit("未找到插件自包含运行文件（plugin/core.py 与 server/backend），请在完整安装包目录内运行 install.py")

    # Interactive prompts when running via double-click terminal without --yes
    if not opts.yes and sys.stdin.isatty():
        print("=== Release Center 前后端系统构建工具 安装向导 ===")
        cur = opts.workspace_dir
        val = input(f"默认工作区目录（包含前后端工程的目录，可回车留空稍后配置）[{cur}]: ").strip()
        if val or not cur:
            opts.workspace_dir = val
        val = input(f"默认打包分支 : ").strip()
        if val:
            opts.default_branch = val
        val = input("是否现在检查并自动安装 Python 依赖 (y/N): ").strip().lower()
        if val == "y":
            opts.install_deps = True

    py_bin = resolve_python_bin(opts.python_bin)
    ok, msg = check_python_deps(py_bin, opts.install_deps)
    print(msg)
    if not ok:
        raise SystemExit("Python 依赖未就绪，安装中止（Zcode/Codex 配置文件未被修改）。")
    opts.python_bin = py_bin

    mcp_script = deploy_runtime(source_root, runtime_root)
    runtime_server = runtime_root / "server"
    print(f"运行文件已部署到固定目录: {runtime_root}")

    cfg_updates = {
        "python_bin": py_bin,
        "default_branch": opts.default_branch,
        "maven_repo": opts.maven_repo,
        "java_home": opts.java_home,
        "maven_bin": opts.maven_bin,
        "port": opts.port,
    }
    if opts.workspace_dir:
        cfg_updates["workspace_dir"] = Path(opts.workspace_dir).expanduser().resolve().as_posix()
    if opts.data_dir:
        cfg_updates["data_dir"] = Path(opts.data_dir).expanduser().resolve().as_posix()
    if opts.config_json:
        extra_cfg = json.loads(Path(opts.config_json).read_text(encoding="utf-8"))
        if isinstance(extra_cfg, dict):
            cfg_updates.update(extra_cfg)
    write_user_config(cfg_updates)

    entry = build_mcp_entry(opts, mcp_script, runtime_server)
    if opts.target in ("all", "zcode"):
        install_zcode(opts, entry, skill_src)
    if opts.target in ("all", "codex"):
        install_codex(opts, entry, skill_src)
    if opts.target in ("all", "dsh", "dsh-skill"):
        install_dsh(opts, skill_src, source_root, runtime_root)

    print("")
    print("=== 安装完成 ===")
    print(f"MCP 服务脚本: {mcp_script.as_posix()}")
    print("重启 Zcode / Codex 会话后，19 个工具（打包、配置、Git 提交查询、历史产物删除）自动可用。")
    print("如需改端口/仓库路径等，可在对话里说「修改打包配置」或直接编辑 ~/.release-center-plugin/config.json。")


if __name__ == "__main__":
    main()

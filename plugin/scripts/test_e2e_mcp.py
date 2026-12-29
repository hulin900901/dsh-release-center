#!/usr/bin/env python3
"""End-to-end pipeline test for Release Center plugin (Windows / macOS / Linux).

Spawns an isolated MCP server + FastAPI backend in a temporary directory with fake
mvn / pnpm executables (both .cmd on Windows and shell scripts on POSIX) and local
bare Git remotes. Never touches real repositories.

Usage: python plugin/scripts/test_e2e_mcp.py
"""
import json
import os
import subprocess
import sys
import tempfile
import shutil
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
PY_EXE = sys.executable
PY_ESC = sys.executable.replace("\\", "\\\\")

def main() -> None:
    tmp = Path(tempfile.mkdtemp(prefix="rc-e2e-"))
    print("E2E tmp:", tmp, flush=True)
    try:
        remotes = {}
        for kind in ("backend", "frontend"):
            bare = tmp / f"{kind}-origin.git"
            subprocess.run(["git", "init", "--bare", str(bare)], check=True, capture_output=True)
            work = tmp / f"{kind}-seed"
            subprocess.run(["git", "clone", str(bare), str(work)], check=True, capture_output=True)
            subprocess.run(["git", "config", "user.email", "e2e@test"], cwd=work, check=True)
            subprocess.run(["git", "config", "user.name", "e2e"], cwd=work, check=True)
            if kind == "backend":
                (work / "platform-gateway-2.0").mkdir(parents=True)
                (work / "platform-gateway-2.0" / "pom.xml").write_text("<project/>")
            else:
                (work / "package.json").write_text(json.dumps({"scripts": {"build": "echo unix-build", "build:win": "echo win-build"}}))
            subprocess.run(["git", "add", "."], cwd=work, check=True)
            subprocess.run(["git", "commit", "-m", "init", "-q"], cwd=work, check=True)
            subprocess.run(["git", "branch", "-M", "main-dev"], cwd=work, check=True)
            subprocess.run(["git", "push", "-u", "origin", "main-dev"], cwd=work, check=True, capture_output=True)
            subprocess.run(["git", "symbolic-ref", "HEAD", "refs/heads/main-dev"], cwd=bare, check=True)
            remotes[kind] = str(bare)

        cfg_dir = tmp / "config"
        cfg_dir.mkdir()
        shutil.copy2(ROOT / "config" / "branch-policy.json", cfg_dir / "branch-policy.json")
        (cfg_dir / "repos.json").write_text(json.dumps([
            {"id": "backend", "name": "backend", "url": remotes["backend"], "defaultBranch": "main-dev",
             "modules": [{"id": "gateway", "label": "Gateway", "reactor": "platform-gateway-2.0", "artifactDir": "platform-gateway-2.0/target"}]},
            {"id": "frontend", "name": "frontend", "url": remotes["frontend"], "defaultBranch": "main-dev", "modules": []},
        ]), encoding="utf-8")

        bin_dir = tmp / "bin"
        bin_dir.mkdir()
        (bin_dir / "fake_mvn.py").write_text(
            "import zipfile,sys\n"
            "from pathlib import Path\n"
            "print('FAKE MVN ARGS:', sys.argv[1:], flush=True)\n"
            "p=Path('platform-gateway-2.0/target'); p.mkdir(parents=True,exist_ok=True)\n"
            "z=zipfile.ZipFile(p/'gateway-e2e.jar','w'); z.writestr('BOOT-INF/app.txt','e2e-ok'); z.close()\n"
            "print('FAKE MVN DONE')\n",
            encoding="utf-8",
        )
        if os.name == "nt":
            mvn_bin = bin_dir / "mvn.cmd"
            mvn_bin.write_text(f'@echo off\n"{PY_ESC}" "%~dp0fake_mvn.py" %*\nexit /b 0\n', encoding="utf-8")
            pnpm_bin = bin_dir / "pnpm.cmd"
            pnpm_bin.write_text(
                "@echo off\n"
                "echo FAKE PNPM ARGS: %*\n"
                'if "%1"=="install" (mkdir node_modules 2>nul & exit /b 0)\n'
                "if not exist dist mkdir dist\n"
                "echo build-ok> dist/index.html\n"
                "exit /b 0\n",
                encoding="utf-8",
            )
        else:
            mvn_bin = bin_dir / "mvn"
            mvn_bin.write_text(f'#!/bin/sh\n"{PY_ESC}" "$(dirname "$0")/fake_mvn.py" "$@"\n', encoding="utf-8")
            mvn_bin.chmod(0o755)
            pnpm_bin = bin_dir / "pnpm"
            pnpm_bin.write_text(
                '#!/bin/sh\n'
                'echo "FAKE PNPM ARGS: $@"\n'
                'if [ "$1" = "install" ]; then mkdir -p node_modules; exit 0; fi\n'
                'mkdir -p dist\necho "<!doctype html><title>ok</title>" > dist/index.html\n',
                encoding="utf-8",
            )
            pnpm_bin.chmod(0o755)

        env = dict(os.environ)
        for k in list(env.keys()):
            if k.lower() in ("path", "rc_config_dir", "rc_port", "rc_data_dir", "rc_maven_bin", "rc_pnpm_bin", "rc_maven_extra_args", "rc_maven_repo"):
                env.pop(k)
        sys_dirs = ["/usr/bin", "/bin"] if os.name != "nt" else [r"C:\WINDOWS\system32", r"C:\WINDOWS", r"C:\Program Files\Git\cmd"]
        env.update({
            "SystemRoot": "C:\\Windows",
            "USERPROFILE": str(Path.home()),
            "HOME": str(Path.home()),
            "RC_DATA_DIR": str(tmp / "data"),
            "RC_PORT": "18096",
            "RC_CONFIG_DIR": str(cfg_dir),
            "RC_MAVEN_BIN": str(mvn_bin),
            "RC_PNPM_BIN": str(pnpm_bin),
            "RC_MAVEN_EXTRA_ARGS": "",
            "RC_MAVEN_REPO": "",
            "RC_USE_MAVEN_SETTINGS": "false",
            "PATH": os.pathsep.join(sys_dirs + [str(bin_dir)]),
            "PYTHONUTF8": "1",
        })
        if os.name == "nt":
            env["Path"] = env.pop("PATH")

        proc = subprocess.Popen(
            [sys.executable, str(ROOT / "plugin" / "mcp_server.py")],
            stdin=subprocess.PIPE, stdout=subprocess.PIPE, stderr=subprocess.PIPE,
            text=True, encoding="utf-8", bufsize=1, env=env,
        )
        def rpc(i, method, params=None):
            req = {"jsonrpc": "2.0", "id": i, "method": method}
            if params is not None: req["params"] = params
            proc.stdin.write(json.dumps(req, ensure_ascii=False) + "\n")
            proc.stdin.flush()
            while True:
                line = proc.stdout.readline()
                if not line: raise RuntimeError("EOF: " + proc.stderr.read())
                msg = json.loads(line)
                if msg.get("id") == i: return msg

        def tool(i, name, args):
            r = rpc(i, "tools/call", {"name": name, "arguments": args})["result"]
            data = json.loads(r["content"][0]["text"])
            if r.get("isError"): raise RuntimeError(f"{name} failed: {data}")
            return data

        try:
            rpc(1, "initialize", {"protocolVersion": "2024-11-05", "capabilities": {}, "clientInfo": {"name": "e2e"}})
            prev = tool(2, "rc_preview", {"workspace_dir": "", "backend_branch": "main-dev", "frontend_enabled": True, "frontend_branch": "main-dev"})
            print("--- E2E command_text (worktree mode) ---", flush=True)
            print(prev["command_text"], flush=True)
            assert "-o -llr" not in prev["command_text"], "RC_MAVEN_EXTRA_ARGS='' must clear user config extra args"
            if os.name == "nt":
                assert "run build:win" in prev["command_text"] or "run build" in prev["command_text"]
            b = tool(3, "rc_build", {"workspace_dir": "", "backend_branch": "main-dev", "backend_modules": ["platform-gateway-2.0"], "frontend_enabled": True, "frontend_branch": "main-dev"})
            tid = b["task_id"]
            print("Created task:", tid, b["status"], flush=True)
            waited = tool(4, "rc_wait", {"task_id": tid, "timeout_seconds": 45, "poll_interval_seconds": 2, "log_tail_chars": 2500})
            print("Final status:", waited["status"], "error:", waited["error"], flush=True)
            print("Artifacts:", json.dumps(waited["artifacts"], ensure_ascii=False), flush=True)
            if waited["status"] != "success":
                print("LOG TAIL:\n" + waited.get("log_tail", ""), flush=True)
            assert waited["status"] == "success"
            assert any(a["name"].endswith(".zip") and a["kind"] == "bundle" for a in waited["artifacts"])
            b2 = tool(5, "rc_build", {"workspace_dir": "", "backend_branch": "main-dev", "backend_modules": ["gateway"]})
            c2 = tool(6, "rc_cancel", {"task_id": b2["task_id"]})
            print("Cancel response status:", c2["status"], flush=True)
            after_cancel = tool(7, "rc_wait", {"task_id": b2["task_id"], "timeout_seconds": 15, "log_tail_chars": 500})
            print("After cancel terminal status:", after_cancel["status"], flush=True)
            assert after_cancel["status"] == "cancelled"
            print("=== END-TO-END REAL PIPELINE + CANCEL PASSED ===", flush=True)
        finally:
            proc.terminate()
            try: proc.wait(timeout=5)
            except Exception: proc.kill()
            # Clean up the detached service process by its pid file if present
            rt = tmp / "data" / "runtime.json"
            if rt.is_file():
                try:
                    spid = json.loads(rt.read_text(encoding="utf-8")).get("pid")
                    if spid:
                        if os.name == "nt":
                            subprocess.run(["taskkill", "/F", "/T", "/PID", str(spid)], capture_output=True)
                        else:
                            os.killpg(int(spid), 9)
                except Exception:
                    pass
    finally:
        shutil.rmtree(tmp, ignore_errors=True)

if __name__ == "__main__":
    main()

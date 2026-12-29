#!/usr/bin/env python3
"""Zero-dependency stdio MCP server for Release Center (Windows / macOS / Linux).

Run:
    python /path/to/release-center/plugin/mcp_server.py

Environment overrides (all optional):
    RC_WORKSPACE_DIR, RC_DATA_DIR, RC_REPO_DIR, RC_PORT, RC_HOST, RC_PYTHON_BIN,
    RC_MAVEN_BIN, RC_MAVEN_REPO, RC_MAVEN_EXTRA_ARGS, RC_JAVA_HOME, RC_FRONTEND_PM, ...
Or a user config file: ~/.release-center-plugin/config.json
"""
import json
import os
import sys

# Ensure sibling module `core` is importable regardless of cwd or PYTHONPATH
PLUGIN_DIR = os.path.dirname(os.path.abspath(__file__))
if PLUGIN_DIR not in sys.path:
    sys.path.insert(0, PLUGIN_DIR)

import core  # noqa: E402

SERVER_NAME = "release-center"
SERVER_VERSION = "1.0.0"
DEFAULT_PROTOCOL_VERSION = "2024-11-05"


def _reconfigure_stdio():
    # Force UTF-8 on stdin/stdout regardless of Windows console codepage (e.g. GBK/936)
    for stream_name in ("stdin", "stdout", "stderr"):
        stream = getattr(sys, stream_name, None)
        if stream is not None and hasattr(stream, "reconfigure"):
            try:
                stream.reconfigure(encoding="utf-8", errors="replace")
            except Exception:
                pass


def _send(msg: dict) -> None:
    line = json.dumps(msg, ensure_ascii=False, separators=(",", ":")) + "\n"
    sys.stdout.write(line)
    sys.stdout.flush()


def _result(req_id, result: dict) -> None:
    _send({"jsonrpc": "2.0", "id": req_id, "result": result})


def _error(req_id, code: int, message: str) -> None:
    _send({"jsonrpc": "2.0", "id": req_id, "error": {"code": code, "message": message}})


def handle_request(req: dict) -> None:
    method = req.get("method", "")
    req_id = req.get("id")
    is_notification = "id" not in req

    if method == "initialize":
        params = req.get("params") or {}
        proto = params.get("protocolVersion") or DEFAULT_PROTOCOL_VERSION
        _result(req_id, {
            "protocolVersion": proto,
            "capabilities": {"tools": {"listChanged": False}},
            "serverInfo": {"name": SERVER_NAME, "version": SERVER_VERSION},
            "instructions": (
                "前后端工程本地打包中心。打包前先用 rc_workspace_inspect 检查工作区分支与未提交改动，"
                "必要时用 rc_preview 预演命令；长任务用 rc_build(wait=false) + rc_wait(timeout_seconds=30~45) 循环等待。"
            ),
        })
        return
    if is_notification or method.startswith("notifications/"):
        return
    if method == "ping":
        _result(req_id, {})
        return
    if method == "tools/list":
        _result(req_id, {"tools": core.TOOL_SPECS})
        return
    if method == "tools/call":
        params = req.get("params") or {}
        name = params.get("name", "")
        arguments = params.get("arguments") or {}
        try:
            result = core.call_tool(name, arguments)
            # Task summaries include an "error" field (empty string when healthy); only flag tool errors
            is_err = isinstance(result, dict) and bool(result.get("error")) and "status" not in result
            text = json.dumps(result, ensure_ascii=False, indent=2)
            _result(req_id, {"content": [{"type": "text", "text": text}], "isError": is_err})
        except Exception as exc:
            _result(req_id, {
                "content": [{"type": "text", "text": f"{type(exc).__name__}: {exc}"}],
                "isError": True,
            })
        return
    _error(req_id, -32601, f"Method not found: {method}")


def main() -> None:
    _reconfigure_stdio()
    for line in sys.stdin:
        line = line.strip()
        if not line:
            continue
        try:
            req = json.loads(line)
        except ValueError:
            _error(None, -32700, "Parse error")
            continue
        try:
            handle_request(req)
        except Exception as exc:
            print(f"mcp_server handler error: {exc}", file=sys.stderr, flush=True)
            if "id" in req:
                _error(req.get("id"), -32603, f"Internal error: {exc}")


if __name__ == "__main__":
    main()

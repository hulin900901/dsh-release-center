#!/usr/bin/env bash
set -e
cd "$(dirname "$0")"
if command -v python3 >/dev/null 2>&1; then
  exec python3 scripts/serve_local.py "$@"
else
  exec python scripts/serve_local.py "$@"
fi

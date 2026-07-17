#!/usr/bin/env bash

set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

if [[ ! -x "$ROOT_DIR/backend/bin/server" ]]; then
  echo "Backend binary not found. Run ./build.sh first."
  exit 1
fi

cleanup() {
  if [[ -n "${BACKEND_PID:-}" ]] && kill -0 "$BACKEND_PID" 2>/dev/null; then
    kill "$BACKEND_PID" 2>/dev/null || true
  fi
}

trap cleanup EXIT INT TERM

echo "Starting backend..."
(cd "$ROOT_DIR/backend" && ./bin/server) &
BACKEND_PID=$!

echo "Starting frontend..."
(cd "$ROOT_DIR/frontend" && pnpm start)
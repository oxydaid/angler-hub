#!/usr/bin/env bash

set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

echo "Building backend..."
mkdir -p "$ROOT_DIR/backend/bin"
(cd "$ROOT_DIR/backend" && go build -o bin/server ./cmd/api)

echo "Building frontend..."
(cd "$ROOT_DIR/frontend" && pnpm build)

echo "Build complete."
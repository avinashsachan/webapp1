#!/usr/bin/env bash
set -euo pipefail

PORT="${PORT:-8080}"
SCRIPT_DIR="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)"

printf 'Serving GNOC Suite at http://localhost:%s (press Ctrl+C to stop)\n' "$PORT"
cd "$SCRIPT_DIR"
exec python3 -m http.server "$PORT" --bind 127.0.0.1

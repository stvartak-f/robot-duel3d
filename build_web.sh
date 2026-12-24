#!/usr/bin/env bash
set -euo pipefail
ROOT="$(cd "$(dirname "$0")" && pwd)"
GODOT_BIN="${GODOT_BIN:-godot}"
if ! command -v "$GODOT_BIN" >/dev/null 2>&1; then
  echo "Godot 4.3 CLI sa nenašiel. Nastav GODOT_BIN na cestu k spustiteľnému súboru Godotu 4.3." >&2
  exit 1
fi
"$GODOT_BIN" --headless --path "$ROOT/Godot_Project" --export-release "Web" "$ROOT/Godot_Project/web/index.html"
cp "$ROOT/Godot_Project/web/index.html" "$ROOT/Web_Server/public/index.html"
echo "Web export je pripravený v Web_Server/public/index.html"

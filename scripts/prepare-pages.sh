#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
OUT="$ROOT/_site"

rm -rf "$OUT"
mkdir -p "$OUT/assets" "$OUT/prototype/assets" "$OUT/prototype/js" "$OUT/presentation"

# Landing intro at site root.
cp "$ROOT/landing/index.html" "$OUT/index.html"

# Interactive prototype at /prototype/ (root index.html — includes hire flow).
cp "$ROOT/index.html" "$OUT/prototype/index.html"
cp "$ROOT/zendesk-logo.png" "$OUT/prototype/" 2>/dev/null || true
cp -R "$ROOT/js/." "$OUT/prototype/js/"
cp -R "$ROOT/assets/." "$OUT/prototype/assets/"

# Presentation at /presentation/.
cp "$ROOT/presentation/index.html" "$OUT/presentation/index.html"
if [[ -d "$ROOT/presentation/assets" ]]; then
  cp -R "$ROOT/presentation/assets/." "$OUT/presentation/assets/"
fi

# Shared assets for landing page (favicon, etc.).
cp -R "$ROOT/assets/." "$OUT/assets/"

touch "$OUT/.nojekyll"

echo "Prepared GitHub Pages artifact at _site/"
echo "  /              landing intro"
echo "  /prototype/    dashboard prototype (hire flow)"
echo "  /presentation/ slide deck"

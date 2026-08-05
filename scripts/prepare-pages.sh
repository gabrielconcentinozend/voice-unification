#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
OUT="$ROOT/_site"

rm -rf "$OUT"
mkdir -p "$OUT/assets" "$OUT/prototype/assets" "$OUT/presentation"

# Landing intro at site root.
cp "$ROOT/landing/index.html" "$OUT/index.html"

# Interactive prototype at /prototype/.
cp "$ROOT/v1/index.html" "$OUT/prototype/index.html"
cp "$ROOT/v1/zendesk-logo.png" "$OUT/prototype/"
cp -R "$ROOT/v1/js" "$OUT/prototype/"
cp -R "$ROOT/v1/assets/." "$OUT/prototype/assets/"
cp -R "$ROOT/assets/." "$OUT/prototype/assets/"

# v1/index.html references repo-root assets via ../assets/ — flatten for /prototype/ deploy.
if [[ "$(uname)" == "Darwin" ]]; then
  sed -i '' 's|\.\./assets/|assets/|g' "$OUT/prototype/index.html"
else
  sed -i 's|\.\./assets/|assets/|g' "$OUT/prototype/index.html"
fi

# Linux Pages is case-sensitive; CSS references build.svg but file is Build.svg.
if [[ ! -e "$OUT/prototype/assets/build.svg" ]]; then
  cp "$OUT/prototype/assets/Build.svg" "$OUT/prototype/assets/build.svg"
fi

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
echo "  /prototype/    dashboard prototype"
echo "  /presentation/ slide deck"

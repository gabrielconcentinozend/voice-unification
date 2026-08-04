#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
OUT="$ROOT/_site"

rm -rf "$OUT"
mkdir -p "$OUT/assets"

# Prototype lives in v1/ locally; publish it at the Pages site root.
cp "$ROOT/v1/index.html" "$OUT/index.html"
cp "$ROOT/v1/zendesk-logo.png" "$OUT/"
cp -R "$ROOT/v1/js" "$OUT/"
cp -R "$ROOT/v1/assets/." "$OUT/assets/"

# Shared nav/copilot icons live in repo-root assets/.
cp -R "$ROOT/assets/." "$OUT/assets/"

# v1/index.html references repo-root assets via ../assets/ — flatten for root deploy.
if [[ "$(uname)" == "Darwin" ]]; then
  sed -i '' 's|\.\./assets/|assets/|g' "$OUT/index.html"
else
  sed -i 's|\.\./assets/|assets/|g' "$OUT/index.html"
fi

# Linux Pages is case-sensitive; CSS references build.svg but file is Build.svg.
if [[ ! -e "$OUT/assets/build.svg" ]]; then
  cp "$OUT/assets/Build.svg" "$OUT/assets/build.svg"
fi

touch "$OUT/.nojekyll"

echo "Prepared GitHub Pages artifact at _site/ ($(wc -c < "$OUT/index.html" | tr -d ' ') bytes index.html)"

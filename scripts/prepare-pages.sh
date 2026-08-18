#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
OUT="$ROOT/_site"

rm -rf "$OUT"
mkdir -p "$OUT/assets" "$OUT/prototype" "$OUT/presentation"

# Landing intro at site root.
cp "$ROOT/landing/index.html" "$OUT/index.html"

# Interactive prototype at /prototype/ — the v2 React app. v1 is still in the
# repo for reference but is no longer published. Installing needs access to
# Zendesk's private registry for the @zendesk-ui packages (see the Pages
# workflow, which writes an .npmrc from the org's Artifactory secrets).
npm --prefix "$ROOT/v2" ci
npm --prefix "$ROOT/v2" run build
cp -R "$ROOT/v2/dist/." "$OUT/prototype/"

# Presentation at /presentation/.
cp "$ROOT/presentation/index.html" "$OUT/presentation/index.html"
if [[ -d "$ROOT/presentation/assets" ]]; then
  cp -R "$ROOT/presentation/assets/." "$OUT/presentation/assets/"
fi

# Shared assets for landing page (favicon, etc.).
cp -R "$ROOT/assets/." "$OUT/assets/"

# v2 refers to its own public files by absolute path (/assets/uber.png etc),
# which the browser resolves against the site root, not /prototype/. Publishing
# them at the root as well is what makes those references resolve. Every name
# that also exists under the repo's own assets/ is a byte-identical copy.
cp -R "$ROOT/v2/public/." "$OUT/"

touch "$OUT/.nojekyll"

echo "Prepared GitHub Pages artifact at _site/"
echo "  /              landing intro"
echo "  /prototype/    dashboard prototype (v2 React build)"
echo "  /presentation/ slide deck"

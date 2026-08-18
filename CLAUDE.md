# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

A static, no-build, no-framework prototype of a Zendesk "AI agents" admin console (FT Unify), plus a slide deck and a landing page. Everything is hand-authored HTML/CSS/vanilla JS — no npm, no bundler, no package.json. Styling uses Zendesk Garden Bedrock (loaded from a CDN `<link>`) as a base reset, with custom CSS on top.

## Running locally

```bash
python3 server.py
```

Serves the repo root at `http://localhost:3000` with caching disabled (so edits show on refresh). `do_POST` on `/feedback` is a legacy Confluence-proxy endpoint (needs `CONFLUENCE_API_TOKEN` env var) — the live prototype's feedback widget no longer calls it; it posts to a Google Apps Script URL (`GOOGLE_SCRIPT_URL` in `v1/index.html`) instead. There is no lint/test/build command in this repo.

Since this is flat static HTML, any static file server works too (e.g. `npx serve`), but `server.py` is the one already wired for the feedback widget's CORS/legacy proxy.

## Repository structure

- **`v1/index.html`** — the actual interactive prototype (~10.9k lines: one giant HTML file with inline `<style>` and `<script>` blocks). This is where almost all product/UI work happens.
- **`presentation/index.html`** — a self-contained slide deck (dark theme, DM Serif Display + Inter) presenting the redesign.
- **`landing/index.html`** — a short intro/splash page linking into the prototype and deck.
- **`index.html`** (repo root) and **`prototype/index.html`** — thin redirect stubs (`meta refresh` + `location.replace`) pointing at `landing/index.html` and `v1/index.html` respectively. Don't add real content here.
- **`js/data-table.js`** — the one shared JS module (`window.DataTable`), used by both `v1/index.html` and other pages to render `<table>` markup from a `{columns, rows, options}` spec. Prefer `DataTable.render`/`.mount` over hand-writing new tables.
- **`assets/`** (and duplicated icons at repo root, plus `v1/assets/`) — SVG/PNG icons and images. Assets are referenced relatively per-page, and some exist in multiple copies (root, `assets/`, `v1/assets/`) because of how GitHub Pages deployment flattens paths — see `scripts/prepare-pages.sh`.
- **`.cursor/rules/table-styling.md`** — binding styling rule for any table component (see below).

## `v1/index.html` architecture (the main prototype)

This is a single-page app simulated entirely with CSS visibility toggling — there is no router:

- Every screen is a `<div class="page" id="page-{id}">`; `showPage(id)` (around line 10017) hides all `.page` elements and activates `#page-{id}`.
- `PAGE_NAV` (built by `buildPageNavMap()`) maps a page id to its top-level nav section (`home`, `analyse`, etc.), driving which sidebar/subnav item highlights and whether the subnav auto-opens.
- `selectNav(key, pageId)` / `openSubnav(key)` / `closeSubnav()` drive the left nav + subnav panel.
- Dozens of small, page-specific functions handle isolated UI behavior (modals, dropdowns, steppers, the agent picker, the Copilot side panel, the feedback widget, monitor/logs filtering, etc.) — these are independent and can usually be edited in isolation without touching `showPage`/nav logic.
- CSS custom properties (colors, spacing, radii) are defined once in `:root` at the top of the file — reuse existing tokens (`--fg-*`, `--bg-*`, `--border-*`, `--sp-*`, `--radius-*`) rather than hardcoding new values.
- Some pages are marked `-old-unused` (e.g. `page-agentbuilder-knowledge-old-unused`) and kept for reference only — don't build on top of these.

When adding a new "page," follow the existing pattern: add a `.page` div with a unique `id="page-{name}"`, wire it into `PAGE_NAV`/subnav if it belongs under a nav section, and reuse `DataTable` for any tabular data.

## Table styling rule (`.cursor/rules/table-styling.md`)

Binding for all table/data-grid components:
- Border: `var(--border-subtle)` (`#e8eaec`), never `--border-default`.
- `thead th` background must be `unset` (transparent, inherits from the outer shell) — never a solid fill.
- The raised-card shadow (`0 -1px 4px rgba(0,0,0,0.05)`) goes on `tbody`, never `thead`.
- Use `.procedures-table-shell` as the reference implementation; applies to `.table-wrap`, `.procedures-table-shell`, and any new table/grid.

## GitHub Pages deployment

`.github/workflows/static.yml` runs on push to `main`, executing `scripts/prepare-pages.sh` to assemble a `_site/` directory (landing at `/`, prototype at `/prototype/`, deck at `/presentation/`), then deploys it via `actions/deploy-pages`.

`/prototype/` serves the **v2 React app**, which the script builds from `v2/` — `v1/index.html` is still in the repo for reference but is no longer published. Installing v2's `@zendesk-ui` packages needs Zendesk's Artifactory, so the workflow writes an `.npmrc` from the org's `ARTIFACTORY_USERNAME`/`ARTIFACTORY_API_KEY` secrets first. Two things the deployed build depends on: `main.tsx` switches to `HashRouter` in production (Pages can't serve deep links), and the script copies `v2/public/` to the site root as well as into `/prototype/`, because v2 refers to its public files by absolute path.

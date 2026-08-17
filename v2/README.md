# FT Unify v2 — AI Agents Prototype (React)

A React/Vite/TypeScript rewrite of the `v1/` static-HTML FT Unify prototype (Zendesk
"AI agents" admin console), built on the Flora design system
(`@zendesk-ui/react-components`) and Zendesk-UI Global navigation
(`@zendesk-ui/navigation`). All 36 pages from v1 are ported. `v1/` remains untouched as
the reference implementation.

## Setup

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Testing

```bash
npx playwright install   # once, before the first test run
npm run test
```

## Tech stack

- React 18, TypeScript, Vite
- Flora design system (`@zendesk-ui/react-components`)
- Zendesk-UI Global navigation (`@zendesk-ui/navigation`)
- `react-router-dom` for client-side routing
- `styled-components` (available for bespoke components; most pages use plain CSS
  classes ported from v1 — see below)
- Playwright for regression tests

## Structure

- `src/nav/` — `AppShell.tsx` (the `Product`/`Header`/`Nav`/`Subnav`/`Main` shell),
  `navConfig.ts` (the single source of truth for routes + Subnav structure, ported from
  v1's `NAV` object), `StickyHeader.tsx` + `pageHeaderConfig.ts` (the in-content page
  header, ported from v1's `PAGE_HEADER_CONFIG`/`updateStickyHeader`).
- `src/state/` — `AgentContext` (active agent + brand filter, ported from v1's
  `selectedAgentId`/`selectedBrandId`), `agentProfiles.ts` (the full `AGENT_PROFILES` data
  model, ported verbatim), `ToastContext`, `CopilotContext`.
- `src/components/` — shared UI: `DataTable` (React port of `js/data-table.js`),
  `InsightDonut` (`InsightRing`/`PiDonut`), `Skeleton`, `TabSwitch`, `AgentPicker`,
  `BrandFilter`, `PageStub`.
- `src/pages/{home,optimize,build,validate,launch,settings}/` — one directory per nav
  section, matching v1's `NAV` groups. Each page is `PageName.tsx` + an optional
  co-located `PageName.css` for classes unique to that page.
- `src/styles/tokens.css` — v1's `:root` design tokens, ported verbatim.
- `src/styles/global.css` — shared "page chrome" vocabulary (`.btn*`, `.card*`,
  `.table-wrap` + cell modifiers, `.tag*`, `.status-tag`, `.form-*`, `.toggle*`,
  `.zero-state*`, etc.) used across most pages, ported once from v1's shared CSS.

## Porting conventions (read before adding a page)

- **Shell vs. content.** The nav shell (`Product`/`Header`/`Nav`/`Subnav`/`Main`) uses
  real `@zendesk-ui/navigation` components, never custom divs — this is the one place
  v2 doesn't pixel-match v1 (v1 hand-built its rail/subnav in CSS). Everything inside
  `Main` pixel-matches v1.
- **Flora where it fits, custom where it doesn't.** Buttons/tables/modals/tabs/fields/
  tags/drawers use Flora components where a page calls for one with no bespoke visual
  requirement. Bespoke widgets with no Flora equivalent (Copilot panel, insight donuts,
  the agent picker, procedure editor, conversation-log context rail, etc.) are built from
  CSS classes ported verbatim from v1, referencing `tokens.css`'s custom properties.
- **Shared vs. page-scoped CSS.** If a class is used by more than one page (or clearly
  will be), it belongs in `styles/global.css`. If it's unique to one page, it goes in a
  co-located `PageName.css`. Table styling specifically follows the binding rule in
  `../.cursor/rules/table-styling.md` (border-subtle, `thead th{background:unset}`,
  shadow on `tbody` not `thead`).
- **`PAGE_COMPONENTS` in `App.tsx`.** Every route always resolves to a component — pages
  not yet ported render `<PageStub>`. Porting a page means adding it to the
  `PAGE_COMPONENTS` map in `App.tsx`, not adding a new route (routes come from
  `navConfig.ts`/`EXTRA_ROUTES`/`SETTINGS_ROUTES`).

## Known gaps / follow-ups

- Several modals from v1 (templates picker, knowledge-source remove, article/draft
  preview, segment create/delete) are decorative in this pass — noted per-page in
  component comments.
- A handful of icon/image assets referenced by ported pages weren't copied into
  `public/assets/` yet (e.g. some `Procedure side panel icons/`, `rail-*.svg`); those
  pages currently reference a path that 404s and should fall back visually, or use a
  substitute inline SVG — check individual page components for notes.
- Bundle isn't code-split yet (`vite build` warns on chunk size) — fine for a
  prototype, worth revisiting with `React.lazy`/route-based splitting if this grows.
- No Playwright tests have been written yet (`tests/` is currently the template stub).
- GitHub Pages deploy (`scripts/prepare-pages.sh`) still points at `v1/` — switching the
  live prototype to v2 is a deliberate follow-up once this build is reviewed, not done
  automatically as part of this port.

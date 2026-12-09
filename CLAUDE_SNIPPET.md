## UI: Graphite design system

All UI in this repo follows the Graphite design system (`graphite-design-system`, pinned in `package.json` / the vendored `static/graphite/` folder; see `VERSION`).

- Read the guides in the design system repo `docs/` before building or changing a screen: `choosing-components.md` (which component for which job), `screen-patterns.md` (recipes for queues, tables, rotas, reports, forms), `responsive-layout.md` (phone and desktop arrangements) and `principles-and-foundations.md`.
- Use only Graphite tokens (`var(--brand)`, `var(--space-4)`, `var(--radius-md)` …) and components. Do not add new colours, fonts, sizes or radii. If no component fits, compose from `Surface`, `Stack`, `Inline`, `Text`.
- Dark theme is the default (`<html data-theme="dark">`); light must also work.
- One primary Button per view. Status always has a word as well as colour. Every table has a phone list (`mobileRow`). Keep screens minimal and clicks few.
- React apps: load `dist/tokens.css`, `dist/bundle.css`, React 18, `dist/bundle.js` and use `window.Graphite`. Server-rendered apps: load `dist/graphite.css` and copy markup from `docs/html-snippets.md`.
- Do not edit the vendored copy. Design changes go in the Graphite repo and are released with a new version tag.

# Graphite

A dark-first design system for web apps: tokens (dark and light), Geist fonts, React components, plain CSS classes, and guides for choosing components and laying out screens on phone and desktop.

```
dist/        what apps use (committed, so no build is needed to consume it)
  tokens.css        colour, type, space, radius, size, width tokens as CSS variables
  bundle.css        component styles
  graphite.css      tokens + components in one file (server-rendered apps)
  bundle.js         React components on window.Graphite
  vendor/           React 18 and ReactDOM 18 (production builds)
  fonts/            Geist and Geist Mono (variable woff2)
  tokens.json       the tokens as data
docs/        the guides (start with choosing-components.md and responsive-layout.md)
src/         the source of truth: edit here, then run npm run release
examples/    react-demo.html and plain.html, open them in a browser
```

## Use it in an app

### Option A: React or any app with a JS build

```sh
npm install github:YOUR-ACCOUNT/graphite#v1.0.0
```

Copy or serve `node_modules/graphite-design-system/dist/` as static files (for example to `/static/graphite/`), then:

```html
<html lang="en" data-theme="dark">
<link rel="stylesheet" href="/static/graphite/tokens.css">
<link rel="stylesheet" href="/static/graphite/bundle.css">
<script src="/static/graphite/vendor/react.production.min.js"></script>
<script src="/static/graphite/vendor/react-dom.production.min.js"></script>
<script src="/static/graphite/bundle.js"></script>
<script>
  const { AppShell, Button } = window.Graphite;
  /* build screens with React.createElement or your own JSX build */
</script>
```

If your app already bundles React, skip the vendor scripts and make sure `window.React` exists before `bundle.js` runs.

### Option B: server-rendered apps (FastAPI, Jinja, HTMX)

Copy `dist/` to the app's static folder and link one file:

```html
<html lang="en" data-theme="dark">
<link rel="stylesheet" href="/static/graphite/graphite.css">
<body class="g-root">
```

Copy markup from `docs/html-snippets.md`. It is generated from the real components, so it always matches.

### Option C: vendored copy

Copy `dist/` and `docs/` into the app (`static/graphite/`, `docs/graphite/`) and note the version from `dist/VERSION`. Simple, but update it by hand.

## Tell Claude about it

Paste `CLAUDE_SNIPPET.md` into each app's `CLAUDE.md`. Claude Code then builds with the system's components and rules instead of inventing styles.

## Themes and per-app accents

`data-theme="dark"` (default) or `"light"` on `<html>`. An app may override only `--brand`, `--brand-hover`, `--on-brand` and `--brand-subtle` (keep text contrast at 4.5:1) to get its own accent; leave every other token alone.

## Change the system

1. Edit `src/tokens.json`, `src/components/bundle.js` or `bundle.css`, or the guides.
2. `npm install` (first time), then `npm run release`. It rebuilds `dist/`, regenerates the HTML snippets and checks contrast, usage notes and completeness.
3. Update `CHANGELOG.md`, commit, and tag (`git tag v1.1.0`). Apps move to the new version when you bump their pin.

Versioning: patch for fixes, minor for new components or tokens, major when something an app uses changes or is removed.

## Notes

- Fonts: Geist and Geist Mono are SIL Open Font License; keep `fonts/` with the system.
- The design system also exists as a page in claude.ai (the source of the guides). When you change the guides here, keep that page in step, or treat this repo as the source and re-import it.

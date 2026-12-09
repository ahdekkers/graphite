Graphite is one dark-first design system for every app you build: personal tools (PAM, a Ghostfolio front end, marketdata strategies) and business tools (supplier quote approval, carer rota and cover). It is for dense, calm, professional screens where the user's next action is one click away.

## How to build with it

1. Start every app with `AppShell`. Put the one primary action of the page in its `actions`.
2. Choose each block from [Choosing components](choosing-components.md). If nothing fits, compose `Surface`, `Stack`, `Inline` and `Text`; do not invent new colours, sizes or fonts.
3. Follow a screen recipe from [Screen patterns](screen-patterns.md) before designing a new layout, and arrange it for phone and desktop with [Responsive layout](responsive-layout.md).
4. Load `tokens.css`, `components/bundle.css`, React 18 and `components/bundle.js`. Components live on `window.Graphite`. Set `<html data-theme="dark">` (default) or `"light"`.

## Principles

- **Show only what is needed.** A screen answers one question. If a number or sentence does not change a decision, remove it. Labels are one to three words; descriptions are one sentence.
- **Mobile and desktop are equals.** Design both arrangements of the same content. Components adapt to the space they are in; touch devices get 44px targets.
- **Fewest clicks.** The thing that needs attention is first on the page. Approving, filtering and opening detail each take one click. Prefer inline editing, a Drawer next to the list, and Toast with Undo over confirmation dialogs.
- **Dark first, light supported.** Design in dark; both themes use the same tokens and hierarchy. Check every new pairing in both.
- **Status is a word, then a colour.** `Badge`, `Banner` and grid cells always carry text or an icon with the colour, so meaning survives colour blindness. Success is blue, danger is coral red, warning is amber; never green against red.
- **Quiet by default.** An empty state says what is empty in one line. No celebration, no emoji, no decorative illustration, no gradients.
- **Numbers are first-class.** Use `figure` styles, tabular figures, right alignment, units in headers, and the word "unknown" for missing data.

## Visual foundations

- **Colour.** Ground `bg`, panels `surface`, floating things `surface-raised`, wells `surface-sunken`. Text is `ink` or `ink-muted`. `brand` (teal) marks the primary action, links and the selected item and is used sparingly: one primary Button per view. Status colours (`success`, `warning`, `danger`) carry state only, never decoration.
- **Type.** Geist for everything, Geist Mono for IDs and code. 14px body for dense screens; 16px `body-lg` for reading drafts and reports. Sentence case. Weight, not size, separates levels inside a card.
- **Space.** A 4px grid. 8px inside a group, 16px between fields and inside cards, 24px between panels, 32px between page sections.
- **Shape and depth.** Radii 6 / 10 / 14. Panels are a hairline border on a flat surface; only menus and overlays have a shadow.
- **Focus.** Every interactive element shows a 2px solid `focus` ring with a 2px offset. Never remove it.
- **Motion.** 150ms ease-out for hover and toggles; nothing animates for decoration. Honour `prefers-reduced-motion`.
- **Layout.** Every screen works on phone and desktop. Choose a page width from the content (`reading`, `default`, `wide`, `full`); cap prose at 68 characters and give the leftover desktop width a job (side rail, list and detail, more columns) instead of leaving it empty. Below 760px the rail becomes a bottom bar, tables become lists and overlays become sheets. See [Responsive layout](responsive-layout.md).

## Content fundamentals

- Verbs on buttons ("Approve and send", "Assign Jon"). Nouns on navigation ("Quotes").
- Say what happened or what to do next, in plain words: "Email sync failed. Reconnect the mailbox."
- Dates `9 Dec 2026`, times 24-hour, currency with its code in headers and symbol in cells.
- Provenance on anything AI-made: who or what drafted it and when ("Drafted 09:14 from quote Q-2041").

## Iconography

A 34-glyph stroke set (`Icon`) drawn for this system. Icons support words; they do not replace them in primary actions. No logo is included; each app supplies its own mark.

## Charts

`ChartFrame` wraps any chart library. Series use `chart-1` to `chart-5` in order; gains `success`, losses `danger`; thresholds `warning`; gridlines `hairline`; the chart sits on `surface-sunken`.

## Open choices

The teal brand, Geist and the 14px density are proposals. Each app may swap `brand`, `brand-hover`, `on-brand` and `brand-subtle` in its own theme; leave every other token alone so apps stay related.

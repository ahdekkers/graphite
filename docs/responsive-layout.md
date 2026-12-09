# Responsive layout: mobile and desktop

These are web apps used on phones and on desktops. Design the phone layout and the desktop layout as two arrangements of the same content, not one layout stretched or squeezed. The aim on desktop is to **use the width for something useful**; the aim on mobile is **everything reachable with one thumb**.

## Breakpoints

| Name | Width | What it means |
| --- | --- | --- |
| Compact | under 760px | Phones. One column. Bottom navigation. |
| Medium | 760 to 1199px | Tablets, small laptops. Left rail, one or two columns. |
| Expanded | 1200px and up | Desktops. Left rail, two or three columns, side panels. |

Two kinds of rule apply:

- **Page-level behaviour** (navigation placement, overlay style, touch sizing) follows the screen. It is built into `AppShell`, `Dialog`, `Drawer`, `ApprovalBar` and the touch rules.
- **Layout components** (`Reader`, `SplitView`, `Grid`, `DataTable` with `mobileRow`) follow the width of the space they are in, so they also work inside a side panel or a Drawer. Never use device sniffing or fixed pixel widths to switch layouts.

## Rule 1: never leave the extra width empty

A fixed-width column on a wide screen is the most common failure. Pick the pattern that fits the content and let it use the room:

| Content | Phone | Desktop (940px+ of content width) | Component |
| --- | --- | --- | --- |
| Long reading: reports, drafts, notes | One column of text, supporting items below | Text column (68 characters) **plus a sticky side rail** with charts, sources and related items | `Reader` |
| A queue of items to work through | List, tap to open detail, Back to return | **List and detail side by side**; first item pre-selected | `SplitView` |
| Records to compare | A List of rows (title, meta, status) | Table with up to six columns, sortable | `DataTable` with `mobileRow` |
| A set of cards or key figures | One column, most important first | As many columns as fit (four Stats across) | `Grid` |
| Who is where over time | Horizontal scroll with names pinned | Full week or month visible | `ScheduleGrid` |
| Charts | Full width, 200px tall | Full width or two side by side, 280 to 360px tall | `ChartFrame` |
| Forms | One column, labels above | One column up to `reading` width, grouped in Cards; never stretch inputs across 1400px | `Page width="reading"` |

If a desktop screen would have more than a quarter of its width empty on both sides of one column, you chose the wrong pattern. Reading text is the only content that should be narrower than its container, and even then give the rest of the width a job.

## Rule 2: pick a page width from the content

Set `width` on `AppShell` (or wrap in `Page`):

| Width | Max | Use for |
| --- | --- | --- |
| `reading` | 68ch | Prose and simple forms. |
| `default` | 1120px | Overview, detail, settings. |
| `wide` | 1480px | Tables, schedules, split views, report with side rail. |
| `full` | none | Charts and canvases. |

Content never exceeds its width; the left navigation stays at its fixed 232px.

## Rule 3: change structure, not just size

- **Navigation.** Desktop uses the left rail. Phones get a bottom bar of at most five items; keep the four most-used and move the rest to Settings.
- **Tables.** Desktop `DataTable`; phone `List`. Provide `mobileRow` and the swap is automatic. Never let a phone scroll a six-column table sideways for routine work.
- **Detail.** Desktop shows it beside the list (`SplitView`) or in a `Drawer`. Phone opens it as a full screen with a Back button.
- **Overlays.** On phones a `Dialog` becomes a bottom sheet and a `Drawer` fills the screen. Keep the decision buttons in the footer.
- **Decisions.** `ApprovalBar` sticks to the bottom of the phone screen with its buttons sharing the width.
- **Toolbars.** On desktop search, filter and actions sit on one row. On phones the search field takes the full row, the `SegmentedControl` sits under it, and secondary actions go into a `Menu`.
- **Charts.** Hide the range control labels you do not need; keep three ranges at most on a phone. Drop gridlines and legends that duplicate the title.

## Rule 4: touch and mouse are decided by the input, not the width

A tablet in landscape is wide but touch. The system switches on `pointer: coarse`:

- Controls grow to 44px high; inputs use 16px text so iOS does not zoom.
- Rows, menu items and tabs get larger hit areas.
- Never put an action only on hover. Every hover action must exist as a visible control or in the row's detail.

Keep at least 8px between tap targets, and keep the primary action in the lower half of the phone screen.

## Rule 5: reading text

- Measure: 68 characters (`width-reading`). Set in characters, never pixels, so it follows the font size.
- 16px / 26px (`body-lg`) on every device.
- Headings use `heading`; `display` shrinks to 26px on phones.
- Images and charts inside text run the full column width.

## Rule 6: spacing scales down gently

Page padding is 32px on medium and expanded screens and 16px on phones. Gaps between panels stay 24px; card padding stays 16px. Do not shrink type below 13px (labels) or 12px (captions) to fit.

## Worked example: PAM report reader

The problem: a fixed-width reader leaves most of a desktop screen empty.

1. Use `AppShell width="wide"`.
2. Put the report in `Reader`. `children` is the text; `aside` is a stack of a compact `ChartFrame` for the figure being discussed, a Card of sources, and a Card of the holdings it affects.
3. On a 1440px screen the text sits at 68 characters with the rail to its right, sticky while reading. At 1280px the rail still fits. On a tablet the rail drops below the text. On a phone it is one column.
4. Inline charts that belong to a sentence stay inline at full column width; the rail holds the standing context.

## Worked example: supplier quotes queue

- Phone: `List` of pending replies; tap one, see the quote summary and the AI draft; `ApprovalBar` sticks to the bottom; Approve returns to the list with a Toast and Undo.
- Desktop: `SplitView` with the list on the left, first pending item selected, draft and `ApprovalBar` on the right; Approve advances to the next item.
- Same components, same copy, different arrangement.

## Checklist before shipping a screen

- Checked at 390px, 768px, 1280px and 1920px, in dark and light.
- At 1920px no content column is a hard-coded width, and no large area is empty without a job.
- At 390px nothing scrolls sideways except `ScheduleGrid`, and every action is reachable without hover.
- The primary action is visible without scrolling on phones, or pinned.
- Every table has `mobileRow`.
- Touch targets are 44px on touch devices; inputs are 16px.
- Text stays at 68 characters, and nothing is smaller than 12px.

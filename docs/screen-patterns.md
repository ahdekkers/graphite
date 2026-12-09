# Screen patterns

Recipes for the screens these apps repeat. Each lists what is on the screen and, deliberately, what is not.

## 1. Approval queue (list, detail, decide)

For AI email replies, supplier quotes, theme reviews, cover assignments.

- `AppShell` with the queue as the landing page; nav badge shows the pending count.
- `SplitView` on `AppShell width="wide"`. List: a `List` of pending items, newest or most urgent first, status as a Badge, with a `SegmentedControl` above (Pending / Approved / All). Desktop pre-selects the first pending item.
- Detail: the source (the supplier's quote, summarised) above, the AI draft in a `Textarea` below, provenance in the subtitle, `ApprovalBar` pinned at the bottom. On phones the list shows alone; opening an item shows the detail with a Back button.
- Approve sends, shows a `Toast` with Undo, and advances to the next item (on phones, back to the list). No confirmation dialog.
- Leave out: charts, totals of approved history, settings links.

## 2. Overview (what needs me?)

- Header: title and the one primary action.
- Row of up to four `Stat` cards, the first being the number that needs action.
- A `Banner` only if something is wrong now.
- One `DataTable` (with `mobileRow`) of the items needing action, with the queue's SegmentedControl. Use `Grid` for the Stat row.
- Leave out: second tables, decorative charts, welcome text.

## 3. Records table

For holdings, suppliers, carers, strategies.

- Toolbar: `TextField` search (left), `SegmentedControl` filter, `Menu` for export or columns (right).
- `AppShell width="wide"`. `DataTable` with `mobileRow`, `density="compact"` for dense data, sortable on the numeric and date columns, sorted by what needs attention.
- Totals in `footer`. Row click opens detail in a `Drawer`, or a page with `Tabs` for deep detail.
- Empty and filtered-empty states use `EmptyState`.

## 4. Rota and cover

- `Banner` or `Stat` above: "2 carers off today, 1 shift uncovered".
- `SegmentedControl` Week / Month, previous/next `IconButton`s.
- On phones the toolbar stacks (nav arrows over the SegmentedControl) and the grid scrolls sideways with names pinned.
- `ScheduleGrid` with sick and needs-cover cells visibly distinct. Clicking a problem cell opens a `Drawer` listing available carers (`List`, ranked by free hours) with `ApprovalBar` "Assign Jon".
- Leave out: separate "absence" and "cover" screens; one grid does both.

## 5. Detail with sections

- Page title and `Badge` status in the header; `Tabs` for Overview / Activity / Files.
- Content in `Card`s, one idea each, two columns on wide screens, one on mobile.
- Primary action in the header, repeated in an `ApprovalBar` only if a decision is pending.

## 6. Report reader

- `AppShell width="wide"` with the report in `Reader`: text at 68 characters, `body-lg`, headings in `heading`.
- Desktop: a sticky side rail (`aside`) holds the standing context: a compact `ChartFrame`, a sources Card, the holdings affected. Phone: one column, rail below the text.
- Charts that belong to a sentence sit inline in `ChartFrame` at full column width, after that sentence, with a source line.
- Feedback ("useful / not useful") lives in a footer `Inline`, not a toolbar.

## 7. Charts and strategy views

- `ChartFrame` per chart: unit in the subtitle, range in `ranges`, series in the legend, source line.
- Parameter inputs for a strategy sit in a `Card` above the chart: `TextField`s and a `Select`, one `Button` "Run".
- Results: `Stat` row (return, drawdown, trades) above a `DataTable` of trades.

## 8. Forms (and settings)

- `Page width="reading"`, one column, labels above, `Stack gap=4`. Group related fields in `Card`s. Mark optional fields.
- Save or Send is the single primary `Button`; Cancel is `ghost`. Validate on blur and show the fix in `error`.

## App recipes

- **Supplier quotes tool:** pattern 1 as the home page; pattern 3 for suppliers; pattern 5 for a supplier page with Tabs Quotes / Replies / Contacts.
- **Carer management:** pattern 4 as the home page; pattern 3 for the carers list; pattern 5 for a carer.
- **PAM:** pattern 2 as home (what needs me this week), pattern 6 for reports, pattern 3 for holdings, pattern 1 for theme and valuation reviews.
- **Ghostfolio-style viewer:** pattern 2 (portfolio value `Stat`s and a `ChartFrame`), pattern 3 for holdings and activities.
- **marketdata:** patterns 7 and 3.

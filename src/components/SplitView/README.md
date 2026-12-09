List and detail on one screen. Both panes show side by side on tablets and desktops; on a phone one pane shows at a time.

**Use when** people work through a queue: AI replies awaiting approval, quotes, carers, theme reviews. Picking the next item is one click because the list never leaves the screen.
**Provide** `list` (a List or DataTable), `detail` (the selected item's Card, draft and ApprovalBar), `showDetail` (true when an item is selected), `onBack` (shown on phones only), `empty` (shown in the detail pane before anything is selected).
**Behaviour (by container width):** 1000px and up: 360px list + fluid detail. 760 to 999px: 300px list + detail. Under 760px: list only; selecting shows detail only with a Back button.
**Rules:** on desktop auto-select the first pending item so the detail pane is never empty. After approving, advance to the next item. Prefer SplitView to Drawer when the user works through many items; use Drawer for a one-off look at detail.

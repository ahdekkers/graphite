An auto-fitting grid of equal columns. As many columns as fit, each at least `min` pixels wide.

**Use when** laying out Stat or Card groups that should be four across on desktop, two on tablet and one on phone without breakpoints.
**Provide** `min` (smallest column width in px, default 240), `gap` (spacing step, default 4), `children`.
**Rules:** use Grid for peer cards of the same kind. For a main area plus rail use Reader or SplitView. Put the card that needs action first; it is first on the phone too.

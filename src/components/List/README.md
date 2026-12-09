A vertical list of rows: title, one line of meta, optional leading element and trailing status.

**Use when** each item is a single thing to open or pick, especially on mobile and as the left side of a master–detail screen (list on the left, Card or Drawer on the right).
**Provide** `items` `[{id, title, meta, leading, trailing, selected, onClick}]`; `List.Row` for custom composition.
**Don't** use for comparing numeric attributes (DataTable). Keep each row to two lines.

A people-by-time grid where each cell has a state. Built for who is sick when and who can cover; works for any rota, availability or booking view.

**States:** `available`, `booked`, `needs` (needs cover), `sick`, `off`. Each shows a word and icon as well as colour.
**Provide** `rows` `[{id,label,sub}]`, `columns` `[{id,label,sub}]`, `cells` `{rowId:{colId:{state,label}}}`, `rowLabel`, `onCellClick(row,col,cell)` (one click opens the cover Drawer), `legend`.
**Rules:** show the current week; the first column stays visible when scrolling. Surface problems (sick, needs cover) in a Banner or Stat above the grid; do not make people hunt for them.

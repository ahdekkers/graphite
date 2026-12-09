The default for lists of records with more than two comparable attributes.

**Use when** people scan, sort and compare rows: quotes, holdings, carers, strategies.
**Provide** `columns` `[{key, header, numeric, sortable, width, render(row)}]`, `rows`, `rowKey` (default `id`), `onRowClick` (the whole row opens the detail: one click), `selectedKey`, `sort` + `onSort({key,dir})`, `density` (`compact` for dense data), `footer` (totals), `empty` (an EmptyState), `maxHeight` (scrolls with a sticky header).
**Rules:** at most six columns visible on desktop; status first or last, as a Badge. Right-align numbers, state the unit in the header. Default sort by what needs attention. On mobile switch to List. Row actions that matter go in the detail view or a trailing IconButton/Menu, never hidden on hover.

**On phones:** give it `mobileRow(row)` returning `{title, meta, leading, trailing}` and below 660px of container width the table is replaced by a List of the same rows (same sort, selection and `onRowClick`). Without `mobileRow` the table scrolls horizontally. Always provide `mobileRow` for tables used on mobile.

The standard panel: optional header (title, subtitle, actions), body, optional footer actions.

**Use when** grouping related information that is read or acted on together.
**Provide** `title`, `subtitle`, `actions` (Badge or IconButton in the header), `footer` (buttons, right-aligned), `flush` (remove body padding for tables and lists), `onClick` (makes the whole card a target), `raised`.
**Rules:** one idea per card. Put a DataTable or List inside with `flush`. Don't nest cards; use Surface or Divider inside.

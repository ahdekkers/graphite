A dropdown list of actions opened from a trigger. Closes on outside click and Escape.

**Use when** a row or card has three or more secondary actions, or one action choice among a few (sort, export).
**Provide** `items` `[{label, icon, danger, onSelect}]`, optional `trigger` (a Button or IconButton, default is the "more" icon), `align` (`right` near the right edge).
**Don't** hide the primary action in a Menu. For two actions show both buttons. For choosing a form value use Select.

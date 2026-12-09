Switches between sections of the same page or object, and keeps the URL-worthy state visible.

**Use when** there are two to six peer views of one subject (Overview / Quotes / Activity; Pending / Approved / Declined).
**Provide** `tabs` `[{id,label,count}]`, `value`, `onChange(id)`.
**Don't** use for filtering a table (SegmentedControl) or for app-level navigation (AppShell nav).

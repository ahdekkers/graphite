The page frame: a left navigation rail (a bottom bar on phones), a page header with title and primary action, and a padded content column.

**Use when** an app has more than one top-level area. Every app starts with it.
**Provide** `brand`, `nav` `[{id,label,icon,badge}]`, `active`, `onNavigate(id)`, `title`, `subtitle`, `actions` (one primary Button), `footer` (user menu), `children`.
**Rules:** at most six nav items; label with nouns. The badge shows what needs the user. Land on the screen that needs action (the pending queue), not a dashboard of vanity numbers.

**Width:** `width` (`reading` / `default` / `wide` / `full`) sets how wide the page content grows; use `wide` for data screens so large monitors are used. On screens under 760px the rail becomes a bottom tab bar with at most five items; keep the first four most-used items and put the rest under Settings.

Centres page content at a chosen maximum width so wide screens do not stretch lines and tables across the whole display. AppShell already wraps its content in a Page; use Page yourself for pages outside AppShell or to give one section a different width.

**Width modes (set on AppShell `width` or Page `width`):**
- `reading` (68ch): running prose only.
- `default` (1120px): overview, detail and form screens.
- `wide` (1480px): tables, schedules, split views.
- `full`: charts and canvases that should use every pixel.

**Rule:** pick the mode from the content, not the device. Never set a fixed pixel width on a content column. Content narrower than the screen is fine; a narrow column that holds the *only* content on a 1440px screen is the problem: give the leftover space a job (see Reader and SplitView).

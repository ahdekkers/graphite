The layout for long reading: a text column capped at a comfortable measure (68 characters) beside a sticky side rail that holds the supporting material.

**Use when** the main content is prose: weekly reports, AI-drafted emails, notes, research write-ups.
**Provide** `children` (the article), `aside` (charts, sources, related items, table of contents), `asideLabel`.
**Behaviour:** when its container is 940px or wider the rail sits to the right, sticky while the article scrolls, so desktop width does work instead of being empty margin. Below that the article is centred and the rail follows it. On a phone everything is one column.
**Rules:** the rail holds things the reader glances at while reading (the chart for the paragraph in view, the sources, the holdings it affects), never a second article. Inline charts in the text use ChartFrame at full column width; the rail uses compact ChartFrames. The measure is in characters, not pixels, so it follows font size; never hard-code a pixel width for text.

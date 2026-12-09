The generic building block: a padded, optionally bordered box on one of four background levels. Reach for it when no named component fits.

**Levels:** `bg` page, `surface` panels (default), `raised` things that float or hover, `sunken` wells such as chart areas, code and inputs.
**Provide** `level`, `padding` (spacing step), `radius` (`sm` `md` `lg`), `bordered`, `as`.
**Rule:** an inner box is never lighter than the one holding it, except `raised` on `surface`.
**Don't** hand-pick colours; always choose a level.

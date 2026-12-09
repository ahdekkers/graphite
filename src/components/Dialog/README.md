A focused modal for a short, blocking decision or a small form.

**Use when** the user must confirm something destructive or irreversible, or answer one or two fields before continuing.
**Provide** `open`, `title`, `onClose`, `children`, `footer` (Buttons, primary last), `size` (`lg` for forms).
**Rules:** title states the question ("Decline this quote?"); the confirm button repeats the verb. Escape and scrim click close it. Reversible actions use Toast with Undo instead. Long content or review work goes in a Drawer.

**On phones** a Dialog becomes a bottom sheet, full width with rounded top corners.

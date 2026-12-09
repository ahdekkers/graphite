The action control. One primary per view.

**Variants:** `primary` the single main action; `secondary` other actions; `ghost` low-emphasis and toolbar actions; `danger` destructive.
**Sizes:** `sm` in tables and toolbars, `md` default, `lg` for touch and mobile primaries.
**Provide** `children` (a verb: "Approve", "Send quote"), `onClick`, optional `icon`, `iconRight`, `loading`, `disabled`, `full`.
**Rules:** label with a verb, two words at most. Show `loading` instead of disabling after click. Destructive confirmations use `danger` inside a Dialog, not on the page. For icon-only use IconButton.

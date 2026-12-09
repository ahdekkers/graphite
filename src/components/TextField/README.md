Single-line text entry with label, hint and error. Pass any native input attribute (`type`, `value`, `onChange`, `placeholder`).

**Use when** the answer is a short free-text or number. Search fields use `icon="search"`.
**Provide** `label` (always), `hint` (format help), `error` (what to do, not what went wrong), `optional`.
**Rules:** label above, never placeholder-only. Mark optional fields, not required ones. Validate on blur, not on every key. Pick the right `type` (`email`, `number`, `date`) so mobile shows the right keyboard.
**Don't** use for choosing among known options (Select, SegmentedControl) or multi-line text (Textarea).

A message that sits in the page flow, above the content it concerns.

**Use when** something needs attention and stays relevant until resolved: sync failure, expiring items, a mode the user is in.
**Provide** `tone`, `title`, `children` (one sentence max), optional `action` (a Button) and `onDismiss`.
**Rules:** the action fixes the problem. One banner per screen at a time; stack at most two. For a result of the user's own action use Toast. For field problems use the field's `error`.

A brief confirmation of the user's own action, ideally with Undo.

**Provide** `children`, `tone`, `action`, `onDismiss`. The app owns placement (bottom centre, `position: fixed`) and the 5 second timer; 8 seconds if there is an Undo.
**Rules:** prefer Toast with Undo over a confirmation Dialog; it saves a click. Never use for errors that need action (Banner) or the only record of something important.

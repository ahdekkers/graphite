# Choosing components

Pick by the user's job, then by data shape. If two fit, take the one with fewer clicks.

## Show data

| The user needs to… | Use | Notes |
| --- | --- | --- |
| Scan and compare many records on several attributes | `DataTable` | Six columns max; status as a Badge; row click opens detail; give it `mobileRow` so it becomes a list on phones. |
| Pick one item from a queue, especially on mobile | `List` | Title, one meta line, trailing status. Pair with a Drawer or detail pane. |
| See one headline number and its movement | `Stat` | Up to four across the top of a screen. |
| See a trend with real values | `ChartFrame` + chart | Unit, range control, source line. |
| See trend at a glance inside a row or Stat | `Sparkline` | No axes; not for reading values. |
| See who is where, over days | `ScheduleGrid` | People down, time across, state per cell. |
| Read a long draft, report or note | `Reader` | Text at 68 characters with a side rail on desktop. |
| Work through a queue, one item after another | `SplitView` | List and detail side by side; one pane at a time on phones. |
| Lay out several peer cards or Stats | `Grid` | As many columns as fit. |
| Know a record's state | `Badge` | One per row; same word everywhere. |

## Get input

| The user needs to… | Use |
| --- | --- |
| Type a short answer or search | `TextField` (search uses `icon="search"`) |
| Edit a draft or write a note | `Textarea` |
| Pick one of 2 to 5 options, switch a view or filter | `SegmentedControl` |
| Pick one of 5 to ~15 options | `Select` |
| Tick independent yes/no choices or select rows | `Checkbox` |
| Turn something on or off with immediate effect | `Switch` |
| Choose a date or time | `TextField type="date"` or `type="time"`; for rota days use `ScheduleGrid` |

## Act

| The user needs to… | Use |
| --- | --- |
| Do the main thing on the screen | `Button variant="primary"` (one per view) |
| Do other things | `Button variant="secondary"` or `ghost` |
| Delete or decline | `Button variant="danger"`, confirmed in a `Dialog` only if it cannot be undone |
| Approve, edit or reject a pending item | `ApprovalBar` |
| Choose among 3+ secondary actions | `Menu` |
| Use an action in a dense toolbar or row | `IconButton` with a `label` |

## Tell the user something

| The situation | Use |
| --- | --- |
| Result of their own action, reversible | `Toast` with Undo |
| Persistent problem or notice about this screen | `Banner` |
| A field is wrong | the field's `error` |
| Nothing to show | `EmptyState` |
| Content is loading | `Skeleton` in the final layout |
| Irreversible or blocking decision | `Dialog` |

## Move around and open detail

| The user needs to… | Use |
| --- | --- |
| Move between app areas | `AppShell` nav |
| Switch sections of one object | `Tabs` |
| Open a record without losing the list | `Drawer` |
| Answer a short blocking question | `Dialog` |

## Control page width

| The page… | Use |
| --- | --- |
| Is mostly prose | `AppShell width="reading"` or `Page width="reading"` |
| Is an overview, detail or form | `default` |
| Has a table, schedule or split view | `wide` |
| Is a chart or canvas | `full` |

## Build something custom

Compose from `Surface` (background level, padding, radius), `Stack`, `Inline`, `Text` and `Divider`. Use only tokens for colour, space and radius. If the custom block repeats in three places, it is a component: add it to the bundle with a preview and README.

## Do not

- Use two primary Buttons in one view.
- Use colour alone to convey status.
- Put the main action in a Menu or behind hover.
- Open a Dialog for something Toast with Undo can handle.
- Put a table inside a Dialog; use a Drawer or a page.
- Show a chart without a unit and a source.
- Use a fixed pixel width for a content column.
- Ship a table without `mobileRow`.

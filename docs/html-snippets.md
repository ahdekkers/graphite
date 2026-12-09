# Plain HTML snippets

Generated from the real components (`npm run snippets`), so the markup always matches the CSS. Use these in server-rendered apps (FastAPI/Jinja, HTMX) that do not use React. Load `graphite.css` and set `<html data-theme="dark">`. Icons are inline SVG; copy the `<svg>` from the snippet or from `docs/icons.html`.

```html
<link rel="stylesheet" href="/static/graphite/graphite.css">
<body class="g-root">
```

CSS-only components (Checkbox, Switch, Card, Badge, Banner, Stat, DataTable, List, EmptyState, Tooltip) need no JavaScript. Stateful ones (SegmentedControl, Tabs, Menu, Dialog, Drawer) need a few lines; the script below handles SegmentedControl and Tabs:

```html
<script>
document.addEventListener('click', (e) => {
  const b = e.target.closest('.g-seg button, .g-tabs [role=tab]');
  if (!b) return;
  const group = b.parentElement;
  const attr = b.hasAttribute('aria-pressed') ? 'aria-pressed' : 'aria-selected';
  group.querySelectorAll('[' + attr + ']').forEach((x) => x.setAttribute(attr, x === b ? 'true' : 'false'));
});
</script>
```

HTMX tip: put `hx-get` / `hx-post` on the same elements (for example the SegmentedControl buttons) to swap the list or detail pane.

## Button

Primary, secondary, ghost, danger. Add `g-btn--sm` / `g-btn--lg` for sizes, `g-btn--full` for full width.

```html
<div><button type="button" class="g-btn g-btn--primary">Approve</button>
  <button type="button" class="g-btn g-btn--secondary">Edit</button>
  <button type="button" class="g-btn g-btn--ghost">Cancel</button>
  <button type="button" class="g-btn g-btn--danger">Delete</button>
</div>
```

## Badge

Tones: neutral, brand, success, warning, danger. Always include the word.

```html
<div>
  <span class="g-badge g-badge--success"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex:none"><path d="M4 12.5l5 5L20 6.5"></path></svg>Approved</span>
  <span class="g-badge g-badge--warning"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex:none"><path d="M12 3a9 9 0 100 18 9 9 0 000-18zM12 7v5l3 2"></path></svg>Pending</span>
  <span class="g-badge g-badge--danger"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex:none"><path d="M12 4l9 16H3zM12 10v4M12 17h.01"></path></svg>Declined</span>
</div>
```

## Banner

Persistent notice at the top of a screen. Tones: info, success, warning, danger.

```html
<div class="g-banner g-banner--warning" role="status">
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex:none"><path d="M12 3a9 9 0 100 18 9 9 0 000-18zM12 7v5l3 2"></path></svg>
  <div class="g-bd">
    <div class="g-bt">3 quotes expire tomorrow</div>
    <div style="color:var(--ink)">Approve or decline them.</div>
  </div>
</div>
```

## TextField

Label above, hint or error below. Set `aria-invalid` and the error id on the input when invalid.

```html
<div class="g-field"><label for=":R0:">Supplier</label>
  <div class="g-inwrap" id=":R0:" aria-describedby=":R0:-d">
    <span class="g-lead"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex:none"><path d="M11 5a6 6 0 100 12 6 6 0 000-12zM20 20l-4.5-4.5"></path></svg></span>
    <input class="g-input g-haslead" type="text" id="supplier" placeholder="Search suppliers" />
  </div>
  <div class="g-hint" id=":R0:-d">As printed on the quote</div>
</div>
```

## Select

Native select with the system style.

```html
<div class="g-field"><label for=":R0:">Status</label>
  <div class="g-inwrap" id=":R0:">
    <select class="g-input" id="status">
      <option value="pending">Pending</option>
      <option value="sent">Sent</option>
    </select>
    <span class="g-trail"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex:none"><path d="M6 9l6 6 6-6"></path></svg></span>
  </div>
</div>
```

## Checkbox and Switch

Pure CSS, no JavaScript needed. The input stays visually hidden and the sibling span draws it.

```html
<div>
  <label class="g-check"><input type="checkbox"/><span class="g-box"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex:none"><path d="M4 12.5l5 5L20 6.5"></path></svg></span>Send a copy to me</label>
  <label class="g-switch"><input type="checkbox" role="switch"/><span class="g-track"></span>Auto-send approved replies</label>
</div>
```

## SegmentedControl

Filter or view switch. Toggle `aria-pressed` on click (see the script at the end).

```html
<div class="g-seg" role="group" aria-label="Filter">
  <button type="button" aria-pressed="true">Pending</button>
  <button type="button" aria-pressed="false">Approved</button>
  <button type="button" aria-pressed="false">All</button>
</div>
```

## Card

Header, body and footer are optional.

```html
<section class="g-card">
  <div class="g-card-h">
    <div class="g-stack" style="gap:2px">
      <h3 class="g-text g-t-heading g-tone-ink">Supplier quote</h3>
      <span class="g-text g-t-caption g-tone-muted">Received 9 Dec</span>
    </div>
  </div>
  <div class="g-card-b">Northgate Packaging</div>
  <div class="g-card-f"><button type="button" class="g-btn g-btn--primary">Review</button>
  </div>
</section>
```

## Stat

Key figure with optional delta (sign sets the arrow and colour).

```html
<div class="g-stat"><span class="g-text g-t-caption g-tone-muted">Open quotes</span>
  <div class="g-inline" style="align-items:flex-end;justify-content:space-between;gap:12px">
    <div class="g-text g-t-figure-lg g-tone-ink">14</div>
  </div>
  <div class="g-inline" style="gap:8px">
    <span class="g-delta g-tone-success"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex:none"><path d="M12 19V5M6 11l6-6 6 6"></path></svg>3</span>
    <span class="g-text g-t-caption g-tone-muted">vs last week</span>
  </div>
</div>
```

## Tabs

Set `aria-selected="true"` on the active tab.

```html
<div class="g-tabs" role="tablist">
  <button role="tab" class="g-tab" aria-selected="true">Pending<span class="g-count">3</span></button>
  <button role="tab" class="g-tab" aria-selected="false">Approved<span class="g-count">18</span></button>
</div>
```

## List

One row per item. Use `<button class="g-row">` when the row is clickable and set `aria-selected` for the selected row.

```html
<div class="g-list" role="list">
  <div class="g-row">
    <div class="g-rb">
      <div class="g-text g-t-body g-tone-ink g-trunc">Northgate Packaging</div>
      <div class="g-text g-t-caption g-tone-muted g-trunc">Draft ready · 09:14</div>
    </div>
    <span class="g-badge g-badge--warning"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex:none"><path d="M12 3a9 9 0 100 18 9 9 0 000-18zM12 7v5l3 2"></path></svg>Pending</span>
  </div>
</div>
```

## DataTable

Wrap in `g-tablewrap`; add `g-num` to numeric cells and headers. Use `g-table--compact` for dense data. Show a list instead on phones (see responsive-layout.md).

```html
<div class="g-tablewrap">
  <table class="g-table">
    <thead>
      <tr>
        <th>Supplier</th>
        <th class="g-num">Amount (GBP)</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Ashby Textiles</td>
        <td class="g-num">12,950.50</td>
      </tr>
    </tbody>
  </table>
</div>
```

## EmptyState

One line of what is empty and one useful action.

```html
<div class="g-empty">
  <div class="g-eic">
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex:none"><path d="M3 6h18v12H3zM3 7l9 7 9-7"></path></svg>
  </div>
  <div class="g-text g-t-heading g-tone-ink">No quotes waiting</div>
  <div style="max-width:360px">New supplier quotes will appear here.</div>
  <div style="margin-top:var(--space-2)">
    <button type="button" class="g-btn g-btn--secondary">Check mailbox</button>
  </div>
</div>
```

## ApprovalBar

Approve, edit, reject. Approve is the only primary button.

```html
<div class="g-approval" role="group" aria-label="Review decision">
  <div class="g-ab">
    <div class="g-text g-t-body g-tone-ink">AI reply to Northgate Packaging</div>
    <div class="g-text g-t-caption g-tone-muted">Drafted 09:14 from quote Q-2041</div>
  </div>
  <div class="g-inline" style="gap:8px">
    <button type="button" class="g-btn g-btn--danger">Reject</button>
    <button type="button" class="g-btn g-btn--secondary"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex:none"><path d="M4 20l1-4L16 5l3 3L8 19zM14 7l3 3"></path></svg>Edit</button>
    <button type="button" class="g-btn g-btn--primary"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex:none"><path d="M4 12.5l5 5L20 6.5"></path></svg>Approve and send</button>
  </div>
</div>
```

## Toast

Confirmation with Undo. Position it fixed at the bottom centre and remove it after about 8 seconds.

```html
<div class="g-toast" role="status">
  <span class="g-tone-success"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex:none"><path d="M4 12.5l5 5L20 6.5"></path></svg></span>
  <span style="flex:1">Reply sent</span>
  <button type="button" class="g-btn g-btn--ghost g-btn--sm">Undo</button>
</div>
```


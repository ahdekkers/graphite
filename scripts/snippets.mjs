// Renders the real components to static HTML so non-React apps (server-rendered templates) can copy exact markup.
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const require = createRequire(import.meta.url);
const React = require('react');
const { renderToStaticMarkup } = require('react-dom/server');
globalThis.window = { React };
require(path.join(root, 'src/components/bundle.js'));
const G = globalThis.window.Graphite;
const h = React.createElement;
const beautify = require('js-beautify').html;
const pretty = (m) => beautify(m, { indent_size: 2, wrap_line_length: 100, unformatted: ['svg', 'span', 'label', 'button', 'a', 'h1', 'h2', 'h3'], inline: ['svg'] });
const html = (el) => pretty(renderToStaticMarkup(el));
const sections = [
  ['Button', 'Primary, secondary, ghost, danger. Add `g-btn--sm` / `g-btn--lg` for sizes, `g-btn--full` for full width.', h('div', null, h(G.Button, { variant: 'primary' }, 'Approve'), h(G.Button, null, 'Edit'), h(G.Button, { variant: 'ghost' }, 'Cancel'), h(G.Button, { variant: 'danger' }, 'Delete'))],
  ['Badge', 'Tones: neutral, brand, success, warning, danger. Always include the word.', h('div', null, h(G.Badge, { tone: 'success' }, 'Approved'), h(G.Badge, { tone: 'warning' }, 'Pending'), h(G.Badge, { tone: 'danger' }, 'Declined'))],
  ['Banner', 'Persistent notice at the top of a screen. Tones: info, success, warning, danger.', h(G.Banner, { tone: 'warning', title: '3 quotes expire tomorrow' }, 'Approve or decline them.')],
  ['TextField', 'Label above, hint or error below. Set `aria-invalid` and the error id on the input when invalid.', h(G.TextField, { id: 'supplier', label: 'Supplier', hint: 'As printed on the quote', placeholder: 'Search suppliers', icon: 'search' })],
  ['Select', 'Native select with the system style.', h(G.Select, { id: 'status', label: 'Status', options: [{ value: 'pending', label: 'Pending' }, { value: 'sent', label: 'Sent' }] })],
  ['Checkbox and Switch', 'Pure CSS, no JavaScript needed. The input stays visually hidden and the sibling span draws it.', h('div', null, h(G.Checkbox, { label: 'Send a copy to me' }), h(G.Switch, { label: 'Auto-send approved replies' }))],
  ['SegmentedControl', 'Filter or view switch. Toggle `aria-pressed` on click (see the script at the end).', h(G.SegmentedControl, { label: 'Filter', value: 'pending', options: [{ value: 'pending', label: 'Pending' }, { value: 'approved', label: 'Approved' }, { value: 'all', label: 'All' }] })],
  ['Card', 'Header, body and footer are optional.', h(G.Card, { title: 'Supplier quote', subtitle: 'Received 9 Dec', footer: h(G.Button, { variant: 'primary' }, 'Review') }, 'Northgate Packaging')],
  ['Stat', 'Key figure with optional delta (sign sets the arrow and colour).', h(G.Stat, { label: 'Open quotes', value: '14', delta: '+3', hint: 'vs last week' })],
  ['Tabs', 'Set `aria-selected="true"` on the active tab.', h(G.Tabs, { value: 'pending', tabs: [{ id: 'pending', label: 'Pending', count: 3 }, { id: 'approved', label: 'Approved', count: 18 }] })],
  ['List', 'One row per item. Use `<button class="g-row">` when the row is clickable and set `aria-selected` for the selected row.', h(G.List, { items: [{ id: 1, title: 'Northgate Packaging', meta: 'Draft ready · 09:14', trailing: h(G.Badge, { tone: 'warning' }, 'Pending') }] })],
  ['DataTable', 'Wrap in `g-tablewrap`; add `g-num` to numeric cells and headers. Use `g-table--compact` for dense data. Show a list instead on phones (see responsive-layout.md).', h(G.DataTable, { rows: [{ id: 1, supplier: 'Ashby Textiles', amount: '12,950.50' }], columns: [{ key: 'supplier', header: 'Supplier' }, { key: 'amount', header: 'Amount (GBP)', numeric: true }] })],
  ['EmptyState', 'One line of what is empty and one useful action.', h(G.EmptyState, { icon: 'mail', title: 'No quotes waiting', action: h(G.Button, null, 'Check mailbox') }, 'New supplier quotes will appear here.')],
  ['ApprovalBar', 'Approve, edit, reject. Approve is the only primary button.', h(G.ApprovalBar, { title: 'AI reply to Northgate Packaging', meta: 'Drafted 09:14 from quote Q-2041', onApprove() {}, onEdit() {}, onReject() {}, approveLabel: 'Approve and send' })],
  ['Toast', 'Confirmation with Undo. Position it fixed at the bottom centre and remove it after about 8 seconds.', h(G.Toast, { tone: 'success', action: h(G.Button, { size: 'sm', variant: 'ghost' }, 'Undo') }, 'Reply sent')],
];
let md = `# Plain HTML snippets

Generated from the real components (\`npm run snippets\`), so the markup always matches the CSS. Use these in server-rendered apps (FastAPI/Jinja, HTMX) that do not use React. Load \`graphite.css\` and set \`<html data-theme="dark">\`. Icons are inline SVG; copy the \`<svg>\` from the snippet or from \`docs/icons.html\`.

\`\`\`html
<link rel="stylesheet" href="/static/graphite/graphite.css">
<body class="g-root">
\`\`\`

CSS-only components (Checkbox, Switch, Card, Badge, Banner, Stat, DataTable, List, EmptyState, Tooltip) need no JavaScript. Stateful ones (SegmentedControl, Tabs, Menu, Dialog, Drawer) need a few lines; the script below handles SegmentedControl and Tabs:

\`\`\`html
<script>
document.addEventListener('click', (e) => {
  const b = e.target.closest('.g-seg button, .g-tabs [role=tab]');
  if (!b) return;
  const group = b.parentElement;
  const attr = b.hasAttribute('aria-pressed') ? 'aria-pressed' : 'aria-selected';
  group.querySelectorAll('[' + attr + ']').forEach((x) => x.setAttribute(attr, x === b ? 'true' : 'false'));
});
</script>
\`\`\`

HTMX tip: put \`hx-get\` / \`hx-post\` on the same elements (for example the SegmentedControl buttons) to swap the list or detail pane.

`;
for (const [name, note, el] of sections) md += `## ${name}\n\n${note}\n\n\`\`\`html\n${html(el)}\n\`\`\`\n\n`;
fs.writeFileSync(path.join(root, 'docs/html-snippets.md'), md);
const icons = Object.keys(G.Icon.names ? Object.fromEntries(G.Icon.names.map((n) => [n, 1])) : {});
let ih = '<!doctype html><meta charset="utf-8"><title>Graphite icons</title><link rel="stylesheet" href="../dist/graphite.css"><body class="g-root" style="padding:24px;display:flex;flex-wrap:wrap;gap:24px">';
for (const n of G.Icon.names) ih += `<figure style="margin:0;width:96px;text-align:center">${renderToStaticMarkup(h(G.Icon, { name: n, size: 24 }))}<figcaption class="g-hint">${n}</figcaption></figure>`;
fs.writeFileSync(path.join(root, 'docs/icons.html'), ih);
console.log('snippets written:', sections.length, 'sections');

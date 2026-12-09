// Sanity checks: every token has a usage note, names are unique, dist is complete, text contrast holds.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const t = JSON.parse(fs.readFileSync(path.join(root, 'src/tokens.json'), 'utf8'));
let bad = 0;
const fail = (m) => { console.error('FAIL', m); bad++; };
const names = new Set();
const lists = [t.color.tokens, ...Object.entries(t).filter(([k, v]) => !['name', 'version', 'color', 'type'].includes(k) && v?.tokens).map(([, v]) => v.tokens)];
for (const l of lists) for (const k of l) { if (names.has(k.name)) fail('duplicate token ' + k.name); names.add(k.name); if (!k.usage) fail('no usage note: ' + k.name); }
const lum = (h) => { const c = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).map((x) => (x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4)); return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]; };
const cr = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
const get = (n, th) => t.color.tokens.find((k) => k.name === n).value[th];
for (const th of t.color.themes.map((x) => x.id)) {
  for (const fg of ['ink', 'ink-muted', 'brand', 'success', 'warning', 'danger'])
    for (const bg of ['bg', 'surface', 'surface-raised', 'surface-sunken']) if (cr(get(fg, th), get(bg, th)) < 4.5) fail(`${th}: ${fg} on ${bg} < 4.5`);
  if (cr(get('on-brand', th), get('brand', th)) < 4.5) fail(th + ': on-brand on brand');
  for (const [fg, bg] of [['brand', 'brand-subtle'], ['success', 'success-subtle'], ['warning', 'warning-subtle'], ['danger', 'danger-subtle']]) if (cr(get(fg, th), get(bg, th)) < 4.5) fail(`${th}: ${fg} on ${bg}`);
  for (const bg of ['bg', 'surface', 'surface-raised']) { if (cr(get('border-control', th), get(bg, th)) < 3) fail(`${th}: border-control on ${bg} < 3`); if (cr(get('focus', th), get(bg, th)) < 3) fail(`${th}: focus on ${bg} < 3`); }
}
for (const f of ['tokens.css', 'tokens.json', 'bundle.css', 'bundle.js', 'graphite.css', 'fonts/Geist-Variable.woff2', 'vendor/react.production.min.js']) if (!fs.existsSync(path.join(root, 'dist', f))) fail('missing dist/' + f);
console.log(bad ? bad + ' problem(s)' : 'all checks passed');
process.exit(bad ? 1 : 0);

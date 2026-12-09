// Builds dist/ from src/: tokens.css, tokens.json, fonts, component bundle, vendored React.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const src = (...p) => path.join(root, 'src', ...p);
const dist = (...p) => path.join(root, 'dist', ...p);
const tokens = JSON.parse(fs.readFileSync(src('tokens.json'), 'utf8'));

const themes = tokens.color.themes.map((t) => t.id);
const first = themes[0];
const val = (tok, theme) => (typeof tok.value === 'string' ? tok.value : tok.value[theme] ?? tok.value[first]);
const alias = (v) => v.replace(/^\{(.+)\}$/, 'var(--$1)');
const decl = (list, theme) => list.map((t) => `  --${t.name}: ${alias(val(t, theme))};`).join('\n');

let css = `/* ${tokens.name} — generated from tokens.json. Do not edit by hand. */\n`;
for (const f of tokens.type.fonts) {
  css += `@font-face {\n  font-family: "${f.family}";\n  src: url("${f.file}") format("woff2");\n  font-weight: ${f.weight};\n  font-style: ${f.style || 'normal'};\n  font-display: swap;\n}\n`;
}
const colorAndShadow = [...tokens.color.tokens, ...(tokens.shadow?.tokens || [])];
css += `:root, [data-theme="${first}"] {\n${decl(colorAndShadow, first)}\n  color-scheme: ${first};\n}\n`;
for (const th of themes.slice(1)) css += `[data-theme="${th}"] {\n${decl(colorAndShadow, th)}\n  color-scheme: ${th};\n}\n`;
const plain = [];
for (const fam of Object.keys(tokens)) {
  if (['name', 'version', 'color', 'type', 'shadow'].includes(fam)) continue;
  if (tokens[fam]?.tokens) plain.push(...tokens[fam].tokens);
}
css += `:root {\n${plain.map((t) => `  --${t.name}: ${t.value};`).join('\n')}\n${Object.entries(tokens.type.families).map(([k, v]) => `  --font-${k}: ${v};`).join('\n')}\n}\n`;
css += `html { background: var(--bg); color: var(--ink); font-family: var(--font-sans); }\n`;

fs.rmSync(dist(), { recursive: true, force: true });
fs.mkdirSync(dist('fonts'), { recursive: true });
fs.mkdirSync(dist('vendor'), { recursive: true });
fs.writeFileSync(dist('tokens.css'), css);
fs.copyFileSync(src('tokens.json'), dist('tokens.json'));
for (const f of fs.readdirSync(src('fonts'))) fs.copyFileSync(src('fonts', f), dist('fonts', f));
fs.copyFileSync(src('components', 'bundle.css'), dist('bundle.css'));
fs.copyFileSync(src('components', 'bundle.js'), dist('bundle.js'));
// one-file CSS for apps that want a single link
fs.writeFileSync(dist('graphite.css'), css + '\n' + fs.readFileSync(src('components', 'bundle.css'), 'utf8'));
// vendored React so apps need no CDN
const nm = (p) => path.join(root, 'node_modules', p);
fs.copyFileSync(nm('react/umd/react.production.min.js'), dist('vendor', 'react.production.min.js'));
fs.copyFileSync(nm('react-dom/umd/react-dom.production.min.js'), dist('vendor', 'react-dom.production.min.js'));
fs.writeFileSync(dist('VERSION'), JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8')).version + '\n');
console.log('built dist/:', fs.readdirSync(dist()).join(', '));

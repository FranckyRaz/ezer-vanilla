// Checks the built site: every internal link and image exists, and each page has one H1.
import fs from 'node:fs';
import path from 'node:path';

const root = 'dist';
const base = (process.env.BASE_PATH || '').replace(/\/$/, '');
const pages = fs.readdirSync(root, { recursive: true }).filter((f) => f.endsWith('.html'));
const exists = (u) => {
  if (!u.startsWith(base + '/')) return false;
  const p = path.join(root, decodeURI(u.slice(base.length).split(/[?#]/)[0]));
  return fs.existsSync(p.endsWith('/') ? p + 'index.html' : p);
};
const errors = [];
for (const f of pages) {
  const html = fs.readFileSync(path.join(root, f), 'utf8');
  const urls = [...html.matchAll(/(?:href|src)="(\/[^"]*)"/g)].map((m) => m[1]);
  for (const m of html.matchAll(/srcset="([^"]+)"/g)) urls.push(...m[1].split(',').map((s) => s.trim().split(' ')[0]));
  for (const u of new Set(urls)) if (!exists(u)) errors.push(`${f}: broken ${u}`);
  const h1 = html.match(/<h1[ >]/g)?.length ?? 0;
  if (h1 !== 1) errors.push(`${f}: ${h1} h1`);
  if (/undefined|\[object/.test(html.replace(/<script[\s\S]*?<\/script>/g, ''))) errors.push(`${f}: contains "undefined"`);
}
console.log(`${pages.length} pages checked, ${errors.length} problems`);
if (errors.length) { console.error(errors.join('\n')); process.exit(1); }

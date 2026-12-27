// Checks that .pages.yml (the editor) covers every value in content/, so that saving loses nothing.
import fs from 'node:fs';
import { parse } from 'yaml';

const config = parse(fs.readFileSync('.pages.yml', 'utf8'));
const langs = config.i18n.locales.map((l) => l.code);
const errors = [];
const types = ['string', 'text', 'number', 'boolean', 'image', 'select', 'reference', 'object', 'block'];
const byName = new Map();
const resolve = (f) => (f.component ? { ...config.components[f.component], ...f } : f);

function scalar(f, v, at) {
  if (f.type === 'image') { if (!fs.existsSync('.' + v)) errors.push(`${at}: photo ${v} does not exist`); }
  else if (f.type === 'select') { if (!f.options.values.some((o) => (o.value ?? o) === v)) errors.push(`${at}: "${v}" is not a choice`); }
  else if (f.type === 'reference') { const p = `${byName.get(f.options.collection)?.path}/${v}.json`; if (!fs.existsSync(p)) errors.push(`${at}: ${p} does not exist`); }
  else {
    const want = f.type === 'number' || f.type === 'boolean' ? f.type : 'string';
    if (typeof v !== want) errors.push(`${at}: ${typeof v} instead of ${want}`);
    if (f.options?.maxlength && v.length > f.options.maxlength) errors.push(`${at}: longer than ${f.options.maxlength}`);
    if (f.pattern && !new RegExp(f.pattern.regex ?? f.pattern).test(v)) errors.push(`${at}: does not match the pattern`);
  }
}
function value(f, v, at, localized = f.localized, many = f.list || f.options?.multiple) {
  if (localized) {
    for (const [l, x] of Object.entries(v)) langs.includes(l) ? value(f, x, `${at}.${l}`, false) : errors.push(`${at}: unknown language ${l}`);
  } else if (many) {
    if (!Array.isArray(v)) return errors.push(`${at}: should be a list`);
    const max = f.list?.max ?? f.options?.multiple?.max ?? f.options?.max;
    if (max && v.length > max) errors.push(`${at}: more than ${max} items`);
    v.forEach((x, i) => value(f, x, `${at}[${i}]`, false, false));
  } else if (f.type === 'block') {
    const b = f.blocks.find((x) => x.name === v._block);
    if (!b) return errors.push(`${at}: unknown section ${v._block}`);
    const { _block, ...rest } = v;
    fields(b.fields, rest, `${at}(${_block})`);
  } else if (f.type === 'object') fields(f.fields, v, at);
  else scalar(f, v, at);
}
function fields(list, data, at) {
  const known = new Map(list.map((f) => [f.name, resolve(f)]));
  for (const [k, v] of Object.entries(data)) known.has(k) ? value(known.get(k), v, `${at}.${k}`) : errors.push(`${at}.${k}: no field, would be erased on save`);
}
function definitions(list, at, inside = false) {
  const names = new Set();
  for (const raw of list) {
    if (raw.component && !config.components[raw.component]) errors.push(`${at}.${raw.name}: unknown component`);
    const f = resolve(raw);
    if (names.has(f.name)) errors.push(`${at}.${f.name}: declared twice`);
    names.add(f.name);
    if (!types.includes(f.type)) errors.push(`${at}.${f.name}: unknown type ${f.type}`);
    if (f.localized && inside) errors.push(`${at}.${f.name}: translated twice`);
    for (const g of [f, ...(f.blocks ?? [])]) if (g.fields) definitions(g.fields, `${at}.${f.name}`, inside || f.localized);
  }
}

let count = 0;
for (const c of config.content) byName.set(c.name, c);
for (const c of config.content) {
  definitions(c.fields, c.name, c.localized);
  const files = c.type === 'file' ? [c.path] : fs.readdirSync(c.path).map((f) => `${c.path}/${f}`);
  for (const f of files) {
    count++;
    const data = JSON.parse(fs.readFileSync(f, 'utf8'));
    if (c.localized) for (const [l, x] of Object.entries(data)) fields(c.fields, x, `${f} ${l}`);
    else fields(c.fields, data, f);
  }
}
console.log(`${count} content files checked, ${errors.length} problems`);
if (errors.length) { console.error(errors.join('\n')); process.exit(1); }

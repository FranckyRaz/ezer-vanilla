// Reads everything in /content (edited through Pages CMS) and prepares it for the pages.
// Editors may leave fields empty or delete entries, so nothing here assumes a value exists.
import settingsFile from '../../content/settings.json';
import textsFile from '../../content/texts.json';

export const langs = ['fr', 'en', 'zh'];
export const htmlLang = { fr: 'fr', en: 'en', zh: 'zh-CN' };
const fallback = { fr: ['fr', 'en'], en: ['en', 'fr'], zh: ['zh', 'en', 'fr'] };

const filled = (v) => v !== undefined && v !== null && v !== '' && !(Array.isArray(v) && !v.length);
const isObject = (v) => v && typeof v === 'object' && !Array.isArray(v);
const merge = (base, over) => {
  if (!isObject(base) || !isObject(over)) return filled(over) ? over : base;
  return Object.fromEntries([...new Set([...Object.keys(base), ...Object.keys(over)])].map((k) => [k, merge(base[k], over[k])]));
};

/** Value in the wanted language; anything missing comes from English, then French. */
export const tr = (localized, lang) =>
  [...fallback[lang]].reverse().reduce((acc, l) => merge(acc, localized?.[l]), undefined) ?? '';

export const paragraphs = (text) => (text || '').split(/\n\s*\n|\n/).map((s) => s.trim()).filter(Boolean);
export const list = (v) => (Array.isArray(v) ? v.filter(filled) : []);

const load = (files) =>
  Object.entries(files)
    .map(([path, data]) => ({ ...data, id: path.split('/').pop().replace('.json', '') }))
    .filter((e) => e.visible !== false)
    .sort((a, b) => (a.position ?? 999) - (b.position ?? 999) || a.id.localeCompare(b.id));

export const settings = settingsFile;
export const products = load(import.meta.glob('../../content/products/*.json', { eager: true, import: 'default' }));
export const pages = load(import.meta.glob('../../content/pages/*.json', { eager: true, import: 'default' }));
export const families = load(import.meta.glob('../../content/families/*.json', { eager: true, import: 'default' }));
export const texts = (lang) => tr(textsFile, lang);
export const social = list(settings.social).filter((s) => s.name && /^https?:\/\//.test(s.url ?? ''));

if (!pages.some((p) => p.id === 'home')) throw new Error('content/pages/home.json is missing or hidden: the site needs a home page.');

// ---------- Addresses ----------
const slugify = (s) => (s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
export const base = import.meta.env.BASE_URL.replace(/\/*$/, '/');

const paths = new Map();
for (const lang of langs) {
  const used = new Set(['404', 'admin', 'en', 'zh']);
  for (const [kind, items] of [['page', pages], ['product', products]]) {
    for (const item of items) {
      let slug = '';
      if (item.id !== 'home' || kind === 'product') {
        const wanted = slugify(tr(item.address, lang)) || slugify(item.id) || kind;
        slug = wanted;
        for (let n = 2; used.has(slug); n++) slug = `${wanted}-${n}`;
        used.add(slug);
      }
      paths.set(`${lang}/${kind}/${item.id}`, [lang === 'fr' ? '' : lang, slug].filter(Boolean).join('/'));
    }
  }
}
export const path = (lang, kind, id) => paths.get(`${lang}/${kind}/${id}`);

/** Link to a page or product. A page that was removed leads to the home page. */
export const url = (lang, kind, id) => {
  const p = path(lang, kind, id) ?? path(lang, 'page', 'home');
  return base + (p && p + '/');
};
export const quoteUrl = (lang, product, sample) => {
  const query = [product && `product=${product}`, sample && 'sample=1'].filter(Boolean).join('&');
  return url(lang, 'page', 'contact') + (query && '?' + query);
};

export const allRoutes = () =>
  langs.flatMap((lang) => [
    ...pages.map((entry) => ({ lang, kind: 'page', id: entry.id })),
    ...products.map((entry) => ({ lang, kind: 'product', id: entry.id })),
  ]);

// ---------- Product figures ----------
// Typed once in French notation ("1,6–2,4 %"), shown as "1.6–2.4%" in English and Chinese.
const local = (v, lang) =>
  lang === 'fr' ? String(v).replace(/ %/g, '\u00a0%') : String(v).replace(/(\d),(\d)/g, '$1.$2').replace(/ %/g, '%');

export const productText = (product, lang) => {
  const t = tr(product.text, lang) || {};
  return { ...t, name: t.name || product.id };
};

/** Short value of a characteristic, or '' when unknown. */
export function figure(product, key, lang) {
  const own = productText(product, lang)[key];
  if (filled(own)) return own;
  const v = product.figures?.[key];
  if (!filled(v)) return '';
  return key === 'shelf' ? texts(lang).product.months.replace('{n}', v) : local(v, lang);
}

/** Longer wording for the data sheet when there is one, otherwise the short value. */
export const detail = (product, key, lang) => {
  const long = productText(product, lang)[key + 'Text'];
  if (filled(long)) return long;
  return figure(product, key, lang) || (list(product.facts).includes(key) ? texts(lang).product.onRequest : '');
};

export function specRows(product, lang) {
  const labels = texts(lang).specs;
  return [
    ...['composition', 'grain', 'dosage', 'moisture', 'length', 'vanillin', 'origin', 'method', 'criteria', 'shelf', 'packaging'].map((k) => [labels[k], detail(product, k, lang)]),
    ...list(productText(product, lang).extra).map((r) => [r.label, r.value]),
  ].filter(([k, v]) => k && v);
}

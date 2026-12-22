import { ui } from './ui.js';

// French notation in the data ("1,6–2,4 %") -> "1.6–2.4%" for English and Chinese.
const local = (v, lang) => (lang === 'fr' ? v.replace(/ %/g, '\u00a0%') : v.replace(/(\d),(\d)/g, '$1.$2').replace(/ %/g, '%'));

export function value(product, key, lang) {
  const t = ui[lang];
  const own = product[lang];
  if (key === 'shelf') return product.data.shelf ? t.months(product.data.shelf) : t.onRequest;
  if (key === 'origin') return t.origins[product.origin];
  if (key === 'packaging') return product.packaging ? t.packagings[product.packaging] : t.onRequest;
  if (own[key]) return own[key];
  return product.data[key] ? local(product.data[key], lang) : t.onRequest;
}

export function specRows(product, lang) {
  const own = product[lang];
  const has = (k) => k in product.data || own[k] || own[k + 'Text'] || k === 'origin' || k === 'packaging';
  return ['composition', 'grain', 'dosage', 'moisture', 'length', 'vanillin', 'origin', 'method', 'criteria', 'shelf', 'packaging']
    .filter(has)
    .map((k) => [ui[lang].specs[k], own[k + 'Text'] ?? value(product, k, lang)]);
}

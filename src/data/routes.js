import { products } from './products.js';

export const langs = ['fr', 'en', 'zh'];
export const htmlLang = { fr: 'fr', en: 'en', zh: 'zh-CN' };

// French and English product addresses match the current site, to preserve search rankings.
const pages = {
  home: { fr: '', en: '', zh: '' },
  products: { fr: 'nos-produits', en: 'products', zh: 'products' },
  knowhow: { fr: 'savoir-faire', en: 'know-how', zh: 'know-how' },
  about: { fr: 'a-propos', en: 'about', zh: 'about' },
  quote: { fr: 'contact', en: 'contact', zh: 'contact' },
  legal: { fr: 'mentions-legales', en: 'legal', zh: 'legal' },
};

const slugOf = (page, lang, id) => {
  if (page !== 'product') return pages[page][lang];
  const { slug } = products.find((p) => p.id === id);
  return lang === 'fr' ? slug.fr : slug.en;
};

export const base = import.meta.env.BASE_URL.replace(/\/*$/, '/');

export const path = (lang, page, id) => [lang === 'fr' ? '' : lang, slugOf(page, lang, id)].filter(Boolean).join('/');

export const url = (lang, page, id) => {
  const p = path(lang, page, id);
  return base + (p && p + '/');
};

export const allRoutes = () =>
  langs.flatMap((lang) => [
    ...Object.keys(pages).map((page) => ({ lang, page })),
    ...products.map(({ id }) => ({ lang, page: 'product', id })),
  ]);

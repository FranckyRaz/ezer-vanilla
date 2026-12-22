import { site } from '../data/site.js';

// Before launch, pages carry a noindex tag; crawling stays allowed so that it can be read.
export const GET = ({ site: base }) =>
  new Response(`User-agent: *\nDisallow:\n${site.live ? `\nSitemap: ${new URL('sitemap-index.xml', base)}\n` : ''}`);

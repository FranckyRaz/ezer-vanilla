import { settings, base } from '../lib/content.js';

// Before launch, pages carry a noindex tag; crawling stays allowed so that it can be read.
export const GET = ({ site }) =>
  new Response(`User-agent: *\nDisallow:\n${settings.live ? `\nSitemap: ${new URL(base + 'sitemap-index.xml', site)}\n` : ''}`);

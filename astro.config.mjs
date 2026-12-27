import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  // SITE_URL and BASE_PATH are set by the GitHub Pages preview, which lives in a sub-folder.
  site: process.env.SITE_URL || 'https://ezer-vanilla.com',
  base: process.env.BASE_PATH || '/',
  trailingSlash: 'always',
  integrations: [sitemap({ filter: (page) => !page.endsWith('/admin/'), i18n: { defaultLocale: 'fr', locales: { fr: 'fr', en: 'en', zh: 'zh-CN' } } })],
});

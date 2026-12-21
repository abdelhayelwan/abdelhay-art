// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import vercel from '@astrojs/vercel';

export default defineConfig({
  site: 'https://abdelhay.art',
  trailingSlash: 'always',
  i18n: {
    locales: ['ar', 'en'],
    defaultLocale: 'ar',
    routing: { prefixDefaultLocale: false },
  },
  build: { inlineStylesheets: 'auto' },
  redirects: {
    '/writing/': '/journalism/',
    '/services/': '/tools/#services',
    '/en/services/': '/en/tools/#services',
  },
  integrations: [sitemap()],
  adapter: vercel(),
});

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
    '/Abdelhay_Elwan_CV_English.pdf': '/Abdelhay_Elwan_CV_English_2026.pdf',
    '/sitemap.xml': '/sitemap-index.xml',
    '/sitemap.xml/': '/sitemap-index.xml',
    '/blog/cinematic-direction': '/design/',
    '/blog/cinematic-direction/': '/design/',
    '/blog/advertising-campaigns': '/design/',
    '/blog/advertising-campaigns/': '/design/',
    '/blog/ai-content-creation': '/journalism/',
    '/blog/ai-content-creation/': '/journalism/',

  },
  integrations: [sitemap()],
  adapter: vercel(),
});

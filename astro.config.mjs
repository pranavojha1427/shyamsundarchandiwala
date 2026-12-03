import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

const site = process.env.ASTRO_SITE || 'https://shyamsundarchandiwala.com';
const base = process.env.ASTRO_BASE || '/';
const buildDateIso = new Date().toISOString();

export default defineConfig({
  site,
  base,
  output: 'static',
  integrations: [
    sitemap({
      filter: (page) => !/\/404(?:\.html|\/)?$/i.test(page),
      serialize(item) {
        const pathOnly = new URL(item.url).pathname;
        let priority = 0.7;
        let changefreq = 'monthly';
        if (pathOnly === base || pathOnly === '/' || pathOnly === `${base.replace(/\/$/, '')}/`) {
          priority = 1.0;
          changefreq = 'weekly';
        } else if (/\/(showrooms|collections)\/$/.test(pathOnly)) {
          priority = 0.9;
          changefreq = 'weekly';
        } else if (/\/(showrooms|collections)\/[^/]+\/$/.test(pathOnly)) {
          priority = 0.8;
          changefreq = 'weekly';
        } else if (/\/(privacy-policy|terms-conditions|return-refund)\/$/.test(pathOnly)) {
          priority = 0.4;
          changefreq = 'yearly';
        }
        return {
          ...item,
          lastmod: buildDateIso,
          changefreq,
          priority,
        };
      },
    }),
  ],
  build: {
    inlineStylesheets: 'always',
  },
});

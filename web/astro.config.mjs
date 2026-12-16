import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { SITE } from './src/config/site';

export default defineConfig({
  site: process.env.SITE_URL || SITE.url,
  output: 'static',
  integrations: [
    sitemap({
      filter: (page) =>
        !['/404', '/privacy', '/terms', '/cookies'].some((path) =>
          page.includes(path)
        ),
    }),
  ],
  build: {
    format: 'directory',
    inlineStylesheets: 'always',
  },
  compressHTML: true,
  server: {
    port: 4321,
  },
  prefetch: {
    prefetchAll: true,
    defaultStrategy: 'hover',
  },
});

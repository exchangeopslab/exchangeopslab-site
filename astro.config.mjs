import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://exchangeopslab.com',
  trailingSlash: 'always',
  integrations: [
    sitemap({
      changefreq: 'weekly',
      priority: 0.7,
      serialize(item) {
        if (item.url === 'https://exchangeopslab.com/') {
          item.priority = 1.0;
        } else if (
          item.url === 'https://exchangeopslab.com/blog/' ||
          item.url === 'https://exchangeopslab.com/powershell/'
        ) {
          item.priority = 0.9;
        } else if (item.url.startsWith('https://exchangeopslab.com/blog/')) {
          item.priority = 0.8;
        } else if (
          item.url.includes('/privacy/') ||
          item.url.includes('/cookies/') ||
          item.url.includes('/terms/') ||
          item.url.includes('/disclaimer/')
        ) {
          item.priority = 0.3;
          item.changefreq = 'yearly';
        }
        return item;
      }
    })
  ]
});

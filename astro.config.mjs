import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://YOUR-SITE-NAME.netlify.app',
  integrations: [sitemap()],
});

import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://fitxstudio.com.au',
  // /online/ is a plain HTML page copied in after the build (scripts/add-landing-pages.mjs).
  integrations: [sitemap({ customPages: ['https://fitxstudio.com.au/online/', 'https://fitxstudio.com.au/lockin/', 'https://fitxstudio.com.au/lockin/terms/', 'https://fitxstudio.com.au/signature/'] })],
});

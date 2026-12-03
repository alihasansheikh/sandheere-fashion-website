import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import react from '@astrojs/react';

// Change this when the real domain is connected.
export default defineConfig({
  site: 'https://sandheerefashion.com',
  integrations: [react(), sitemap()],
});

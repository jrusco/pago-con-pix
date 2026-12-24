import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';

// URLs have no trailing slash. Keep in step with wrangler.jsonc html_handling.
export default defineConfig({
  site: 'https://pagoconpix.com.ar',
  output: 'static',
  trailingSlash: 'never',
  integrations: [sitemap()],
  build: { format: 'file', inlineStylesheets: 'never' },
  // The CSP blocks data: fonts and inline scripts, so never inline assets.
  vite: { build: { assetsInlineLimit: 0 } },
});

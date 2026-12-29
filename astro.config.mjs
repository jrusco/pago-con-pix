import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';

// URLs have no trailing slash. Keep in step with wrangler.jsonc html_handling.
export default defineConfig({
  site: 'https://pagoconpix.com.ar',
  output: 'static',
  trailingSlash: 'never',
  // /aviso-legal is noindex, so it stays out of the sitemap.
  integrations: [sitemap({ filter: (page) => !/\/aviso-legal\/?$/.test(page) })],
  build: { format: 'file', inlineStylesheets: 'never' },
  // Keep HTML-aware whitespace handling. The 'jsx' mode can join words across lines.
  compressHTML: true,
  // The CSP blocks data: fonts and inline scripts, so never inline assets.
  // Keep the CSS syntax Astro 5 emitted, so older Safari and Chrome still match the breakpoints.
  vite: { build: { assetsInlineLimit: 0, cssTarget: ['chrome87', 'edge88', 'firefox78', 'safari14'] } },
});

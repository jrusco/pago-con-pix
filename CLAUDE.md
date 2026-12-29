# Pago con PIX

## Before any UI work

Read `design/tokens.md` and `design/bias-list.md`.

## Project notes

- Astro static site. Spanish (`es-AR`), light mode only.
- Strict CSP in `public/_headers`:
  - No `<style>` tags or `style` attributes.
  - No inline scripts or event handlers.
  - No external fonts or CDNs.
- URLs have no trailing slash.
- Changeable wallet facts live only in `src/data/wallets.json`. `src/lib/wallets.ts` validates it.
- Hosting: Cloudflare Workers Static Assets (`wrangler.jsonc`).

## Commands

Use Node 22.23.4 or later. CI and Cloudflare use Node 24.

- `npm ci`: install.
- `npm run check`: validate wallet data and types.
- `npm run build`: build into `dist/`.
- `npm test`: run tests. Build first.

# Issue #8 — Subpage UX design spec

Status: ready for Juan's sign-off and SEO review. Do not start #11 implementation until approved.

## Artifacts

- `antes-de-viajar.html` — 5-minute pre-flight checklist.
- `en-la-caja.html` — standing-at-the-register cheat sheet.
- `cuidado-estafas.html` — scams, troubleshooting and wallet support.
- `screenshots/` — 375×812 and 1440×900 captures, fold and full page.

Open each HTML file directly in a browser. Route links use production paths. The HTML files are throwaway design mockups with inline CSS and Google Fonts. Production code in #11 must use Astro components, self-hosted Fontsource fonts, and CSP-safe class/attribute toggles.

## SEO metadata

| Page | Title | Meta description | Canonical |
|---|---|---|---|
| `/antes-de-viajar` | Antes de viajar a Brasil: checklist para pagar con PIX \| Pago con PIX | Checklist de 5 minutos antes de viajar a Brasil: instalá 2 billeteras, verificá tu identidad, revisá tus límites y resolvé los datos del celular. | `https://pagoconpix.com.ar/antes-de-viajar` |
| `/en-la-caja` | Cómo pagar con PIX en la caja en Brasil, paso a paso \| Pago con PIX | Cómo pagar con PIX en un comercio de Brasil: QR, copia e cola o clave PIX. Qué significa "CPF na nota?" y qué mirar antes de confirmar. | `https://pagoconpix.com.ar/en-la-caja` |
| `/cuidado-estafas` | Estafas con PIX en Brasil y qué hacer si algo falla \| Pago con PIX | Cómo evitar el golpe da maquininha y los QR falsos en Brasil, qué hacer si se bloquea tu cuenta o un pago falla, y por qué un PIX no se puede deshacer. | `https://pagoconpix.com.ar/cuidado-estafas` |

Meta descriptions are 145, 135, and 151 characters so Google does not truncate them. Each mockup also sets `og:type`, `og:url`, `og:title`, and `og:description`. `BaseLayout.astro` will add `/og-card.png`, `og:locale`, `og:site_name`, and Twitter card tags in #11.

## Shared shell

- Header: same brand and 3-link nav as the live homepage.
- Active route: `aria-current="page"` gives the current nav link a solid navy fill with white text. The footer link also turns gold.
- Hero: compact Sol Gold band with left-aligned H1 and direct-answer lede. The lede is at most two lines on desktop.
- Key block: the page's direct answer straddles the bottom edge of the gold band, like the homepage console.
- Footer: same shell as the live `Footer.astro`, including the independent-guide disclaimer.

## Page anatomy

### `/antes-de-viajar`

- H1: "Antes de viajar a Brasil: checklist para pagar con PIX".
- Lede: "Dejá todo listo desde Argentina..." with the 5-minute promise.
- Key block: white checklist panel with shadow only.
  - Header: "Tu checklist", "0 de 5 listos" counter, and a segmented progress track.
  - Five real checkbox rows. Each row is at least 56px tall and uses a sculpted keycap-style checkbox.
  - Checked rows stay fully readable. No strikethrough or dimming.
  - State persists in `localStorage` with a `try/catch` fallback.
  - Progress fill uses `transform: scaleX()` only. At 5/5 the fill and counter turn emerald.
- Closing block: "¿Ya estás en Brasil?" with a gold button to `/en-la-caja`.

### `/en-la-caja`

- H1: "Cómo pagar con PIX en la caja".
- Lede: scan the QR, then check amount and merchant name. If asked "CPF na nota?", say "não, obrigado".
- Key block: navy "Antes de confirmar, 2 segundos" card.
  - 1: exact amount in reais. Calls out the R$ 20 vs R$ 200 zero trap.
  - 2: merchant name.
  - Closing line: confirm only after both checks, and keep the receipt.
- "¿Cómo te van a cobrar?": four numbered rows for dynamic QR, printed QR, copia e cola, and Pix keys.
- "Si te preguntan 'CPF na nota?'": warm gold-tint callout with the answer "não, obrigado" set large.
- "Portugués de caja": nine-row table reusing the homepage table style.
- "¿Sin internet?": fallback tips plus a link to `/antes-de-viajar`.
- Closing block: link to `/cuidado-estafas`.

### `/cuidado-estafas`

- H1: "Estafas y problemas con PIX en Brasil".
- Lede: a confirmed PIX cannot be undone. Check amount and merchant, and never hand over your phone.
- Key block: white "Importante" panel for "¿Se puede recuperar un PIX?".
  - Direct answer: "Casi nunca, y no por tu cuenta."
  - Explains the Brazilian refund request and why an Argentine wallet user cannot start it.
  - "Qué hacer" box in gold tint.
- Scam cards on a warm chalk band: "golpe da maquininha" and "QR pegado encima de otro". Each has "Estafa común" badge, "Qué es", and "Cómo evitarlo".
- Troubleshooting rows: blocked account, failed or duplicate payment, and overpayment.
- "Dónde pedir ayuda": all 12 wallets from `wallets.json`, grouped as on the homepage. Each row links to its `support_url` and opens in a new tab. Ualá carries its unconfirmed note.
- "Cuidado con los mensajes falsos" callout and "Verificado: 24/12/2026".
- Closing block: "¿Vas a pagar ahora?" with a gold button to `/en-la-caja`.

## Internal links

- `/antes-de-viajar` links to `/#billeteras` and `/en-la-caja`.
- `/en-la-caja` links to `/antes-de-viajar` and `/cuidado-estafas`.
- `/cuidado-estafas` links to 12 official wallet support pages and `/en-la-caja`.
- The header and footer link to all three subpages and `/`.

## Copy deviations from `v1-copy.md`

- Ledes are shortened to fit two lines on desktop. Every cut detail remains in the page body.
- "MED" is omitted. The copy says "pedido de devolución" in plain Spanish.
- The 2-second check moves to the top of `/en-la-caja`.
- The irreversible-PIX answer becomes the top block of `/cuidado-estafas` instead of repeating lower down.
- Inline links become standalone 48px links so they meet the tap-target rule.
- Dates use the homepage format `24/12/2026`, not `2026-12-24`, so `.mono` passes the figures-only regex.
- Only digits are mono in "0 de 5" and "2 segundos".

## Verified checks

All pass at 375×812 and 1440×900:

- No horizontal overflow.
- Smallest visible text is 15px.
- Every tap target is at least 44px tall.
- Every `.mono` node matches the figures-only regex.
- Every surface has a border or a shadow, never both.
- No colored left-accent borders, gradients, blur, arrows, middle dots, uppercase eyebrows, or scroll animations.
- Direct answer and lede sit fully above the fold on all three pages.
- The checklist counter, progress fill, completion state, and reload persistence work.
- All 12 support links match `wallets.json` exactly.
- Zero mentions of Takenos.

## Implementation notes for #11

- Build with Astro pages and shared components. Do not copy the mockup `<style>` blocks verbatim.
- Use `BaseLayout`, `Header`, `Footer`, `Figures`, and `GUIDES`.
- Render wallet support rows from `src/data/wallets.json`. Keep the Ualá note from its `gotchas`.
- Drive the checklist fill from a data attribute or class list, not an inline `style` mutation, to match the homepage's CSP pattern. Example: `data-done="0..5"` plus CSS `transform: scaleX(...)` rules.
- Keep the checklist usable without JavaScript. Checkboxes still toggle via CSS; only the counter and fill need JS.
- Build on `BaseLayout.astro` so all three routes inherit `/og-card.png`, `og:locale`, `og:site_name`, and Twitter card tags. Confirm those tags render on every route.
- Bundle the checklist script externally through Astro. Production CSP blocks inline scripts, inline styles, and Google Fonts.
- Add `BreadcrumbList` JSON-LD on all three subpages.
- Verify all three routes return HTTP 200 and `sitemap-0.xml` lists all four URLs.
- Verify the final Astro pages with `npm run check`, `npm run build`, and `npm test`.

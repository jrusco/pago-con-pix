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

Meta descriptions are 145, 135, and 151 characters so Google does not truncate them. Each mockup also sets `og:type`, `og:url`, `og:title`, and `og:description`. Building on `BaseLayout.astro` in #11 inherits `/og-card.png`, `og:locale`, `og:site_name`, and Twitter card tags. Custom per-page share cards need an `ogImage` prop (and alt) on `BaseLayout`, new image files, and an update to the `og:image` assertion in `tests/dist.test.mjs`, which currently requires `/og-card.png` on every page.

## Shared shell

- Header: same brand and 3-link nav as the live homepage.
- Active route: `aria-current="page"` gives the current nav link a solid navy fill with white text. The footer link also turns gold. `Header.astro` and `Footer.astro` need current-route logic. Extract the pathname normalization from `BaseLayout.astro` (`replace(/(\/index)?\.html$/, '').replace(/\/$/, '')`) into a shared helper and reuse it in `BaseLayout`, `Header`, and `Footer`.
- Hero: compact Sol Gold band with left-aligned H1 and direct-answer lede. The lede is at most two lines on desktop.
- Key block: the page's direct answer straddles the bottom edge of the gold band, like the homepage console.
- Footer: same shell as the live `Footer.astro`, including the independent-guide disclaimer.

## Page anatomy

### `/antes-de-viajar`

- H1: "Antes de viajar a Brasil: checklist para pagar con PIX".
- Lede: "Dejá todo listo desde Argentina..." with the 5-minute promise.
- Key block: white checklist panel with shadow only.
  - Header: "Tu checklist", "0 de 4 listos" counter, and a continuous progress track. The counter and track ship with `hidden` and the script reveals them.
  - Four counted checkbox rows keyed by task: `billeteras`, `identidad`, `limite`, and `internet` (`id="ck-<key>"`, `data-ck="<key>"`). Each row is at least 56px tall and uses a sculpted keycap-style checkbox.
  - Checked rows stay fully readable. No strikethrough or dimming.
  - State persists in `localStorage` under the task keys with a `try/catch` fallback. Saving and restoring ticks is JavaScript-only; without JavaScript the checkboxes still toggle natively and the counter and track stay hidden.
  - Progress fill uses `transform: scaleX()` only. At 4/4 the fill and counter stay navy and the panel gets `data-complete`. Emerald is not used for completion.
  - Optional note below the list: `stop debit` for travelers paying with card and their dollars. It is not counted, so a pesos-only traveler reaches the completed state after the four counted tasks.
- Closing block: "¿Ya estás en Brasil?" with a gold button to `/en-la-caja`.

### `/en-la-caja`

- H1: "Cómo pagar con PIX en la caja".
- Lede: scan the QR, then check the amount in reais and the name shown. If asked "CPF na nota?", say "não, obrigado".
- Key block: navy "Antes de confirmar, 2 segundos" card.
  - 1: exact amount in reais. Calls out the R$ 20 vs R$ 200 zero trap.
  - 2: "¿Reconocés el nombre?" — the name may be the shop, its legal name, or the person charging. If you do not recognize it, do not confirm; ask whose name the PIX is under. If it does not match or you still doubt it, do not pay.
  - Closing line: confirm only after both checks, and keep the receipt.
- "¿Cómo te van a cobrar?": four numbered rows for dynamic QR, printed QR, copia e cola, and Pix keys. The Pix keys row repeats the name check.
- "Si te preguntan 'CPF na nota?'": warm gold-tint callout with the answer "não, obrigado" set large.
- "Portugués de caja": nine-row table reusing the homepage table style.
- "¿Sin internet?": fallback tips plus a link to `/antes-de-viajar`.
- Closing block: link to `/cuidado-estafas`.

### `/cuidado-estafas`

- H1: "Estafas y problemas con PIX en Brasil".
- Lede: a confirmed PIX cannot be undone. Check the amount and the name shown, and never hand over your phone.
- Key block: white "Importante" panel for "¿Se puede recuperar un PIX?".
  - Direct answer: "Casi nunca, y no por tu cuenta."
  - Explains the Brazilian refund request and why an Argentine wallet user cannot start it.
  - "Qué hacer" box in gold tint.
- Scam cards on a warm chalk band: "golpe da maquininha" and "QR pegado encima de otro". Each has "Estafa común" badge, "Qué es", and "Cómo evitarlo". The QR card uses the same name-recognition rule as `/en-la-caja`.
- Troubleshooting rows: blocked account, failed or duplicate payment, and overpayment. Failed-payment advice says to wait while the payment is pending, retry only when the wallet marks it rejected, and never pay again once money left.
- "Dónde pedir ayuda": all 12 wallets from `wallets.json`. The 11 confirmed wallets are grouped as on the homepage and sorted alphabetically with `localeCompare('es')`. Ualá is a separate note below the groups with its support link and unconfirmed note. Each support link opens in a new tab.
- "Cuidado con los mensajes falsos" callout and "Verificado: 24/12/2026".
- Closing block: "¿Vas a pagar ahora?" with a gold button to `/en-la-caja`.

## Internal links

- `/antes-de-viajar` links to `/#billeteras` and `/en-la-caja`.
- `/en-la-caja` links to `/antes-de-viajar` and `/cuidado-estafas`.
- `/cuidado-estafas` links to 12 official wallet support pages and `/en-la-caja`.
- The header and footer link to all three subpages and `/`.

## Copy deviations from the v1 copy draft

The v1 copy draft (`v1-copy.md`) is not in the repo. Original ledes are quoted here so reviewers can compare them with the shortened mockup ledes.

| Page | Original v1 lede | Current mockup lede |
|---|---|---|
| `/antes-de-viajar` | **Dejá todo listo desde Argentina.** Instalá 2 billeteras que paguen con PIX, verificá tu identidad en las dos, mirá tu límite diario y resolvé cómo vas a tener internet en Brasil. Son 5 minutos y te evitan problemas en la caja. | **Dejá todo listo desde Argentina.** Instalá 2 billeteras con PIX, verificá tu identidad, mirá tu límite diario y resolvé el internet. Son 5 minutos. |
| `/en-la-caja` | **Abrí tu billetera, escaneá el QR de PIX y, antes de confirmar, mirá dos cosas: que el monto en reales sea el correcto y que aparezca el nombre del comercio.** Si te preguntan "CPF na nota?", decí "não, obrigado". | **Escaneá el QR de PIX y, antes de confirmar, mirá el monto en reales y el nombre que aparece.** Si te preguntan “CPF na nota?”, decí “não, obrigado”. |
| `/cuidado-estafas` | **Un PIX confirmado no se puede deshacer.** Por eso, antes de confirmar, mirá siempre el monto en reales y el nombre del comercio. Y no le entregues tu celular a nadie para que haga el pago. | **Un PIX confirmado no se puede deshacer.** Antes de confirmar, mirá el monto en reales y el nombre que aparece. Y no le entregues tu celular a nadie. |

- Ledes are shortened to fit two lines on desktop. Every cut detail remains in the page body.
- "MED" is omitted. The copy says "pedido de devolución" in plain Spanish.
- The 2-second check moves to the top of `/en-la-caja`.
- The irreversible-PIX answer becomes the top block of `/cuidado-estafas` instead of repeating lower down.
- Inline links become standalone 48px links so they meet the tap-target rule.
- Dates use the homepage format `24/12/2026`, not `2026-12-24`, so `.mono` passes the figures-only regex.
- Only digits are mono in "0 de 4" and "2 segundos".
- The name check asks whether the name is recognized and allows a shop name, legal name, or the person charging.
- The `stop debit` step becomes an optional note outside the four counted tasks.
- Failed-payment advice waits for a final status and retries only after a rejection.
- The wallet help list sorts alphabetically and keeps Ualá separate, matching the homepage.

## Verified checks

All pass at 320×568, 375×812, and 1440×900:

- No horizontal overflow.
- Smallest visible text is 15px.
- Every tap target is at least 48px tall.
- Every `.mono` node matches the figures-only regex.
- Every surface has a border or a shadow, never both. Gold-tint panels use `1px solid var(--gold-tint-line)`.
- No colored left-accent borders, gradients, blur, arrows, middle dots, uppercase eyebrows, or scroll animations.
- Direct answer and lede sit fully above the fold on all three pages. At 375×812 and 1440×900, at least two checklist rows are visible above the fold; at 320×568, at least one.
- The checklist counter, progress fill, completion state, reload persistence, and task-based keys work. Without JavaScript, the counter and track stay hidden and checkboxes still toggle natively.
- All 12 support links match `wallets.json` exactly. Group order matches the homepage alphabetical sort, and Ualá stays in its separate note.
- Zero mentions of Takenos.

## Implementation notes for #11

- Build with Astro pages and shared components. Do not copy the mockup `<style>` blocks verbatim.
- Use `BaseLayout`, `Header`, `Footer`, `Figures`, and `GUIDES`.
- Move the shared `.table-card`, `.sum`, and `.verif` rules (and `.uala` if reused) from `src/styles/home.css` to `src/styles/global.css` or a shared component, and delete them from `home.css`. Header and footer styles already live in `global.css`.
- Render wallet support rows from `src/data/wallets.json`. Reuse the homepage's alphabetical `localeCompare('es')` sort and Ualá split. Move the shared selection and sort into `src/lib/wallets.ts` if both pages need it. Keep the Ualá note from its `gotchas`.
- Drive the checklist fill from a data attribute or class list, not an inline `style` mutation, to match the homepage's CSP pattern. Example: `data-done="0..4"` plus CSS `transform: scaleX(...)` rules. Use task-based state keys (`billeteras`, `identidad`, `limite`, `internet`; if an optional stop-debit checkbox is added later, key it `stop-debit`).
- Keep the checklist usable without JavaScript. Checkboxes still toggle natively; only the counter and fill need JavaScript. Ship the counter and track hidden and reveal them from the script. List `localStorage` persistence as JavaScript-only.
- Gold-tint panels use `border: 1px solid var(--gold-tint-line)` and no shadow. Do not use emerald (`--em`) for checklist completion or link underlines; use navy.
- Extract the pathname normalization from `BaseLayout.astro` into a shared helper and reuse it in `BaseLayout`, `Header`, and `Footer` so `aria-current="page"` works with `build.format: 'file'`.
- Build on `BaseLayout.astro` so all three routes inherit `/og-card.png`, `og:locale`, `og:site_name`, and Twitter card tags. Confirm those tags render on every route. Custom cards need an `ogImage` prop on `BaseLayout`, new assets, and a `tests/dist.test.mjs` update.
- Bundle the checklist script externally through Astro. Production CSP blocks inline scripts, inline styles, and Google Fonts.
- Add `BreadcrumbList` JSON-LD on all three subpages.
- Verify all three routes return HTTP 200 and `sitemap-0.xml` lists all four URLs.
- Verify the final Astro pages with `npm run check`, `npm run build`, and `npm test`.

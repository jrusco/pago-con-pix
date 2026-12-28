# Issue #8: Subpage UX design spec (v2 rework)

Status: v2 rework of PR #24. It resolves every P0, P1, and P2 item in the Opus composition review. Ready for Juan's sign-off and SEO review. Do not start #11 implementation until approved.

## Artifacts

- `antes-de-viajar.html`: 5-minute pre-flight checklist.
- `en-la-caja.html`: standing-at-the-register cheat sheet.
- `cuidado-estafas.html`: scams, troubleshooting, and wallet support.

Open each HTML file directly in a browser. Route links use production paths. The files are throwaway mockups with inline CSS and Google Fonts. Production code in #11 uses Astro components, self-hosted Fontsource fonts, and CSP-safe class or attribute toggles.

## What changed from v1

| Review item | v1 | v2 |
|---|---|---|
| P0-1 shell | `.page{max-width:1024px}`, content at x=240–1200 | `.page` deleted. Every block sits in `.wrap` (1200px, 32px gutter), x=152–1288 at 1440 |
| P0-2 antes layout | 1 full-width card plus `.next` strip | 2-column console: checklist left, tinted summary panel right |
| P0-3 hero | 46px, left-aligned, 2–3 lines | 56px, centered, 1 line on desktop; 31px left-aligned on phone |
| P0-4 ledes | 24–28 words, 2 lines | 9–14 words, 1 line on desktop |
| P0-5 straddle | `-72px` / `-50px` | `-120px` / `-80px` |
| P0-6 estafas help | 6 / 3 / 2 grid plus 760px Ualá box | 2 balanced columns, Ualá as a 3rd list |
| P0-7 estafas surfaces | Badges, unlabeled band, `.fake` box, `.irr-do` tint | Badges and `.fake` deleted; band and problems get section H2s; `.irr-do` is a hairline row |
| P0-8 mono | Mono on step digits and the counter | Plus Jakarta Sans 800 with `tabular-nums` |
| P1-1 scale | 6 H2 sizes, 80px gaps, mixed padding | 40/30 section H2, 24/21 card H2/H3, 96/64 gaps, `--pad-card` 32/20 |
| P1-2 baselines | Top-aligned digits | `align-items: first baseline` on `.two li` and `.prob` |
| P1-3 ways digits | 1–4 on alternatives | Digits removed, `.ways li{display:block}` |
| P1-4 repeated name check | 3 copies of ~50 words | Full rule in caja `.two` (tightened) and estafas QR card; ways #4 points back |
| P1-5 CPF alignment | `align-items:center`, 3 left edges | `align-items:start`, 1 left edge |
| P1-6 irr hole | 34px answer, repeated sentence, 17px body | 40px answer centered, sentence cut, 18px body |
| P1-7 `stop debit` row | Orphan 5th pseudo-row | Note inside `.ck-side` |
| P1-8 checkbox | 36px input, 2px/4px lip | Full-row input, 1px edge with 3px navy lip that compresses to 1px |
| P1-9 offline stub | Own section | Hairline note at the end of `.ways` |
| P1-10 closing CTA | Gold button on tint `.next` bar | Live `GUIDES` cards, 2 per page |
| P1-11 link hover | No visible change | 3px underline plus `--gold-wash` fill |
| P1-12 measure | `64ch`, 88–94 characters per line | `--measure: 34em`, about 68–72 characters per line |
| P2-1 row edges | Hover bled 16px past hairlines | `.ck-row{margin:0;padding:16px 0}`; hover styles the box only |
| P2-2 table | `...` header, full width | `Si ves o escuchás`, `max-width:760px`, flush left |
| P2-3 wallet names | Wrapped into the link | 2 columns give every name 1 line |
| P2-4 mobile counter | Cramped header row | Counter moved into the side panel |
| P2-5 caja "2" | Gold mono | Gold sans 800 |
| P2-6 estafas photo | Optional | Deferred: live `/` has no photos |

## SEO metadata

Titles, meta descriptions, canonicals, and Open Graph tags are unchanged from v1.

| Page | Title | Meta description | Canonical |
|---|---|---|---|
| `/antes-de-viajar` | Antes de viajar a Brasil: checklist para pagar con PIX \| Pago con PIX | Checklist de 5 minutos antes de viajar a Brasil: instalá 2 billeteras, verificá tu identidad, revisá tus límites y resolvé los datos del celular. | `https://pagoconpix.com.ar/antes-de-viajar` |
| `/en-la-caja` | Cómo pagar con PIX en la caja en Brasil, paso a paso \| Pago con PIX | Cómo pagar con PIX en un comercio de Brasil: QR, copia e cola o clave PIX. Qué significa "CPF na nota?" y qué mirar antes de confirmar. | `https://pagoconpix.com.ar/en-la-caja` |
| `/cuidado-estafas` | Estafas con PIX en Brasil y qué hacer si algo falla \| Pago con PIX | Cómo evitar el golpe da maquininha y los QR falsos en Brasil, qué hacer si se bloquea tu cuenta o un pago falla, y por qué un PIX no se puede deshacer. | `https://pagoconpix.com.ar/cuidado-estafas` |

The H1s are shorter so they fit 1 line at 56px. The `<title>` keeps the full search phrase.

## Layout system

### Shell parity

- `.wrap{max-width:1200px;margin:0 auto;padding:0 var(--gutter)}`. `--gutter` is 32px, or 16px at 640px and below. The 16px phone gutter matches locked `tokens.md` and live `/`.
- At 1440px, the header, hero, key card, every section, the guide grid, and the footer share 1 axis: x=152–1288 (1136px inner width). This matches live `/`.
- Sections never set their own `max-width`. Only prose blocks cap their width, at `max-width: var(--measure)`:
  - `.ck-d`, `.ways p`, `.offline p`, `.cpf .why`, `.s-intro`, `.irr-body p`, `.blist`
- Exceptions: the `.table-card` caps at 760px, flush left on the axis. The lede has no cap, because it is 1 line on desktop.

### Tokens added on top of the locked v1 set

```css
:root { --gutter: 32px; --pad-card: 32px; --section: 96px; --measure: 34em; }
@media (max-width: 640px) { :root { --gutter: 16px; --pad-card: 20px; --section: 64px; } }
```

`--measure: 34em` replaces the locked `70ch`. At 18px, 34em is 612px, or about 68–72 characters per line.

### Hero and straddle

| Property | Desktop | Phone (≤640px) |
|---|---|---|
| `.sub-hero` padding | `32px 0 152px` | `8px 0 96px` |
| Alignment | Centered | Left |
| H1 | 56px, line-height 1.06, tracking -.035em, `text-wrap: balance` | 31px (live `/` phone size) |
| `.lede` | 19px/1.55, weight 500, `margin: 16px auto 0`, `max-width: none` | 16px/1.45, `margin: 14px 0 0` |
| `.key` margin-top | `-120px` | `-80px` |

The key card is the only element with a negative margin on any page.

### Type scale

| Role | Desktop | Phone |
|---|---|---|
| Hero H1 | 56px | 31px |
| Section H2 (`.s > .wrap > h2`, `.band > .wrap > h2`, `#segui h2`) | 40px / 1.12 | 30px |
| Card H2 and H3 (key cards, `.cpf`, `.ways`, `.scam`, `.prob`, help groups) | 24px / 1.25 | 21px |
| Guide card H3 (`Seguí por acá`) | 36px / 1.05 | 30px |
| Body | 18px / 1.6 | 16px |
| Smallest visible text | 15px | 15px |

### Numbers

- IBM Plex Mono (`.mono`) is reserved for currency amounts and dates: `R$ 20`, `R$ 200`, `R$ 20.000`, `24/12/2026`. Each `.mono` node matches `^[+$R\dUSD.,/–% ]+(USDT)?$`. Amounts use 1 regular space with `white-space: nowrap` and no added letter or word spacing.
- Counters and sequence digits use Plus Jakarta Sans 800 with `font-variant-numeric: tabular-nums`. That covers the checklist counter, the caja `.two` digits 1 and 2, and the gold "2" in the caja card title.

### Spacing and surfaces

- Section gap: `--section`, 96px desktop and 64px phone. The scam band uses it as margin and padding. The footer uses it as top margin.
- Card padding: `--pad-card` on every card. Exception: guide cards keep the live 32px / 24px.
- Each surface has a border or a shadow, never both:
  - Shadow only: `.ck`, `.irr` (`--shadow-console`); `.two` (`--shadow-verdict`); guide cards and `.btn-navy` (flat lip).
  - Border only: `.ck-side`, `.cpf`, `.scam`, `.sup`, `.table-card`, `.ck-box`, `.ck-track`.
- `--gold-tint` appears once per page at most: the `/antes-de-viajar` summary panel and the `/en-la-caja` CPF answer. `/cuidado-estafas` uses none.

### Closing section: `Seguí por acá`

- Replaces the v1 `.next` bars on all 3 pages.
- Markup: `<section class="s" id="segui" aria-labelledby="segui-title">`, `<h2 id="segui-title">Seguí por acá</h2>`, `<ul class="guides">`.
- Each page shows the 2 other guides with the live `GUIDES` copy:
  - `/antes-de-viajar`: En la caja, Estafas y problemas.
  - `/en-la-caja`: Antes de viajar, Estafas y problemas.
  - `/cuidado-estafas`: Antes de viajar, En la caja.
- Grid: `repeat(2, minmax(0, 1fr))`, gap 24px, 1 column at 760px and below.
- Card CSS is the live `.guide` rule: `--gold` fill, `border: 0`, `0 4px 0 var(--gold-lip)` lip, 260px min height, 17px body, underlined `Ver la guía`.

### Header and footer

Both copy live `/` rules. Changes from v1:

- The skip link is a 48px inline-flex button, as on live.
- `.head-row` and `.nav` wrap, as on live.
- The phone nav width rule is scoped to `.head-row nav`. In v1 a bare `nav` selector also hit the footer nav.
- `body` drops `overflow-x: hidden`, so real overflow is no longer masked. It uses `overflow-wrap: break-word` instead.
- `aria-current="page"` keeps the v1 treatment: solid navy nav pill, gold footer link.

## Page anatomy

### `/antes-de-viajar`

- H1: "Checklist de PIX antes de viajar".
- Lede: "**Dejá todo listo desde Argentina:** 4 pasos, 5 minutos."
- Key block: `.ck` 2-column console.
  - Grid: `minmax(0,1.25fr) minmax(0,1fr)`, gap `32px 48px`, padding 32px. 1 column at 1000px and below; 20px padding at 640px and below.
  - Left: "Tu checklist" and 4 rows with no sequence digits. Keys: `billeteras`, `identidad`, `limite`, `internet` (`id="ck-<key>"`, `data-ck="<key>"`).
    - `.ck-row{position:relative;min-height:48px;margin:0;padding:16px 0}`.
    - `.ck-in{position:absolute;inset:0;width:100%;height:100%;opacity:0;margin:0}`, so each full row is the tap target (118–273px tall).
    - `.ck-box`: 1px `--edge` border with a 3px navy bottom lip. When checked, it fills navy and the lip compresses to 1px.
    - Row 1 keeps the "Ver la lista de billeteras" link below the label, on the text column.
  - Right `.ck-side`: `--gold-tint` fill, 1px `--gold-tint-line` border, `--r-md` radius, 24px padding, column flex with 20px gap.
    1. Counter "0 de 4 listos": the "0 de 4" part is 40px Plus Jakarta Sans 800 with `tabular-nums`. It is followed by a full-width progress track. Both ship `hidden`; the script reveals them.
    2. Optional note, plain Spanish first: "Si vas a pagar con tarjeta y tus dólares, avisale a tu banco que no descuente el resumen solo desde pesos (eso se llama *stop debit*)." It is not counted.
    3. "¿Ya estás en Brasil?" with the navy button "Mirá cómo pagar en la caja" linking to `/en-la-caja`. Button: `#0C3B4A` fill, white text (12.07:1), `border: 0`, `0 4px 0 #072731` lip, 48px min height.
  - Fill: driven by `data-done="0..4"` on `.ck` plus CSS `scaleX()` rules. No inline style. At 4/4 the panel also gets `data-complete`. Emerald is not used.
  - State persists in `localStorage` with a `try/catch` fallback. Without JavaScript, checkboxes toggle natively, and the counter and track stay hidden.
- Closing: `Seguí por acá`.

### `/en-la-caja`

- H1: "Cómo pagar con PIX en la caja".
- Lede: "**Antes de confirmar, mirá el monto en reales y el nombre que aparece.**"
- Key block: navy `.two` card, "Antes de confirmar, 2 segundos", with the "2" in gold sans 800.
  - 2 balanced columns with `align-items: first baseline`.
  - Check 1: "Cuidado con los ceros: R$ 20 y R$ 200 se parecen. Si no lo ves bien, pedí que te lo muestren."
  - Check 2: "Puede ser el comercio, su razón social o quien te cobra. Si no lo reconocés, preguntá a nombre de quién sale. Con dudas, no pagues."
  - Closing hairline: confirm, then keep the receipt.
- "¿Cómo te van a cobrar?": 4 hairline rows with no digits: dynamic QR, printed QR, copia e cola, clave PIX. The clave PIX row ends with "Antes de confirmar, hacé el chequeo de 2 segundos de arriba."
  - "¿Sin internet en la caja?" closes the list as a hairline-separated H3 note with a link to `/antes-de-viajar`.
- CPF callout (`.cpf`, gold tint): `align-items: start`. "Decí", "não, obrigado" at 44px, and "(no, gracias) y seguí." stack on 1 left edge.
- "Portugués de caja": 5 rows: QR Code, Valor, Copia e cola, Chave Pix, CPF na nota?. Headers: "Si ves o escuchás" and "Quiere decir". The rows Pagar com Pix, Confirmar, Cancelar, and Comprovante are cut, because each translates to itself. Table max width 760px, flush left.
- Closing: `Seguí por acá`.

### `/cuidado-estafas`

- H1: "Estafas y problemas con PIX".
- Lede: "**Un PIX confirmado no se puede deshacer.** Nunca le des tu celular a nadie."
- Key block: white `.irr` card.
  - Left, vertically centered: H2 "¿Se puede recuperar un PIX?" and the answer "Casi nunca, y no por tu cuenta." at 40px / 1.08.
  - Right, 18px: the Brazilian refund request and why an Argentine wallet cannot start it. Then the exclusion for your own mistakes, then "Qué hacer" as a hairline row. The sentence that repeated the lede is cut.
- "Las 2 estafas más comunes": section H2 on the chalk band. 2 bordered cards: "golpe da maquininha" and "QR pegado encima de otro". The QR card keeps the full name-recognition rule. No badges.
- "Si algo sale mal": section H2. Problem rows use H3 at 24/21 with `align-items: first baseline`:
  - Blocked account.
  - Failed or duplicate payment, including overpayment. Wait while pending, retry only after a rejection, and never pay again once money left.
- "Dónde pedir ayuda":
  - The intro ends with "Instalá billeteras solo desde la tienda oficial."
  - `.help-groups`: 2 columns, 1 column at 860px and below.
    - Column 1, "Desde pesos": Belo, Cocos, Fiwind, Lemon, Mercado Pago, Prex.
    - Column 2, "Desde tus dólares": ARQ (ex DolarApp), Binance, Global66. Then "Bancos y MODO": Brubank, MODO (bancos argentinos). Then "Ualá" as a 3rd list, with its unconfirmed status in `.sup .note`.
  - Each row shows the wallet name (underlined) and a 16×16 external-link SVG (`aria-hidden="true"`). The link carries `aria-label="Ayuda oficial de <Wallet> (se abre en otra pestaña)"`. Rows are 48px min height with a `--gold-wash` hover fill. No visible "Ayuda oficial" label.
  - "Verificado: 24/12/2026".
  - `.uala-note`, `.fake`, and `.badge` are deleted from HTML and CSS.
- Closing: `Seguí por acá`.

## Internal links

- `/antes-de-viajar` links to `/#billeteras`, `/en-la-caja`, and `/cuidado-estafas`.
- `/en-la-caja` links to `/antes-de-viajar` (twice) and `/cuidado-estafas`.
- `/cuidado-estafas` links to 12 official wallet support pages, `/antes-de-viajar`, and `/en-la-caja`.
- The header and footer link to all 3 subpages and `/`.

## Copy deviations from the v1 copy draft

| Page | Original v1 lede | v2 lede |
|---|---|---|
| `/antes-de-viajar` | **Dejá todo listo desde Argentina.** Instalá 2 billeteras que paguen con PIX, verificá tu identidad en las dos, mirá tu límite diario y resolvé cómo vas a tener internet en Brasil. Son 5 minutos y te evitan problemas en la caja. | **Dejá todo listo desde Argentina:** 4 pasos, 5 minutos. |
| `/en-la-caja` | **Abrí tu billetera, escaneá el QR de PIX y, antes de confirmar, mirá dos cosas: que el monto en reales sea el correcto y que aparezca el nombre del comercio.** Si te preguntan "CPF na nota?", decí "não, obrigado". | **Antes de confirmar, mirá el monto en reales y el nombre que aparece.** |
| `/cuidado-estafas` | **Un PIX confirmado no se puede deshacer.** Por eso, antes de confirmar, mirá siempre el monto en reales y el nombre del comercio. Y no le entregues tu celular a nadie para que haga el pago. | **Un PIX confirmado no se puede deshacer.** Nunca le des tu celular a nadie. |

- Every detail cut from a lede appears in the page body. The CPF answer has its own callout.
- "MED" is omitted. The copy says "pedido de devolución".
- Inline links are standalone 48px links so they meet the tap-target rule.
- Dates use `24/12/2026`, so `.mono` passes the figures-only regex.

## Verified checks

Run in headless Chromium at 1440×900, 375×812, and 320×568 on all 3 pages, plus a no-JavaScript run at 375×812:

- Horizontal overflow: 0px everywhere.
- Smallest visible text: 15px.
- Tap targets under 48px: 0. Checkbox inputs cover the full row.
- Surfaces with both a border and a shadow: 0.
- Negative margins: only `.key` (`-120px` desktop, `-80px` phone).
- Middle dots, text arrows, and `.badge`: 0. Visible "Ayuda oficial" labels: 0.
- `.mono` nodes: all match the figures-only regex. No mono font outside `.mono`. Counters compute to Plus Jakarta Sans 800 with `tabular-nums`.
- Axis: the header, hero, key, section H2s, guide grid, help grid, scam grid, and footer share 1 left and right edge at every width.
- Type: H1 is 56px on 1 line at 1440. Each lede is 1 line at 1440. Section H2s are 40px and 30px; card H2/H3 24px and 21px; guide H3 36px and 30px.
- Straddle: the key card overlaps the gold by 120px at 1440 and 80px on phones.
- Contrast: lowest text pair is 7.19:1 (muted on gold tint). 0 pairs fall under AA.
- No JavaScript: the checklist counter and track stay hidden; checkboxes toggle natively.
- All 12 support links match `wallets.json`. Zero mentions of Takenos.

## Implementation notes for #11

- Build Astro pages on `BaseLayout`, `Header`, `Footer`, `Figures`, and `GUIDES`. Do not copy the mockup `<style>` blocks verbatim.
- Add `--pad-card`, `--section`, and `--measure: 34em` to `global.css`. Patch the locked `--measure: 70ch` in `tokens.md` to match.
- Render `Seguí por acá` from `GUIDES`, filtered to drop the current route. Reuse the homepage `.guide` styles from a shared component. Override the grid to 2 columns, with 1 column at 760px and below.
- Move `.table-card`, `.sum`, and `.verif` from `src/styles/home.css` to `global.css` or a shared component.
- Render wallet support rows from `src/data/wallets.json`. Reuse the homepage `localeCompare('es')` sort. Render Ualá as the 3rd list in column 2, with its `gotchas` note.
- Keep the checklist fill on `data-done` plus CSS, as in the mockup. Bundle the script externally; production CSP blocks inline scripts and styles. If an optional stop-debit checkbox is added later, key it `stop-debit`.
- Extract the pathname normalization from `BaseLayout.astro` into a shared helper. Reuse it in `BaseLayout`, `Header`, and `Footer` so `aria-current="page"` works with `build.format: 'file'`.
- All 3 routes inherit `/og-card.png`, `og:locale`, `og:site_name`, and Twitter tags from `BaseLayout`. Custom cards need an `ogImage` prop, new assets, and a `tests/dist.test.mjs` update.
- Add `BreadcrumbList` JSON-LD on all 3 subpages. Confirm `sitemap-0.xml` lists all 4 URLs and each route returns HTTP 200.
- Verify with `npm run check`, `npm run build`, and `npm test`.

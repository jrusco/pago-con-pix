# Pago con PIX: locked v1 tokens (Sol Gold)

Status: locked for v1. Source of truth: `final-home.html`. Supersedes the earlier v1 draft (navy hero band, celeste links), which predates the Sol Gold lock.

Light mode only. The main use case is a tourist at a register in bright sun. A gold field, white console and navy ink give the highest glare contrast. Dark mode would double the contrast checks without serving that case. Revisit in v2 if analytics show night use; the owner decides.

## 1. Direction

- Sunny Sol Gold `#F8D36A` top field. Centered display headline. White console straddles the gold edge.
- Atlantic Navy `#0C3B4A` is the ink, the verdict card and the footer.
- Warm chalk `#FAF8F4` marks secondary bands (wallets) and keycap hover.
- Emerald `#116D3F` means savings or "recommended". It has no other use.
- Plus Jakarta Sans for all text. IBM Plex Mono with tabular figures for numbers only (`15–18%`, `USD 100`, `R$ 300`, `+6–10%`, dates).

## 2. CSS custom properties

```css
:root {
  /* Colour: base */
  --gold: #F8D36A;          /* top field, guide cards, figure on navy */
  --gold-hover: #FBE08F;
  --gold-lip: #C29424;      /* flat bottom lip of gold buttons/cards (decorative) */
  --gold-tint: #FFF8E6;     /* default takeaway (verdict, wait state) */
  --gold-tint-line: #EFDDAE;
  --gold-wash: #FFF6DC;     /* selected keycap, link hover */
  --gold-press: #FFF1C4;    /* keycap :active */
  --gold-head: #FBF0D3;     /* table header row */
  --navy: #0C3B4A;          /* ink, verdict card, keycap lip, footer, focus ring */
  --navy-deep: #06232C;
  --ink: #0C3B4A;
  --muted: #3B5862;         /* secondary text */
  --white: #FFFFFF;         /* console, cards, keycaps */
  --chalk: #FAF8F4;         /* secondary band, keycap hover */
  --chalk-2: #F3EDE1;       /* stepper segment off */
  --line: #E7DECF;          /* surface borders, row dividers */
  --edge: #857C6E;          /* control borders, keycap sides, indicator dot ring */
  --em: #116D3F;            /* savings, recommended */

  /* Colour: comparison chart */
  --bar: #5B6F75;
  --bar-off: #C6BBA8;       /* non-recommended rows after answering (decorative) */
  --track: #F6F1E7;
  --track-line: #E3D8C5;

  /* Colour: on navy */
  --on-navy: #FFFFFF;
  --on-navy-body: #E4EEF1;
  --on-navy-muted: #C9DADF;
  --on-navy-line: rgba(255, 255, 255, .24);

  /* Type */
  --font-sans: "Plus Jakarta Sans", system-ui, -apple-system, "Segoe UI", sans-serif;
  --font-mono: "IBM Plex Mono", ui-monospace, "SFMono-Regular", Menlo, monospace;
  --fw-regular: 400; --fw-medium: 500; --fw-semibold: 600; --fw-bold: 700; --fw-extrabold: 800;
  --text-min: 15px;         /* nothing visible goes below this */
  --text-body: 18px;        /* 16px at <= 640px */
  --text-lg: 20px;          /* question, wallet name */
  --text-xl: 24px;          /* verdict title (21px phone) */
  --text-2xl: 40px;         /* section H2 (30px phone) */
  --text-display: 56px;     /* hero H1 (31px phone) */
  --text-figure: 88px;      /* verdict figure (64px phone) */
  --lh-body: 1.6; --lh-heading: 1.12; --lh-display: 1.06;
  --tracking-display: -.035em;

  /* Space (8px base) */
  --space-1: 8px; --space-2: 16px; --space-3: 24px; --space-4: 32px;
  --space-6: 48px; --space-8: 64px; --space-12: 96px;

  /* Shape */
  --r-lg: 20px;             /* console, table, wallet list, guide cards */
  --r-md: 14px;             /* limits callout */
  --r-sm: 12px;             /* buttons, keycaps, notes */
  --lip: 3px;               /* keycap bottom lip (a border) */
  --lip-pressed: 1px;
  --focus-width: 3px;

  /* Tap targets */
  --tap-min: 48px;
  --key-h: 56px;            /* keycap; 54px at <= 640px, never under 52px */

  /* Shadows: only on surfaces without a border */
  --shadow-console: 0 2px 4px rgba(60,40,10,.06), 0 22px 44px -26px rgba(52,38,20,.40);
  --shadow-verdict: 0 16px 32px -20px rgba(6,35,44,.7);
  --lip-gold: 0 3px 0 var(--gold-lip);   /* flat lip, zero blur, borderless buttons only */

  /* Motion: transform, colour and opacity only */
  --dur-press: 80ms;
  --dur-fast: 150ms;
  --dur-bar: 400ms;
  --ease-out: cubic-bezier(.2, 0, 0, 1);

  /* Layout */
  --container: 1200px;      /* console max 1136px */
  --gutter: 32px;           /* 16px at <= 640px */
  --measure: 70ch;
}
@media (max-width: 640px) {
  :root { --key-h: 54px; --gutter: 16px; --text-body: 16px; }
}
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { transition: none !important; animation: none !important; scroll-behavior: auto !important; }
}
.mono { font-family: var(--font-mono); font-variant-numeric: tabular-nums; }
```

Breakpoints: `640px` (phone, compact fold), `1000px` (single column, verdict first after answering). Grid tracks use `minmax(0, 1fr)`.

## 3. Tailwind v4 `@theme`

```css
@import "tailwindcss";

@theme {
  --color-*: initial;
  --color-gold: #F8D36A;
  --color-gold-hover: #FBE08F;
  --color-gold-lip: #C29424;
  --color-gold-tint: #FFF8E6;
  --color-gold-tint-line: #EFDDAE;
  --color-gold-wash: #FFF6DC;
  --color-gold-press: #FFF1C4;
  --color-gold-head: #FBF0D3;
  --color-navy: #0C3B4A;
  --color-navy-deep: #06232C;
  --color-ink: #0C3B4A;
  --color-muted: #3B5862;
  --color-white: #FFFFFF;
  --color-chalk: #FAF8F4;
  --color-chalk-2: #F3EDE1;
  --color-line: #E7DECF;
  --color-edge: #857C6E;
  --color-em: #116D3F;
  --color-bar: #5B6F75;
  --color-bar-off: #C6BBA8;
  --color-track: #F6F1E7;
  --color-track-line: #E3D8C5;
  --color-on-navy: #FFFFFF;
  --color-on-navy-body: #E4EEF1;
  --color-on-navy-muted: #C9DADF;

  --font-*: initial;
  --font-sans: "Plus Jakarta Sans", system-ui, -apple-system, "Segoe UI", sans-serif;
  --font-mono: "IBM Plex Mono", ui-monospace, "SFMono-Regular", Menlo, monospace;

  --text-*: initial;
  --text-min: 15px;      --text-min--line-height: 1.5;
  --text-base: 16px;     --text-base--line-height: 1.6;
  --text-body: 18px;     --text-body--line-height: 1.6;
  --text-lg: 20px;       --text-lg--line-height: 1.3;
  --text-xl: 24px;       --text-xl--line-height: 1.25;
  --text-2xl: 40px;      --text-2xl--line-height: 1.12;
  --text-display: 56px;  --text-display--line-height: 1.06;  --text-display--letter-spacing: -.035em;
  --text-figure: 88px;   --text-figure--line-height: .9;     --text-figure--letter-spacing: -.05em;

  --spacing: 8px;

  --radius-*: initial;
  --radius-sm: 12px;
  --radius-md: 14px;
  --radius-lg: 20px;

  --shadow-*: initial;
  --shadow-console: 0 2px 4px rgba(60,40,10,.06), 0 22px 44px -26px rgba(52,38,20,.40);
  --shadow-verdict: 0 16px 32px -20px rgba(6,35,44,.7);
  --shadow-lip-gold: 0 3px 0 #C29424;

  --breakpoint-*: initial;
  --breakpoint-phone: 40rem;   /* 640px; use max-phone: for the compact fold */
  --breakpoint-split: 62.5rem; /* 1000px; two-column console from here up */

  --ease-out: cubic-bezier(.2, 0, 0, 1);
  --duration-press: 80ms;
  --duration-fast: 150ms;
  --duration-bar: 400ms;
}

@utility keycap {
  min-height: 56px;
  background: var(--color-white);
  border: 1px solid var(--color-edge);
  border-bottom: 3px solid var(--color-navy);
  border-radius: var(--radius-sm);
  box-shadow: none;
}
@utility tap-min { min-height: 48px; }
```

## 4. Contrast

WCAG 2.x relative luminance: channel `c ≤ 0.04045 ? c/12.92 : ((c+0.055)/1.055)^2.4`, `L = 0.2126R + 0.7152G + 0.0722B`, ratio `(L1+0.05)/(L2+0.05)`. Translucent fills are blended over their real background first.

**Text**

| Foreground | Background | Where | Ratio | Rating |
|---|---|---|---|---|
| Navy `#0C3B4A` | Gold `#F8D36A` | Header, H1, lede, guide cards | 8.34 | AAA |
| Navy `#0C3B4A` | Gold hover `#FBE08F` | Guide card hover, verdict button hover | 9.29 | AAA |
| Navy `#0C3B4A` | Nav tint on gold `#E5C767` (8% navy) | Phone nav buttons | 7.30 | AAA |
| Navy `#0C3B4A` | White `#FFFFFF` | Console, keycaps, tables, wallets | 12.07 | AAA |
| Navy `#0C3B4A` | Chalk `#FAF8F4` | Wallet band, keycap hover | 11.38 | AAA |
| Navy `#0C3B4A` | Gold tint `#FFF8E6` | Default takeaway | 11.39 | AAA |
| Navy `#0C3B4A` | Gold wash `#FFF6DC` | Selected keycap | 11.19 | AAA |
| Navy `#0C3B4A` | Gold press `#FFF1C4` | Keycap `:active` | 10.71 | AAA |
| Navy `#0C3B4A` | Table head `#FBF0D3` | Summary table header | 10.64 | AAA |
| Navy `#0C3B4A` | Even row `#FCFAF6` | Summary table rows | 11.58 | AAA |
| Muted `#3B5862` | White `#FFFFFF` | Notes, help, wallet labels | 7.61 | AAA |
| Muted `#3B5862` | Chalk `#FAF8F4` | Wallet band intro | 7.18 | AAA |
| Emerald `#116D3F` | White `#FFFFFF` | "Te conviene" tag | 6.40 | AA |
| Emerald `#116D3F` | Gold tint `#FFF8E6` | `15–18%` in takeaway | 6.04 | AA |
| White `#FFFFFF` | Emerald `#116D3F` | Tag check icon | 6.40 | AA |
| White `#FFFFFF` | Navy `#0C3B4A` | Verdict title, footer | 12.07 | AAA |
| Gold `#F8D36A` | Navy `#0C3B4A` | Verdict figure, summary checks | 8.34 | AAA |
| On-navy body `#E4EEF1` | Navy `#0C3B4A` | Verdict body | 10.23 | AAA |
| Footer text `#DCE8EC` | Navy `#0C3B4A` | Footer disclaimer | 9.65 | AAA |
| On-navy muted `#C9DADF` | Navy `#0C3B4A` | Verified line, footer base | 8.38 | AAA |
| Note `#F2F7F8` | Note fill `#1F4B58` (8% white on navy) | Verdict note | 8.81 | AAA |

**Non-text (target 3:1 for controls and meaningful graphics)**

| Element | Against | Ratio | Rating |
|---|---|---|---|
| Keycap/control border `#857C6E` | White `#FFFFFF` | 4.11 | Pass |
| Keycap/control border `#857C6E` | Chalk `#FAF8F4` | 3.88 | Pass |
| Keycap lip, focus ring `#0C3B4A` | White `#FFFFFF` | 12.07 | Pass |
| Focus ring `#0C3B4A` | Gold `#F8D36A` | 8.34 | Pass |
| Focus ring on navy `#F8D36A` | Navy `#0C3B4A` | 8.34 | Pass |
| Bar `#5B6F75` | Track `#F6F1E7` | 4.69 | Pass |
| Recommended bar `#116D3F` | Track `#F6F1E7` | 5.68 | Pass |
| Bar off `#C6BBA8` | Track `#F6F1E7` | 1.68 | Decorative: the row's text label carries the value |
| Gold lip `#C29424` | Gold `#F8D36A` / White | 1.92 / 2.78 | Decorative: physical edge only, never the sole boundary |

## 5. Project Bias List

A default chosen on purpose is never flagged in review. Every other default is banned and enforced by the listed check.

| Default | Chosen on purpose? | If banned, enforced by |
|---|---|---|
| Cream background + serif display + terracotta accent | No | Fonts limited to Plus Jakarta Sans and IBM Plex Mono; palette limited to section 2 tokens |
| Near-black background + one acid accent | No | Light mode only; `#0C3B4A` is the darkest fill |
| SaaS card kit (same radius, same grey shadow, gradient washes) | No | `grep -E "gradient"` returns 0; shadows only from `--shadow-*` tokens |
| All-caps tracked eyebrow labels | No | `grep -E "uppercase\|letter-spacing:\s*0?\.[1-9]"` returns 0 |
| Meta strings joined with middle dots | No | `grep -c "·"` returns 0 on every file |
| Arrows on buttons and links | No | `grep -E "→\|&rarr;\|›"` returns 0 |
| Pill buttons as default | No | `grep "999px"` returns 0; radii only `--r-sm/md/lg` |
| Inter | No | `grep -i "inter"` in font stacks returns 0 |
| Gradient text, glows, blur | No | `grep -E "gradient\|blur\(\|background-clip:\s*text"` returns 0 |
| Monospace for prose or labels | No | Every `.mono` node matches `^[+$R\dUSD.,/–% ]+(USDT)?$` |
| Fade-in or slide-up on scroll | No | `grep -E "@keyframes\|IntersectionObserver"` returns 0 |
| Three icon cards | No | Guide cards carry no icons; review |
| Sol Gold top field | Yes | n/a |
| Warm chalk secondary bands | Yes | n/a |
| Keycap bottom lip (3px navy border, compresses to 1px) | Yes | n/a |
| Audit 1, motion: bars `width:100%` + `transform: scaleX(var(--s))`, origin left center; never transition `width`/`height`; no `transition: all`; reduced-motion rule present | Rule | `grep -E "transition:[^;]*(all\|width\|height)"` returns 0; computed `.cmp-bar span` width equals track width and transform is `matrix(--s,…)`; `prefers-reduced-motion` grep returns 1+ |
| Audit 2, surfaces: border OR shadow, never both (inset ring counts as border; keycaps no shadow) | Rule | Script: for each surface selector, computed `border-width > 0` XOR `box-shadow != none` |
| Audit 3, type: stepper in Plus Jakarta Sans; mono for figures only; `p { text-wrap: pretty }`; `h1–h3 { text-wrap: balance }` | Rule | Computed font-family of `[data-counter]` starts with "Plus Jakarta Sans"; `.mono` regex above; grep for both `text-wrap` rules |
| Audit 4, honest scale: bars show extra cost versus the cheapest option (`usd` 0.04, `pix` 0.31, `tarj` 1) with visible mono labels at 15px+ | Rule | Grep `--s:0.04`, `--s:0.31`, `--s:1` on `data-k` rows; computed label font size >= 15px |
| Audit 5, copy: `.lede` reads exactly "Pagás con QR desde tu billetera argentina, pero no siempre es lo más barato." | Rule | String match on `.lede` text |
| Legibility: no visible text < 15px; taps >= 48px; keycaps >= 52px; zero horizontal overflow at 375px and 1440px | Rule | Headless browser script at 375x812 and 1440x900; at 375x812 the takeaway bottom stays <= 800px |

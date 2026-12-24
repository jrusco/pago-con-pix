# Project Bias List

Derived from `design/tokens.md` section 5. Check it before any UI change.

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

## Legibility rule

- No visible text under 15px.
- Tap targets are at least 48px. Keycaps are at least 52px.
- No horizontal overflow from 320px up.

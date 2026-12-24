# Pago con PIX — v1 Product Requirements Document (PRD)

- **Status:** v1 scope locked (2026-12-24)
- **Domain:** `pagoconpix.com.ar`
- **Repository:** `jrusco/pago-con-pix`
- **Logo:** v2C — Sello Viajero (AR celeste + BR green viewfinder brackets + golden dot on `#0C3B4A`)
- **Primary evidence:** [`docs/market-research.md`](./market-research.md) (December 2026)

---

## 1. Product thesis & moat

Argentines traveling to Brazil do not need another noisy rate scraper or 3,000-word SEO blog. December 2026 research flipped the old assumption: paying PIX from pesos costs 6–10% more than paying a credit card bill with your own official-rate dollars, yet 70% of travelers still choose PIX for simplicity (and PIX from pesos still saves 15–18% over paying a card bill in pesos with the 30% tax perception).

**The moat is clarity and presentation.** Competitors either poll fragile rate feeds (CriptoYa quotes frozen for 73–267 days) or bury rules in cluttered, error-prone blogs. Our wedge is an honest, 3-tap *"¿cómo te conviene pagar?"* decision helper paired with dated per-wallet gotchas and standing-at-the-register cheat sheets — with the direct answer above the fold on every page.

---

## 2. Target user, scope & voice

- **Primary user:** the average app-comfortable Argentine tourist paying merchants in Brazil. Every heading, step, and explanation must work effortlessly from retirees to teens.
- **Language & tone:** plain Argentine Spanish (*vos*), casual travel-buddy voice, zero finance jargon (explain concepts like *stop debit* in one plain sentence; never use acronyms like CCL, PTAX, or MED without plain-Spanish context).
- **Device reality:** mobile-first, lightweight, fast over spotty Brazilian roaming or eSIM.
- **Scope boundary:** Argentine tourists paying Brazilian merchants only. Explicitly excludes receiving PIX in Argentina, P2P transfers/remittances, and opening Brazilian bank accounts.

---

## 3. Dual information architecture & v1 pages

The site serves both **WhatsApp sharing** and **Google SEO** without compromising either:

- **Homepage (`/`) = WhatsApp-forwardable pocket guide:** fast, scannable in 60 seconds, clean link-preview metadata, zero walls of text.
- **Focused subpages = answer-first SEO reference hub:** one clean URL per high-intent query, with the direct answer in the first screen and supporting detail below.

| Route | Role | Core content |
|---|---|---|
| `/` | Pocket guide + 3-tap *"¿Cómo te conviene pagar?"* helper | Honest decision flow (tus dólares propios vs. pesos vs. cero vueltas + ≥5% merchant discount check), wallets grouped by funding currency with key gotchas, jump cards to the 3 guides, and footer disclaimer. |
| `/antes-de-viajar` | 5-minute pre-flight checklist | Install 2 backup wallets, complete identity verification before leaving Argentina, check personal limits inside each app, set up mobile data/eSIM (PIX requires internet). |
| `/en-la-caja` | Standing-at-the-register cheat sheet | Dynamic QR on terminal vs. printed static QR vs. *copia e cola* vs. Pix keys (CPF, phone, email, random), key Portuguese terminal words, and the 2-second check before confirming (exact amount in reais + merchant name). |
| `/cuidado-estafas` | Scam prevention & when things go wrong | *Golpe da maquininha*, swapped QR stickers, the blunt truth that PIX payments from Argentina are irreversible (no direct MED refund claim in Brazil), and official support links per wallet. |

### Provider grouping (neutral, no fake #1 ranking)

Intraday rates rotate and the cheapest option is often the traveler's own USD card, so providers are grouped by funding currency rather than ranked #1 to #10:

- **Desde pesos (ARS):** Cocos, Belo, Lemon, Mercado Pago, Prex, Takenos, Fiwind — highlighting real gotchas (e.g., Cocos's initial USD 100/24h cap).
- **Desde tus dólares (USD):** ARQ (ex DolarApp), Global66, Binance — noting the spread across USD-funded wallets and comparing against paying a card bill in USD.
- **Bancos / MODO:** MODO-participating Argentine banks (Galicia, Macro, Nación, Santander, Ciudad/BUEPP, etc.) plus Brubank (explicitly noting Brubank requires being physically in Brazil).

---

## 4. Explicit v1 non-goals

- **No live exchange-rate table or CriptoYa API polling:** avoids stale quotes, single-source dependency, commercial-reuse restrictions, and consumer-law liability for wrong prices.
- **No ads, affiliate links, or popups in v1:** preserves clarity and neutrality (revisit monetization in v2 only after real traffic; avoids CNV crypto-referral rules).
- **No user accounts, logins, cookies, or personal-data storage:** keeps the site fast and outside Ley 25.326 database registration.
- **No multi-article content farm or off-season B2B/nomad guides in v1.**

---

## 5. Freshness & maintenance model

To prevent silent rot without building a fragile live-rates backend, v1 uses a **hybrid freshness model** (evergreen-by-design copy + automated drift detection + human-approved updates):

- **Evergreen core (~80% of copy):** focus on mechanics that rarely change (how PIX works at checkout, QR vs. *copia e cola*, scams, *stop debit* basics, and *how* the FX gap and taxes determine card vs. PIX).
- **Single isolated volatile data file:** store all changeable facts (current macro brecha takeaway, wallet gotchas, official help URLs, and last-verified date) in one structured file so prose never duplicates numbers that can drift.
- **Honest limit framing:** present wallet limits as reference ranges/gotchas with a direct prompt and link to confirm your personal limit inside the app before flying.
- **Automated watch, human publish:** a scheduled drift watcher monitors the official source URLs from `docs/market-research.md` (section 13) and checks an internal CCL–official gap threshold (alert only, never republished). When something changes, it flags us for human verification and a quick update.

---

## 6. Legal, brand & trust posture

- **Trademark posture:** `pagoconpix.com.ar` operates strictly as an independent educational and informational guide (aligned with the Banco Central do Brasil Pix brand manual's educational/informational framing and avoiding any financial-service claim in Argentina's class 36).
- **Footer disclaimer (every page, plain Argentine Spanish):** states clearly that the site is an independent guide, is not a bank or financial/legal advisor, is not affiliated with Pix or Banco Central do Brasil, and that exchange rates and wallet rules change without notice.
- **Visual identity:** v2C (*Sello Viajero*) mark — zero imitation of BCB's 4-diamond PIX logo.

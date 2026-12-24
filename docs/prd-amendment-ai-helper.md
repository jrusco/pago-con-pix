# Pago con PIX — PRD Amendment (Phase 2): Grounded AI Payment Helper

- **Status:** Draft — awaiting Juan's explicit sign-off (no bot may touch code until approved)
- **Sequencing:** **Phase 2** — starts only after the v1 static guide (`pagoconpix.com.ar`, Issues #4–#12) ships and passes Launch QA
- **Base document:** [`docs/prd.md`](./prd.md) (v1, merged in PR #3)
- **Primary evidence:** [`docs/market-research.md`](./market-research.md) (December 2026)

---

## 1. Core wedge & Phase 2 jobs

V1 solves the fast 80% case with a zero-backend static guide and a 2–3 tap decision helper. **Phase 2** adds an optional, **grounded AI payment helper** for the nuanced 20% of traveler questions that depend on a specific purchase amount, a specific wallet combination, or a live macro comparison — while keeping the static guide as the instant, zero-JS primary path on spotty Brazilian roaming.

### Core wedge
A **tool-calling assistant** backed strictly by our verified 12-wallet rule corpus (`src/data/wallets.json`) and live FX rates — paired with a **publicly published evaluation suite of 50+ real tourist scenarios** proving:

- **Zero hallucinated taxes, fees, or wallet rules** (every claim must cite a verified corpus entry or refuse).
- **Exact deterministic math** (all ARS/USD/BRL conversions, 30% tax perception, and merchant PIX-discount breakevens run in deterministic code tools, never LLM mental arithmetic).
- **Explicit refusal on stale or missing data** (if live FX quotes exceed max-age TTL or a wallet isn't in the verified corpus, the helper refuses to invent a number and falls back to evergreen static guidance).
- **Published latency and cost-per-query benchmarks** so users (and technical peers) can verify both reliability and unit economics in the open.

### Phase 2 user jobs
1. **Exact purchase comparison:** *"Quiero pagar R$ 450 en un restaurante, tengo dólares en el banco y pesos en Belo — ¿cuánto me sale cada opción hoy?"*
2. **Discount breakeven check:** *"El hotel me hace 7% de descuento por PIX en R$ 1.800 — ¿me conviene PIX o tarjeta en dólares?"*
3. **Wallet-specific limits & gotchas:** *"Soy cuenta nueva en Cocos y quiero pagar R$ 900 — ¿me deja o llevo otra billetera?"* / *"¿Puedo probar Brubank antes de viajar?"*
4. **Mid-trip troubleshooting:** *"Me bloquearon la cuenta / me debitaron dos veces en Lemon — ¿qué hago ahora?"* (returns exact plain-Spanish steps + verified `support_url` from `wallets.json`, never invents refund rights like direct MED claims).

---

## 2. Explicit Phase 2 non-goals

- **No ungrounded free-form financial, tax, or legal advice:** the assistant never speculates beyond the verified rule corpus and deterministic calculator tools.
- **No replacing or slowing down the static v1 guide:** the AI helper is strictly progressive enhancement; `/` and all 3 subpages remain instant static HTML even if the AI endpoint is offline or roaming is slow.
- **No user accounts, logins, saved chat transcripts, or PII storage:** keeps the product outside Argentina's Ley 25.326 database registration.
- **No executing payments, connecting user wallets/banks, or sponsored/affiliate ranking:** preserves full neutrality.
- **No unverified or legally restricted FX scrapers:** Phase 2 must clear a compliant live-FX data source gate before shipping (respecting `docs/market-research.md` section 13 commercial-reuse rules).

---

## 3. Distribution & measurable success criteria

### Distribution
- **In-product:** lightweight optional *"Preguntale a la guía"* entry point on `pagoconpix.com.ar` (plain Argentine Spanish *vos*, casual travel-buddy voice, retirees-to-teens readability, `>= 16px` text, `>= 44×44px` controls).
- **Public trust & engineering proof:** a public benchmark summary (in-repo and/or a clean `/evals` reference page) publishing the 50+ scenario eval pass rates, refusal tests, latency, and cost-per-query methodology.

### Measurable success criteria (hard launch gates)
- **Zero hallucinated rules/taxes:** `100%` pass rate on factual grounding assertions across `>= 50` curated tourist scenarios (covering all 12 wallets, ARS/USD/bank funding, 30% perception, *stop debit*, discounts, limits, and irreversible-PIX/MED limits).
- **Exact math accuracy:** `100%` exact match against deterministic reference formulas on all numeric scenarios.
- **Stale/missing-data refusal:** `100%` correct refusal + graceful fallback to static guidance on injected stale-FX and unknown-wallet test cases.
- **Latency:** `p50 <= 1.2s` and `p95 <= 2.5s` end-to-end response time on standard queries.
- **Unit economics:** documented average cost-per-query `<= USD 0.005` with abuse/rate limiting in place.
- **Zero v1 regression:** static v1 routes keep Lighthouse Mobile Performance & Accessibility `>= 95`.

---

## 4. Maintenance, freshness & eval freeze discipline

Phase 2 plugs directly into v1's single source of truth rather than creating a second copy of wallet rules:

- **Single corpus (`src/data/wallets.json`):** the assistant reads exclusively from the locked 12-wallet, 7-field PRD contract (`name`, `funding_currency`, `limit_reference`, `gotchas`, `support_url`, `official_source_url`, `last_verified`) plus a versioned macro/tax rules file.
- **Drift watcher integration (Issue #13):** the scheduled drift watcher monitors `docs/market-research.md` (section 13) official URLs and the internal CCL–official FX gap threshold. When drift triggers a human-verified update to `wallets.json` or tax rules, the full eval suite re-runs in CI before merge.
- **Hard eval-freeze rule:** **evals are built and locked only after the rule corpus (`wallets.json` + tax/FX rule definitions) is frozen for the release.** Never write evals against shifting draft rules, and never deploy a corpus change without green evals.
- **Live FX freshness & staleness cutoff:** every live FX tool response carries an explicit `fetched_at` timestamp and strict max-age TTL. If a rate is stale, missing, or unavailable, the tool flags `stale: true` and the assistant refuses exact peso/real math, directing the user to the static decision guide instead.

---

## 5. Governance, legal & key risks

- **Hard approval gate:** **Juan's explicit sign-off on this amendment is required before any bot creates issues, opens PRs, or writes Phase 2 code.**
- **Legal & disclaimer posture:** every AI response inherits `pagoconpix.com.ar`'s independent educational-guide disclaimer, shows the exact `last_verified` / FX timestamp behind its answer, and avoids consumer-law misleading-price risk via deterministic math + strict staleness refusal.

| Risk | Impact | Phase 2 mitigation |
|---|---|---|
| **Hallucinated tax rule or wallet limit** | Traveler loses money or gets blocked at checkout | Strict tool-calling over frozen 12-wallet corpus + 50+ scenario zero-hallucination CI gate. |
| **Stale or restricted live FX feed** | Wrong conversion or commercial-reuse violation | Pre-build FX licensing check (section 13) + mandatory TTL check & automatic refusal on stale data. |
| **Unbounded LLM API cost / abuse** | Surprise bill during summer peak | Lightweight model + prompt caching + strict per-IP rate limiting + published cost-per-query ceiling. |
| **Slow roaming UX** | Helper stalls in a Brazilian supermarket line | Static v1 guide remains instant default; AI helper loads lazily with clear timeout fallback. |

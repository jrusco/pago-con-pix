# Drift watcher

Checks the sources in `docs/market-research.md` sections 13.3 and 13.4 once a week. Checks the CCL–official dollar gap. Opens or updates one `drift-watcher` issue when something changes.

## Run locally

Run from the repository root with Node 22 or later.

- Tests: `node --test tests/drift-watcher.test.mjs`
- Simulated drift, offline: `DRIFT_FIXTURES=tests/fixtures/drift node scripts/drift-watcher/run.mjs`
- Simulated health issue, offline: `DRIFT_FIXTURES=tests/fixtures/drift-health node scripts/drift-watcher/run.mjs`
- Live dry run: `DRY_RUN=1 node scripts/drift-watcher/run.mjs`

A dry run creates no issue, comment, or baseline. A fixture run is always a dry run.

## Where the baseline lives

The baseline lives in the GitHub Actions cache.

- The workflow has `contents: read`, so it cannot commit a baseline file.
- Reading a previous run's artifact needs an extra `actions: read` permission.
- GitHub evicts caches that nothing reads for 7 days. A Thursday job reads the cache between weekly checks.
- A run without a baseline seeds one, emits a `::warning::` and opens no issue. Changes made during the gap go unnoticed.

## Keepalive

GitHub disables scheduled workflows in public repositories after 60 days without repository activity.

- Every Thursday, the `keep-baseline` job calls the "enable workflow" API on `drift-watcher.yml`.
- This resets the 60-day timer while the workflow is still active. A manual run does the same.
- A disabled workflow cannot run, so it cannot enable itself. The weekly call prevents that state.
- If GitHub disables the workflow anyway, enable it in the Actions tab.
- The job fails if the API does not answer 204.
- It uses `GITHUB_TOKEN` with `actions: write`. It needs no new secret and makes no commit.

## Watcher health

A source that fails 4 weekly runs in a row goes into one `watcher-health` issue.

- The issue lists each source's ID, URL, failure reason and number of failed runs.
- The watcher comments again only when a source joins, leaves or changes its reason.
- When all sources recover, it comments once. Close the issue by hand.
- Only scheduled runs count failures. Manual and dry runs do not add to the counters.
- Any successful read resets the counter.
- Manual runs never write health reports. Dry runs print them.

## Alert rules

- A source changes when the hash of its cleaned text or link targets changes.
- HTML pages ignore line order and repeated lines.
- Link targets drop `/cdn-cgi/`, social, app store and WhatsApp links. They also drop signature and expiry parameters.
- Copyright lines and execution-time keys in JSON are ignored.
- A source can list `ignore` patterns for live values, such as a currency converter.
- A normalization change needs a new state `version`. The next run then reseeds the baseline.
- PDFs compare their extracted text. A PDF without readable text compares file bytes, minus metadata.
- `br-marca` is the exception: without readable text, it counts as failed.
- A "200 without expected content" warning in the run log shows the content type, size and first characters. Sources that restrict reproduction show no text.
- Spreadsheets (`xlsx`) compare cell text. A sheet without data rows counts as failed.
- `ciudad-pix` compares the `window.contenido` object inside the page.
- Issue text stays under 60,000 characters.
- The gap alerts at 2.5% or less, once until it rises above 3%.
- The gap also alerts when it moves 3 points or more between runs.
- A failed source keeps its old baseline. After 3 failed runs, the next drift issue lists it.

Change the limits in `lib.mjs`. Change the source list in `sources.mjs`.

## Manual checks

These sources are marked `knownUnreadable` in `sources.mjs`. They are still fetched and logged, but never count toward watcher health or drift issues. Check them by hand:

- `macro-pix` (https://www.macro.com.ar/operacionessimples/modo): the site serves a JavaScript challenge page instead of content.

## Not watched

Check these by hand:

- Mercado Pago, Binance, and Belo's Pix terms.
- BYMA, Visa, Mastercard, and Ámbito.
- The BCRA ATM fee comparator (non-profit use only).
- The INPI trademark search.
- Takenos, Vesseo, Wallbit, Wayni, Decrypto, Plus, and Saldo.

MODO and Banco Nación restrict reproduction, so issues show no excerpt from their pages.

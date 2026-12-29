import { appendFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';
import { setTimeout as sleep } from 'node:timers/promises';
import { pathToFileURL } from 'node:url';
import { emptyState, evaluate, renderHealth, renderIssue } from './lib.mjs';
import { githubClient, publish, publishHealth } from './publish.mjs';
import { buildSources } from './sources.mjs';

const RATES_URL = 'https://dolarapi.com/v1/dolares';
// Some sites answer 403 to a non-browser User-Agent.
const HEADERS = {
  'user-agent': 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
  accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,application/json;q=0.8,application/pdf;q=0.8,*/*;q=0.7',
  'accept-language': 'es-AR,es;q=0.9,en;q=0.8',
};
const readJson = (path) => JSON.parse(readFileSync(path, 'utf8'));

// Sequential, with a pause between requests to the same site.
export async function fetchAll(sources, fetchImpl) {
  const lastHit = new Map();
  const results = [];
  for (const { id, url } of sources) {
    const host = new URL(url).hostname;
    const gap = /(^|\.)argentina\.gob\.ar$/.test(host) ? 10_000 : 2_000;
    await sleep(Math.max(0, (lastHit.get(host) ?? -gap) + gap - performance.now()));
    try {
      const response = await fetchImpl(url, {
        headers: HEADERS,
        signal: AbortSignal.timeout(30_000),
      });
      const body = Buffer.from(await response.arrayBuffer());
      results.push({ id, status: response.status, contentType: response.headers.get('content-type'), body });
    } catch (error) {
      results.push({ id, error: error.cause?.code ?? error.name });
    }
    lastHit.set(host, performance.now());
  }
  return results;
}

export async function fetchRates(fetchImpl) {
  try {
    const response = await fetchImpl(RATES_URL, { headers: HEADERS, signal: AbortSignal.timeout(30_000) });
    return response.ok ? await response.json() : null;
  } catch {
    return null;
  }
}

function readFixtures(dir) {
  const sources = readJson(`${dir}/sources.json`);
  // Optional: { id: { error, failures } } simulates sources that keep failing.
  const failing = existsSync(`${dir}/failing.json`) ? readJson(`${dir}/failing.json`) : {};
  const load = (name) => ({
    results: sources.map(({ id }) => {
      const path = `${dir}/${name}/${id}.html`;
      if (existsSync(path)) return { id, status: 200, body: readFileSync(path) };
      return { id, error: failing[id]?.error ?? 'no fixture' };
    }),
    rates: readJson(`${dir}/${name}/dolares.json`),
  });
  const state = evaluate({ state: emptyState(), sources, ...load('before') }).state;
  for (const [id, { failures }] of Object.entries(failing)) state.sources[id] = { ...state.sources[id], failures };
  return { sources, state, ...load('after') };
}

// One line per failed source. `detail` stays in the run log and never goes into an issue.
export const warningLine = ({ id, error, failures, detail, knownUnreadable }) =>
  `WARNING ${id}: ${error} (${failures} in a row)${knownUnreadable ? ' [known unreadable]' : ''}${detail ? ` | ${detail}` : ''}`;

export function loadState(path, log) {
  let reason = 'unknown format';
  try {
    const state = readJson(path);
    if (state.version === emptyState().version && state.sources) return state;
  } catch (error) {
    reason = error.code ?? error.name;
  }
  log(`::warning::No usable baseline (${reason}). Seeding a new one. Earlier changes go unnoticed.`);
  return emptyState();
}

const isDryRun = (env) => Boolean(env.DRIFT_FIXTURES) || env.DRY_RUN === '1';
// Only scheduled runs are weekly runs. Manual and dry runs do not count failures.
export const countsRun = (env) => env.GITHUB_EVENT_NAME === 'schedule' && !isDryRun(env);

export async function run({ env = process.env, log = console.log, fetchImpl = fetch } = {}) {
  const fixtures = env.DRIFT_FIXTURES;
  const dryRun = isDryRun(env);
  const count = countsRun(env);
  const statePath = env.DRIFT_STATE ?? '.drift-state/state.json';
  if (!dryRun && !(env.GITHUB_TOKEN && env.GITHUB_REPOSITORY)) {
    throw new Error('GITHUB_TOKEN and GITHUB_REPOSITORY are required. Use DRY_RUN=1 to preview.');
  }

  let input;
  if (fixtures) input = readFixtures(fixtures);
  else {
    const sources = buildSources(readJson(new URL('../../src/data/wallets.json', import.meta.url)));
    input = {
      sources,
      state: loadState(statePath, log),
      results: await fetchAll(sources, fetchImpl),
      rates: await fetchRates(fetchImpl),
    };
  }
  const report = evaluate({ ...input, count });

  const summary = [
    `Sources: ${input.sources.length}. Changed: ${report.changed.length}. Failed: ${report.failed.length}. New baseline: ${report.seeded}.`,
    `CCL–official gap: ${report.gapValue === null ? 'not available' : `${report.gapValue}%`}`,
    ...report.failed.map(warningLine),
  ].join('\n');
  log(summary);
  if (env.GITHUB_STEP_SUMMARY) appendFileSync(env.GITHUB_STEP_SUMMARY, `\`\`\`\n${summary}\n\`\`\`\n`);

  const client =
    !fixtures && env.GITHUB_TOKEN && env.GITHUB_REPOSITORY
      ? githubClient({ token: env.GITHUB_TOKEN, repo: env.GITHUB_REPOSITORY, fetchImpl })
      : null;
  if (report.drift) {
    await publish(client, renderIssue(report), { dryRun, log });
  } else {
    log('No drift.');
  }
  // Manual runs never write health reports. Dry runs print them.
  if (count || dryRun) await publishHealth(client, renderHealth(report.failed), { dryRun, log });

  // Saved only after publishing works, so a GitHub API failure is retried next run.
  if (!dryRun) {
    mkdirSync(dirname(statePath), { recursive: true });
    writeFileSync(statePath, JSON.stringify(report.state));
  }
  return report;
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) await run();

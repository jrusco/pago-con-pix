// Pure functions: no network, no file system.
import { createHash } from 'node:crypto';
import { decode, embeddedJson, pdfText, xlsxRows } from './formats.mjs';

export const GAP_ALERT_AT = 2.5; // "near or below 2%"
export const GAP_REARM_ABOVE = 3; // avoids repeat alerts when the gap hovers at the limit
export const GAP_JUMP_PP = 3; // percentage points between two runs
export const PERSISTENT_AFTER = 3; // consecutive failed runs
export const HEALTH_AFTER = 4; // consecutive failed weekly runs before a watcher-health issue
const MIN_TEXT = 100;
const MAX_STORED_TEXT = 100_000;
const MAX_BODY = 60_000; // GitHub rejects more than 65,536 characters
const NO_CONTENT = '200 without expected content';

const sha = (value) => createHash('sha256').update(value).digest('hex');

// Bump `version` when normalization changes, so old baselines are reseeded instead of compared.
export const emptyState = () => ({ version: 2, sources: {}, gap: null });

// Cache-busting parameters and keyed machine tokens. Both also apply to link targets.
const LINK_NOISE = [
  /[?&](v|ver|version|cb|_)=[^&#\s"'<>)]*/gi,
  /\b(csrf|nonce|session|sessionid|jsessionid|phpsessid|requestid|token)[\w-]*\s*[:=]\s*["']?(?=[\w+/=.-]*\d)[\w+/=.-]{8,}["']?/gi,
];

// Machine noise only. Visible dates such as "10/12/2026" are a change signal and stay.
const NOISE = [
  /\d{4}-\d{2}-\d{2}[T ]\d{2}:\d{2}(:\d{2}(\.\d+)?)?(Z|[+-]\d{2}:?\d{2})?/g,
  /\b\d{1,2}:\d{2}:\d{2}\b/g,
  /\b(actualizado|updated|atualizado)\s+(hace|over|há)\s+((más|mais) de\s+)?(un|una|um|uma|a|an|\d+)\s+(segundo|minuto|hora|día|dia|semana|mes|mês|año|ano|second|minute|hour|day|week|month|year)(es|s)?\b(\s+ago\b)?/gi,
  /\b(actualizado|updated|atualizado)\s+(ayer|hoy|today|yesterday|ontem|hoje)\b/gi,
  /\b(updated\s+)?(over\s+)?(a|an|\d+)\s+(second|minute|hour|day|week|month|year)s?\s+ago\b/gi,
  /\bhace\s+(más de\s+)?(un|una|\d+)\s+(segundo|minuto|hora|día|semana|mes|año)(s|es)?\b/gi,
  ...LINK_NOISE,
  /\b[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\b/gi,
  // No "-" or "_": readable slugs and file names must survive.
  /\b(?=[A-Za-z0-9]*\d)(?=[A-Za-z0-9]*[A-Za-z])[A-Za-z0-9]{24,}\b/g,
];

const strip = (text, patterns) => patterns.reduce((value, pattern) => value.replace(pattern, ''), text);

// Site chrome. The length limit keeps long paragraphs that merely mention rights.
const COPYRIGHT = /^(?=.{0,200}$).*(todos los derechos reservados|©\s*20\d\d.*derechos reservados)/i;

const cleanLines = (text) =>
  strip(text.normalize('NFC'), NOISE)
    .split('\n')
    .map((line) => line.replace(/\s+/g, ' ').trim())
    .filter((line) => line && !COPYRIGHT.test(line))
    .join('\n');

// Cloudflare rewrites /cdn-cgi/ links on every request.
const SKIPPED_LINK = /^(#|javascript:|mailto:|tel:|data:)|\/cdn-cgi\//i;
// Social networks, app stores and WhatsApp: footer links that come and go.
const CHROME_LINK =
  /^(https?:)?\/\/([^/?#]*\.)?(facebook\.com|instagram\.com|linkedin\.com|youtube\.com|x\.com|twitter\.com|tiktok\.com|apps\.apple\.com|play\.google\.com|api\.whatsapp\.com|wa\.me)(?=[:/?#]|$)/i;
// Signatures, expiry times and cache busters. Other query parameters stay.
const VOLATILE_PARAM = /^(expires|signature|sig|token|req|x-amz-.*|se|st|sv|sp|sr|skoid|sktid|skt|ske|sks|skv|v|ver|version|cb|_)$/i;

const stableQuery = (href) =>
  href.replace(/\?([^#]*)/, (_, query) => {
    const kept = query.split('&').filter((pair) => !VOLATILE_PARAM.test(pair.split('=')[0]));
    return kept.length ? `?${kept.join('&')}` : '';
  });

// Returns '' for a link that is not a change signal.
const linkLine = (href) =>
  SKIPPED_LINK.test(href) || CHROME_LINK.test(href) ? '' : `link: ${strip(stableQuery(href), LINK_NOISE)}`;

// Visible text and link targets, kept apart so links never satisfy `expect`.
function readPage(html) {
  const content = html
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/<(script|style|noscript|svg|template|nav|header|footer|aside|iframe)\b[^>]*>[\s\S]*?<\/\1\s*>/gi, ' ');
  const links = [...content.matchAll(/<a\b[^>]*?\shref\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>"']+))/gi)]
    .map((match) => decode(match[1] ?? match[2] ?? match[3]).trim())
    .filter(Boolean)
    .map(linkLine)
    .filter(Boolean);
  const text = content
    .replace(/\s+/g, ' ')
    .replace(/<\/?(p|div|li|ul|ol|tr|table|h[1-6]|br|section|article|main|dt|dd)\b[^>]*>/gi, '\n')
    .replace(/<[^>]*>/g, ' ');
  return { text: cleanLines(decode(text)), links: [...new Set(links)].sort() };
}

export function normalize(html) {
  const { text, links } = readPage(html);
  return [text, ...links].filter(Boolean).join('\n');
}

// Whole key names only.
const VOLATILE_KEY = /^(time|timestamp|servertime|responsetime|(query)?elapsed(time)?|(query)?(execution|elapsed)[_-]?(time([_-]?(ms|millis))?|ms|millis)|cache|cachekey|fromcache|(correlation|request|session)[_-]?id|rank|nonce|(csrf[_-]?)?token|session)$/i;

// A string that is only a URL is a link target. Some APIs (BCB, Galicia) put HTML inside JSON strings.
const flattenString = (value) =>
  /^(https?:\/\/|\/)\S+$/.test(value) ? linkLine(value) : normalize(value).replace(/\n/g, ' ');

const flatten = (value, path = '') => {
  if (value === null || typeof value !== 'object') {
    return [`${path}: ${typeof value === 'string' ? flattenString(value) : value}`];
  }
  return Object.keys(value)
    .filter((key) => !VOLATILE_KEY.test(key))
    .sort()
    .flatMap((key) => flatten(value[key], path ? `${path}.${key}` : key));
};

function pdfHash(buffer) {
  const raw = buffer.toString('latin1');
  if (!raw.startsWith('%PDF') || raw.length < 1000) return null;
  const content = pdfText(buffer);
  if (content) return sha(content);
  const stable = raw
    .replace(/\/(CreationDate|ModDate)\s*\([^)]*\)/g, '')
    .replace(/\/ID\s*\[[^\]]*\]/g, '')
    .replace(/<xmp:(\w+Date)>[^<]*<\/xmp:\1>/g, '')
    .replace(/xmpMM:\w+ID>[^<]*</g, '<');
  return sha(Buffer.from(stable, 'latin1'));
}

// `text` is hashed. `visible` is what `expect` checks.
function comparable(source, buffer) {
  if (source.type === 'xlsx') {
    const rows = xlsxRows(buffer);
    // A header plus at least one data row. One-cell rows are titles or notes.
    if (rows.filter((row) => row.cells > 1).length < 2) throw new Error('no data rows');
    const text = cleanLines(rows.map((row) => row.text).join('\n'));
    return { text, visible: text };
  }
  const raw = buffer.toString('utf8');
  if (source.type === 'json') {
    const text = flatten(JSON.parse(raw)).join('\n');
    return { text, visible: text };
  }
  if (source.embedded) {
    const text = flatten(embeddedJson(raw, source.embedded)).join('\n');
    if (text.length < MIN_TEXT) throw new Error('too short');
    return { text, visible: text };
  }
  const { text, links } = readPage(raw);
  if (text.length < MIN_TEXT) throw new Error('too short');
  return { text: [text, ...links].join('\n'), visible: text };
}

// Returns the comparable form of a 200 response, or throws if it lacks the expected content.
export function extract(source, body) {
  const fail = () => {
    throw new Error(NO_CONTENT);
  };
  const buffer = Buffer.from(body);
  if (source.type === 'pdf') {
    if (source.requireText && !pdfText(buffer)) fail();
    const hash = pdfHash(buffer);
    return hash ? { hash, text: '' } : fail();
  }
  let content;
  try {
    content = comparable(source, buffer);
  } catch {
    fail();
  }
  if (!source.expect.every((pattern) => new RegExp(pattern, 'i').test(content.visible))) fail();
  const ignored = (source.ignore ?? []).map((pattern) => new RegExp(pattern, 'i'));
  const lines = content.text.split('\n').filter((line) => !ignored.some((pattern) => pattern.test(line)));
  // Some pages serve the same lines in a different order, so HTML hashes the set of lines.
  const unordered = source.type === 'html' && !source.embedded;
  const hashed = unordered ? [...new Set(lines)].sort() : lines;
  return { hash: sha(hashed.join('\n')), text: lines.join('\n') };
}

const maskEmails = (text) => text.replace(/\S+@\S+\.\S+/g, '[email]');

// One log line that shows what came back, for example a block page.
function describeResponse(source, { contentType, body }) {
  const buffer = Buffer.from(body);
  const info = `content-type: ${String(contentType ?? 'none').replace(/\s+/g, ' ').slice(0, 80)}, ${buffer.length} bytes`;
  // noExcerpt: the site restricts reproduction.
  if (source.noExcerpt) return info;
  const text = buffer
    .toString('utf8', 0, 20_000)
    .replace(/<(script|style)\b[\s\S]*?(<\/\1\s*>|$)/gi, ' ')
    .replace(/<[^>]*>/g, ' ')
    .replace(/[\s\p{C}]+/gu, ' ')
    // Keeps the runner from reading page text as a log command.
    .replace(/##\[/g, '# [')
    .replace(/`/g, "'")
    .trim();
  return `${info}, starts: "${maskEmails(text).slice(0, 120)}"`;
}

const excerpt = (from, to) => {
  const seen = new Set(from.split('\n'));
  return (
    [...new Set(to.split('\n'))]
      // Of the link targets, only documents help a human reader.
      .filter((line) => line && !seen.has(line) && (!line.startsWith('link: ') || /\.pdf\b/i.test(line)))
      .slice(0, 3)
      .map((line) => maskEmails(line.replace(/`/g, "'")).slice(0, 160))
  );
};

export function computeGap(rows) {
  const sell = (casa) => (Array.isArray(rows) ? rows.find((row) => row?.casa === casa)?.venta : null);
  const official = sell('oficial');
  const ccl = sell('contadoconliqui');
  if (!(official > 0 && ccl > 0)) return null;
  return Math.round((ccl / official - 1) * 10000) / 100;
}

function evaluateGap(previous, value) {
  if (value === null) return { gap: previous, reasons: [] };
  // No baseline: seed without alerting. alerted=false lets the next run report a low gap.
  if (!previous) return { gap: { value, alerted: false }, reasons: [] };
  const reasons = [];
  let alerted = previous.alerted && value <= GAP_REARM_ABOVE;
  if (value <= GAP_ALERT_AT && !alerted) {
    reasons.push(`gap is near or below 2% (${value.toFixed(2)}%)`);
    alerted = true;
  }
  if (Math.abs(value - previous.value) >= GAP_JUMP_PP) {
    reasons.push(`gap jumped from ${previous.value.toFixed(2)}% to ${value.toFixed(2)}%`);
  }
  return { gap: { value, alerted }, reasons };
}

// results: [{ id, status, body }] or [{ id, error }]. rates: DolarAPI rows, or null on failure.
// count: false leaves failure counters as they are. A success always resets them.
export function evaluate({ state, sources, results, rates, count = true }) {
  const next = emptyState();
  const changed = [];
  const failed = [];
  let seeded = 0;
  for (const source of sources) {
    const stored = state.sources[source.id];
    const old = stored?.url === source.url ? stored : undefined;
    const result = results.find((r) => r.id === source.id);
    try {
      if (!result || result.error) throw new Error(result?.error ?? 'not fetched');
      if (result.status !== 200) throw new Error(`HTTP ${result.status}`);
      const { hash, text } = extract(source, result.body);
      // noExcerpt: the site restricts reproduction, so keep only the hash.
      const kept = source.noExcerpt ? '' : text.slice(0, MAX_STORED_TEXT);
      if (!old?.hash) seeded++;
      else if (old.hash !== hash) {
        changed.push({
          id: source.id,
          url: source.url,
          hash,
          added: excerpt(old.text, kept),
          removed: excerpt(kept, old.text),
        });
      }
      next.sources[source.id] = { url: source.url, hash, text: kept, failures: 0 };
    } catch (error) {
      const failures = (old?.failures ?? 0) + (count ? 1 : 0);
      next.sources[source.id] = { ...old, url: source.url, failures };
      failed.push({
        id: source.id,
        url: source.url,
        error: error.message,
        failures,
        ...(source.knownUnreadable && { knownUnreadable: true }),
        ...(error.message === NO_CONTENT && { detail: describeResponse(source, result) }),
      });
    }
  }
  const value = rates ? computeGap(rates) : null;
  const { gap, reasons } = evaluateGap(state.gap, value);
  next.gap = gap;
  return {
    state: next,
    changed,
    failed,
    seeded,
    gapValue: value,
    gapReasons: reasons,
    drift: changed.length > 0 || reasons.length > 0,
  };
}

// Returns null when no source is unhealthy. The fingerprint covers IDs and reasons, not run counts.
export function renderHealth(failed) {
  const stuck = failed.filter((f) => !f.knownUnreadable && f.failures >= HEALTH_AFTER).sort((a, b) => a.id.localeCompare(b.id));
  if (!stuck.length) return null;
  const fingerprint = sha(JSON.stringify(stuck.map((f) => [f.id, f.error]))).slice(0, 16);
  const lines = [`These sources failed ${HEALTH_AFTER} or more weekly runs in a row. Please check them by hand.`, ''];
  for (const item of stuck) {
    lines.push(`- ${item.id}: ${item.url}`, `  - Reason: ${item.error}`, `  - Failed runs in a row: ${item.failures}`);
  }
  const title = `Watcher health: ${stuck.length} source${stuck.length > 1 ? 's need' : ' needs'} a manual check`;
  return { title, body: `${lines.join('\n')}\n\n<!-- health:${fingerprint} -->`, fingerprint };
}

// Cuts at a line end and closes an open code fence.
function truncate(body, limit) {
  if (body.length <= limit) return body;
  let cut = body.slice(0, limit - 200);
  cut = cut.slice(0, cut.lastIndexOf('\n'));
  if ((cut.match(/^ *```/gm)?.length ?? 0) % 2) cut += '\n  ```';
  return `${cut}\n\n_Truncated. See the workflow run log and check the remaining sources by hand._`;
}

export function renderIssue({ changed, failed, gapValue, gapReasons }) {
  const parts = [];
  if (changed.length) parts.push(`${changed.length} source${changed.length > 1 ? 's' : ''} changed`);
  if (gapReasons.length) parts.push('FX gap alert');

  const fingerprint = sha(
    JSON.stringify([changed.map((c) => [c.id, c.hash]), gapReasons]),
  ).slice(0, 16);

  const lines = ['Verify the items below by hand. Then update `src/data/wallets.json` if needed.', ''];
  lines.push(`CCL–official gap: **${gapValue === null ? 'not available' : `${gapValue.toFixed(2)}%`}** (internal alert, do not publish)`);
  for (const reason of gapReasons) lines.push(`- ${reason}`);
  if (changed.length) {
    lines.push('', '### Changed sources');
    for (const item of changed) {
      lines.push(`- [${item.id}](${item.url})`);
      const diff = [...item.removed.map((l) => `- ${l}`), ...item.added.map((l) => `+ ${l}`)];
      if (diff.length) lines.push('  ```diff', ...diff.map((l) => `  ${l}`), '  ```');
    }
  }
  const stuck = failed.filter((f) => !f.knownUnreadable && f.failures >= PERSISTENT_AFTER);
  if (stuck.length) {
    lines.push('', '### Not readable (check by hand)');
    for (const item of stuck) {
      lines.push(`- [${item.id}](${item.url}): ${item.error}, ${item.failures} runs in a row`);
    }
  }
  const marker = `\n\n<!-- drift:${fingerprint} -->`;
  const body = truncate(lines.join('\n'), MAX_BODY - marker.length) + marker;
  return { title: `Drift watcher: ${parts.join(', ')}`, body, fingerprint };
}

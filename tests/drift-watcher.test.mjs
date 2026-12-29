import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { deflateRawSync, deflateSync } from 'node:zlib';
import {
  computeGap,
  emptyState,
  evaluate,
  extract,
  normalize,
  renderIssue,
} from '../scripts/drift-watcher/lib.mjs';
import { publish } from '../scripts/drift-watcher/publish.mjs';
import { loadState, run } from '../scripts/drift-watcher/run.mjs';
import { buildSources } from '../scripts/drift-watcher/sources.mjs';

const fixtures = fileURLToPath(new URL('./fixtures/drift', import.meta.url));
const page = (name) => readFileSync(`${fixtures}/${name}`);

const source = { id: 'demo', url: 'https://example.com/pix', type: 'html', expect: [/pix/i] };
const ok = (body) => ({ id: 'demo', status: 200, body });
const rates = (oficial, ccl) => [
  { casa: 'oficial', venta: oficial },
  { casa: 'contadoconliqui', venta: ccl },
];
const step = (state, body, gap = 6, sources = [source]) =>
  evaluate({
    state,
    sources,
    results: body === null ? [{ id: 'demo', error: 'HTTP 403' }] : [ok(body)],
    rates: rates(1000, 1000 * (1 + gap / 100)),
  });
const before = page('before/demo.html');
const seeded = (gap = 6) => step(emptyState(), before, gap).state;

test('normalization ignores cosmetic changes', () => {
  assert.equal(normalize(page('cosmetic.html').toString()), normalize(before.toString()));
});

test('normalization keeps visible dates and limits', () => {
  const text = normalize(before.toString());
  assert.match(text, /10\/12\/2026/);
  assert.match(text, /R\$ 5\.000/);
});

test('a run without a baseline seeds it and reports nothing', () => {
  const out = step(emptyState(), before, 1);
  assert.equal(out.drift, false);
  assert.ok(out.state.sources.demo.hash);
});

test('a cosmetic change is not drift', () => {
  assert.equal(step(seeded(), page('cosmetic.html')).drift, false);
});

test('a real content change is drift, with an excerpt', () => {
  const out = step(seeded(), page('after/demo.html'));
  assert.equal(out.drift, true);
  assert.equal(out.changed[0].id, 'demo');
  assert.match(out.changed[0].added.join('\n'), /R\$ 3\.000/);
  assert.match(out.changed[0].removed.join('\n'), /R\$ 5\.000/);
});

test('computes the gap from DolarAPI rows', () => {
  assert.equal(computeGap(rates(1000, 1015)), 1.5);
  assert.equal(computeGap([{ casa: 'oficial', venta: 1000 }]), null);
});

test('a normal gap raises no alert', () => {
  assert.deepEqual(step(seeded(6), before, 6.5).gapReasons, []);
});

test('a gap near or below 2% alerts once, not on every run', () => {
  const first = step(seeded(4), before, 2);
  assert.equal(first.drift, true);
  assert.match(first.gapReasons.join(), /2%/);
  assert.equal(step(first.state, before, 2).drift, false);
});

test('a sharp jump alerts', () => {
  const out = step(seeded(6), before, 11);
  assert.match(out.gapReasons.join(), /jumped/);
});

test('a failed source keeps its baseline and is not drift', () => {
  let state = seeded();
  const hash = state.sources.demo.hash;
  for (let i = 1; i <= 3; i++) {
    const out = step(state, null);
    assert.equal(out.drift, false);
    assert.equal(out.state.sources.demo.hash, hash);
    assert.equal(out.state.sources.demo.failures, i);
    state = out.state;
  }
});

test('200 without the expected content is a failure', () => {
  const out = step(seeded(), Buffer.from('<main>Just a moment, checking your browser.</main>'));
  assert.equal(out.drift, false);
  assert.match(out.failed[0].error, /expected content/);
});

test('renders the issue text', () => {
  const out = step(seeded(), page('after/demo.html'), 1.5);
  const { title, body } = renderIssue(out);
  assert.equal(title, 'Drift watcher: 1 source changed, FX gap alert');
  assert.match(body, /\[demo\]\(https:\/\/example\.com\/pix\)/);
  assert.match(body, /CCL–official gap: \*\*1\.50%\*\*/);
  assert.match(body, /src\/data\/wallets\.json/);
});

const fakeClient = (issues, comments = []) => {
  const calls = [];
  return {
    calls,
    listOpenIssues: async () => issues,
    listComments: async () => comments,
    ensureLabel: async () => calls.push(['label']),
    createIssue: async (issue) => calls.push(['create', issue.title]),
    createComment: async (number) => calls.push(['comment', number]),
  };
};
const issue = { title: 't', body: 'b <!-- drift:abc -->', fingerprint: 'abc' };

test('creates an issue when none is open', async () => {
  const client = fakeClient([]);
  await publish(client, issue, { dryRun: false, log: () => {} });
  assert.deepEqual(client.calls, [['label'], ['create', 't']]);
});

test('comments on the open drift issue', async () => {
  const client = fakeClient([{ number: 7, body: 'old' }]);
  await publish(client, issue, { dryRun: false, log: () => {} });
  assert.deepEqual(client.calls, [['comment', 7]]);
});

test('does not repeat the same drift', async () => {
  const client = fakeClient([{ number: 7, body: 'old' }], [{ body: issue.body }]);
  await publish(client, issue, { dryRun: false, log: () => {} });
  assert.deepEqual(client.calls, []);
});

test('dry run writes nothing and prints the issue', async () => {
  const client = fakeClient([]);
  const out = [];
  await publish(client, issue, { dryRun: true, log: (line) => out.push(line) });
  assert.deepEqual(client.calls, []);
  assert.match(out.join('\n'), /WOULD create/);
});

test('fixture simulation prints the drift and never touches the network', async () => {
  const out = [];
  await run({
    env: { DRIFT_FIXTURES: fixtures },
    log: (line) => out.push(line),
    fetchImpl: () => assert.fail('network used'),
  });
  assert.match(out.join('\n'), /WOULD create/);
});

test('source list skips manual-only and forbidden sites', () => {
  const wallets = JSON.parse(readFileSync(new URL('../src/data/wallets.json', import.meta.url)));
  const urls = buildSources(wallets).map((s) => s.url);
  assert.ok(!urls.some((u) => /mercadopago|binance|help\.belo|byma|visa\.com|mastercard|ambito/.test(u)));
  assert.equal(new Set(urls).size, urls.length);
  assert.ok(urls.some((u) => u.includes('que-hago-si-mi-pago')));
});

const read = (extra, body) => extract({ type: 'html', expect: [], ...extra }, body);
const byId = (id) => buildSources({ wallets: [] }).find((s) => s.id === id);

test('PDF, spreadsheet and embedded sources are registered as such', () => {
  assert.equal(byId('cuentadni-terminos').type, 'pdf');
  assert.equal(byId('ar-psav-registro').type, 'xlsx');
  assert.equal(byId('ciudad-pix').embedded, 'window.contenido');
});

// Minimal zip. The reader ignores CRC and dates.
const zip = (files) => {
  const locals = [];
  const directory = [];
  let offset = 0;
  for (const [name, content] of Object.entries(files)) {
    const data = deflateRawSync(Buffer.from(content));
    const local = Buffer.alloc(30);
    local.writeUInt32LE(0x04034b50, 0);
    local.writeUInt16LE(name.length, 26);
    const entry = Buffer.alloc(46);
    entry.writeUInt32LE(0x02014b50, 0);
    entry.writeUInt16LE(8, 10);
    entry.writeUInt32LE(data.length, 20);
    entry.writeUInt16LE(name.length, 28);
    entry.writeUInt32LE(offset, 42);
    locals.push(local, Buffer.from(name), data);
    directory.push(entry, Buffer.from(name));
    offset += 30 + name.length + data.length;
  }
  const end = Buffer.alloc(22);
  end.writeUInt32LE(0x06054b50, 0);
  end.writeUInt16LE(Object.keys(files).length, 10);
  end.writeUInt32LE(offset, 16);
  return Buffer.concat([...locals, ...directory, end]);
};
const workbook = (names, meta = 'a') => {
  const strings = ['Razón social', 'CUIT', ...names];
  const row = (i) => `<row><c t="s"><v>${i}</v></c><c><v>${i}0</v></c></row>`;
  return zip({
    'docProps/core.xml': `<created>${meta}</created>`,
    'xl/sharedStrings.xml': `<sst>${strings.map((v) => `<si><t>${v}</t></si>`).join('')}</sst>`,
    'xl/worksheets/sheet1.xml': `<worksheet><sheetData>${[0, ...names.map((_, i) => i + 2)].map(row).join('')}</sheetData></worksheet>`,
  });
};

test('xlsx hashes cell text, ignores metadata and needs data rows', () => {
  const xlsx = (body) => read({ type: 'xlsx' }, body);
  assert.match(xlsx(workbook(['Empresa Uno'])).text, /Empresa Uno/);
  assert.equal(xlsx(workbook(['Empresa Uno'], 'a')).hash, xlsx(workbook(['Empresa Uno'], 'b')).hash);
  assert.notEqual(xlsx(workbook(['Empresa Uno'])).hash, xlsx(workbook(['Empresa Dos'])).hash);
  assert.throws(() => xlsx(workbook([])), /expected content/);
  assert.throws(() => xlsx(Buffer.from('<html>error</html>')), /expected content/);
});

const angular = (amount, version) => {
  const content = {
    titulo: 'Pagar con Pix {en Brasil}',
    cuerpo: `<p>El límite es de ${amount} por día. Texto de ejemplo suficientemente largo para la prueba del vigilante.</p><a href="/t.pdf?version=${version}">Términos</a>`,
    logo: `/assets/logo.png?version=${version}`,
  };
  return Buffer.from(`<html><body><app-root></app-root><script>window.contenido = ${JSON.stringify(content)};</script></body></html>`);
};

test('reads JSON embedded in an inline script, ignoring version strings', () => {
  const ciudad = (body) => read({ embedded: 'window.contenido', expect: ['pix'] }, body);
  assert.equal(ciudad(angular(100, 1)).hash, ciudad(angular(100, 2)).hash);
  assert.notEqual(ciudad(angular(100, 1)).hash, ciudad(angular(200, 1)).hash);
  assert.throws(() => ciudad(Buffer.from('<html><body>Error</body></html>')), /expected content/);
});

const linked = (href) =>
  Buffer.from(`<main><p>${'Pagar con Pix en Brasil. '.repeat(6)}</p><a href="${href}">Términos</a>
  <a href="#top">Arriba</a><a href="javascript:void(0)">x</a><a href="tel:123">y</a></main>`);

test('a new link target under the same link text is a change', () => {
  const first = read({}, linked('/docs/terminos-pix-octubre-2026-v1.pdf'));
  const second = read({}, linked('/docs/terminos-pix-noviembre-2026-v2.pdf'));
  assert.notEqual(first.hash, second.hash);
  assert.match(second.text, /link: \/docs\/terminos-pix-noviembre-2026-v2\.pdf/);
  assert.doesNotMatch(second.text, /#top|javascript|tel:/);
  // Link targets never satisfy `expect`.
  assert.throws(() => read({ expect: ['noviembre'] }, linked('/noviembre.pdf')), /expected content/);
});

const pdfFile = (content, meta = 'a') => {
  const data = deflateSync(Buffer.from(content));
  return Buffer.concat([
    Buffer.from(`%PDF-1.7\n1 0 obj\n<< /Filter /FlateDecode /Length ${data.length} >>\nstream\n`),
    data,
    Buffer.from(`\nendstream\nendobj\n% ${meta.repeat(1200)}\n`),
  ]);
};

test('PDFs compare their text, not their bytes', () => {
  const hash = (content, meta) => read({ type: 'pdf' }, pdfFile(content, meta)).hash;
  const one = 'BT /F1 9 Tf (Limite 5.000) Tj ET';
  assert.equal(hash(one, 'a'), hash('BT /F2 9 Tf [(Lim) -20 (ite 5.000)] TJ ET', 'b'));
  assert.notEqual(hash(one), hash('BT (Limite 3.000) Tj ET'));
  // No extractable text: fall back to bytes.
  assert.notEqual(hash('0 0 m', 'a'), hash('0 0 m', 'b'));
  assert.throws(() => read({ type: 'pdf' }, Buffer.from('<html></html>')), /expected content/);
});

test('expected phrases reject maintenance and menu pages', () => {
  const matches = (id, text) => new RegExp(byId(id).expect[0], 'i').test(text);
  assert.ok(!matches('macro-pix', 'El sitio está en modo mantenimiento'));
  assert.ok(matches('macro-pix', 'Pagá en Brasil con MODO'));
  assert.ok(!matches('ar-consumo', 'Normativa. Página no encontrada'));
  assert.ok(matches('ar-consumo', 'Normas que modifican a la Ley 24240'));
});

test('a huge report is truncated and keeps its marker', () => {
  const changed = Array.from({ length: 1000 }, (_, i) => ({
    id: `source-${i}`,
    url: 'https://example.com/pix',
    hash: 'h',
    added: ['x'.repeat(160)],
    removed: [],
  }));
  const { body, fingerprint } = renderIssue({ changed, failed: [], gapValue: 6, gapReasons: [] });
  assert.ok(body.length <= 60_000);
  assert.match(body, /Truncated/);
  assert.ok(body.endsWith(`<!-- drift:${fingerprint} -->`));
  assert.equal(body.match(/```/g).length % 2, 0);
});

test('wallet sources get unique IDs and excerpt rules by host', () => {
  const sources = buildSources({
    wallets: [
      { official_source_url: 'https://a.example.com/pix', support_url: 'https://b.example.com/pix' },
      { official_source_url: 'https://www.modo.com.ar/nuevo', support_url: 'https://www.bna.com.ar/nuevo' },
    ],
  });
  assert.equal(new Set(sources.map((s) => s.id)).size, sources.length);
  assert.ok(sources.filter((s) => s.url.endsWith('/nuevo')).every((s) => s.noExcerpt));
});

test('noise filters stay narrow', () => {
  assert.match(normalize('<p>Actualizado hace 2 semanas el límite es R$ 5.000</p>'), /el límite es R\$ 5\.000/);
  assert.match(
    normalize('<p>Token: es un código. tyc-pagos-pix-noviembre-2026</p>'),
    /es un código\. tyc-pagos-pix-noviembre-2026/,
  );
  assert.equal(normalize('<p>token=abc123def456</p>'), '');
  const json = (value) => read({ type: 'json' }, Buffer.from(JSON.stringify(value))).hash;
  assert.notEqual(json({ lifetime: 1 }), json({ lifetime: 2 }));
  assert.equal(json({ ElapsedTime: 1 }), json({ ElapsedTime: 2 }));
});

const BODY = 'Pagar con Pix en Brasil. '.repeat(6);
const htmlHash = (inner, extra = {}) => read(extra, Buffer.from(`<main><p>${BODY}</p>${inner}</main>`)).hash;
const anchor = (href) => `<a href="${href}">Ver</a>`;

test('signed link parameters are ignored, but a changed PDF path is not', () => {
  const signed = (path, n) =>
    anchor(`https://files.example.com/${path}?id=7&amp;expires=${n}&amp;signature=s${n}&amp;req=r${n}%3D&amp;X-Amz-Date=${n}&amp;se=${n}&amp;skoid=${n}`);
  assert.equal(htmlHash(signed('a.pdf', 1)), htmlHash(signed('a.pdf', 2)));
  assert.notEqual(htmlHash(signed('a.pdf', 1)), htmlHash(signed('b.pdf', 1)));
  assert.notEqual(htmlHash(anchor('/t.pdf?id=1&amp;sig=a')), htmlHash(anchor('/t.pdf?id=2&amp;sig=a')));
});

test('Cloudflare /cdn-cgi/ links are dropped', () => {
  const link = (id) => anchor(`https://www.example.com/cdn-cgi/content?id=${id}`);
  assert.equal(htmlHash(link('aaa')), htmlHash(link('bbb')));
  assert.equal(htmlHash(link('aaa')), htmlHash(anchor('#top')));
});

test('execution timing keys in JSON are ignored', () => {
  const hash = (value) => read({ type: 'json' }, Buffer.from(JSON.stringify(value))).hash;
  const result = (n, title = 'Pix') => ({ title, ExecutionTime: n, elapsedMs: n, meta: { executionTimeMs: n } });
  assert.equal(hash(result(1)), hash(result(2)));
  assert.notEqual(hash(result(1)), hash(result(1, 'Pix novo')));
  assert.notEqual(hash({ executionDate: 1 }), hash({ executionDate: 2 }));
});

test('reordered or repeated lines are not drift, changed text is', () => {
  const one = '<p>Límite diario R$ 500</p>';
  const two = '<p>Sin costo de uso</p>';
  assert.equal(htmlHash(one + two), htmlHash(two + one + two));
  assert.notEqual(htmlHash(one + two), htmlHash(one + '<p>Con costo de uso</p>'));
});

test('a footer variant is not drift, but terms links are kept', () => {
  const social = ['www.facebook.com/b', 'instagram.com/b', 'linkedin.com/b', 'www.youtube.com/b', 'x.com/b',
    'twitter.com/b', 'www.tiktok.com/b', 'apps.apple.com/b', 'play.google.com/b', 'api.whatsapp.com/send', 'wa.me/1'];
  const links = social.map((host) => `<a href="https://${host}"><img src="i.png"></a>`).join('');
  const footer = `<div><p>© 2026 Banco Ejemplo. Todos los derechos reservados</p>${links}</div>`;
  assert.equal(htmlHash(footer), htmlHash(''));
  assert.notEqual(htmlHash(anchor('https://netflix.com/terminos.pdf')), htmlHash(''));
});

test('the peanut converter line is ignored, other text is not', () => {
  const { ignore } = byId('peanut-pix');
  const hash = (quote, fee = 'Sin costo') => htmlHash(`${quote}<p>${fee}</p>`, { ignore });
  const joined = (n) => `<p>≈ USD 3.2${n} 1 USD = 5.5${n} BRL</p>`;
  const split = (n) => `<p>≈ USD 3.2${n}</p><p>1 USD = 5.5${n} BRL</p>`;
  assert.equal(hash(joined(1)), hash(joined(9)));
  assert.equal(hash(split(1)), hash(split(9)));
  assert.notEqual(hash(joined(1)), hash(joined(1), 'Costo 2%'));
  assert.notEqual(hash('', 'Comisión: 1 USD = 5.59 BRL más 2%'), hash('', 'Comisión: 1 USD = 5.59 BRL más 3%'));
});

test('Petersen footer links are ignored, PDF links are not', () => {
  const link = (href) => `<a href="${href}"></a>`;
  const flaky = link('/terminos-y-condiciones') + link('https://www.bcra.gob.ar/BCRAyVos/Usuarios_Financieros.asp');
  for (const id of ['santafe-pix', 'sanjuan-pix']) {
    const { ignore } = byId(id);
    const hash = (html) => htmlHash(`<p>Pix</p>${html}`, { ignore });
    assert.equal(hash(flaky), hash(''));
    assert.notEqual(hash(link('/TyC_PIX.pdf')), hash(''));
  }
});

test('a baseline from an older normalization is reseeded with a warning', () => {
  const out = [];
  const stale = `${fixtures}/state-v1.json`;
  assert.deepEqual(loadState(stale, (line) => out.push(line)), emptyState());
  assert.match(out[0], /^::warning::No usable baseline \(unknown format\)/);
});

test('warns when it has to reseed the baseline', () => {
  const out = [];
  assert.deepEqual(loadState(`${fixtures}/missing.json`, (line) => out.push(line)), emptyState());
  assert.match(out[0], /^::warning::No usable baseline/);
});

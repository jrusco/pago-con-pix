// Asserts over the built subpages. Run `npm run build` first.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

const dist = new URL('../dist/', import.meta.url);
const read = (path) => readFileSync(new URL(path, dist), 'utf8');
const { meta: walletMeta, wallets } = JSON.parse(readFileSync(new URL('../src/data/wallets.json', import.meta.url), 'utf8'));
const SITE = 'https://pagoconpix.com.ar';

const tags = (html, name) => html.match(new RegExp(`<${name}\\b[^>]*>`, 'g')) ?? [];
const attr = (tag, name) => tag.match(new RegExp(`\\s${name}="([^"]*)"`))?.[1];
const decode = (s) => s.replaceAll('&quot;', '"').replaceAll('&#34;', '"').replaceAll('&amp;', '&').replaceAll('&#38;', '&');
const meta = (html, key) =>
  decode(attr(tags(html, 'meta').find((t) => attr(t, 'name') === key || attr(t, 'property') === key) ?? '', 'content') ?? '');
const block = (html, tag, marker) => html.match(new RegExp(`<${tag}\\b[^>]*${marker}[\\s\\S]*?</${tag}>`))?.[0] ?? '';

// Titles, descriptions and OG copy: design-spec.md SEO table and the mockups.
const PAGES = {
  'antes-de-viajar': {
    title: 'Antes de viajar a Brasil: checklist para pagar con PIX | Pago con PIX',
    description: 'Checklist de 5 minutos antes de viajar a Brasil: instalá 2 billeteras, verificá tu identidad, revisá tus límites y resolvé los datos del celular.',
    ogTitle: 'Antes de viajar a Brasil: checklist de 5 minutos',
    h1: 'Checklist de PIX antes de viajar',
    next: ['/en-la-caja', '/cuidado-estafas'],
  },
  'en-la-caja': {
    title: 'Cómo pagar con PIX en la caja en Brasil, paso a paso | Pago con PIX',
    description: 'Cómo pagar con PIX en un comercio de Brasil: QR, copia e cola o clave PIX. Qué significa "CPF na nota?" y qué mirar antes de confirmar.',
    ogTitle: 'Cómo pagar con PIX en la caja, paso a paso',
    h1: 'Cómo pagar con PIX en la caja',
    next: ['/antes-de-viajar', '/cuidado-estafas'],
  },
  'cuidado-estafas': {
    title: 'Estafas con PIX en Brasil y qué hacer si algo falla | Pago con PIX',
    description: 'Cómo evitar el golpe da maquininha y los QR falsos en Brasil, qué hacer si se bloquea tu cuenta o un pago falla, y por qué un PIX no se puede deshacer.',
    ogTitle: 'Estafas con PIX en Brasil y qué hacer si algo falla',
    h1: 'Estafas y problemas con PIX',
    next: ['/antes-de-viajar', '/en-la-caja'],
  },
};

for (const [slug, expected] of Object.entries(PAGES)) {
  test(`/${slug}: SEO metadata`, () => {
    const html = read(`${slug}.html`);
    assert.equal(decode(html.match(/<title>([^<]*)<\/title>/)[1]), expected.title);
    assert.equal(meta(html, 'description'), expected.description);
    assert.equal(meta(html, 'og:title'), expected.ogTitle);
    assert.ok(meta(html, 'og:description'));
    assert.equal(meta(html, 'og:url'), `${SITE}/${slug}`);
    assert.equal(meta(html, 'og:image'), `${SITE}/og-card.png`);
    assert.equal(attr(tags(html, 'link').find((t) => attr(t, 'rel') === 'canonical'), 'href'), `${SITE}/${slug}`);
    assert.ok(read('sitemap-0.xml').includes(`<loc>${SITE}/${slug}</loc>`), 'sitemap');
  });

  test(`/${slug}: shell, current page and next guides`, () => {
    const html = read(`${slug}.html`);
    assert.ok(html.includes(`>${expected.h1}</h1>`), 'h1');
    for (const tag of ['header', 'footer']) {
      const region = block(html, tag, 'class="site-');
      const current = tags(region, 'a').filter((a) => attr(a, 'aria-current') === 'page');
      assert.deepEqual(current.map((a) => attr(a, 'href')), [`/${slug}`], tag);
    }
    assert.deepEqual(tags(block(html, 'section', 'id="segui"'), 'a').map((a) => attr(a, 'href')), expected.next);
  });

  test(`/${slug}: no inline style, script or handler`, () => {
    const html = read(`${slug}.html`);
    assert.doesNotMatch(html, /<style\b|<[^>]+\s(style|on[a-z]+)\s*=/i);
    for (const script of tags(html, 'script')) assert.ok(attr(script, 'src'), script);
    assert.doesNotMatch(html, /fonts\.(googleapis|gstatic)/);
  });
}

test('/ marks no guide as current', () => {
  assert.doesNotMatch(read('index.html'), /aria-current/);
});

test('checklist ships 4 plain checkboxes with the counter hidden', () => {
  const html = read('antes-de-viajar.html');
  const inputs = tags(html, 'input');
  assert.deepEqual(inputs.map((i) => attr(i, 'data-ck')), ['billeteras', 'identidad', 'limite', 'internet']);
  for (const input of inputs) {
    assert.equal(attr(input, 'type'), 'checkbox');
    assert.doesNotMatch(input, /\s(disabled|checked)\b/);
  }
  assert.match(tags(html, 'div').find((t) => t.includes('data-prog')), /\shidden\b/);
  assert.ok(tags(html, 'script').some((s) => attr(s, 'src')), 'external script');
});

test('help directory renders every wallet from wallets.json', () => {
  const help = block(read('cuidado-estafas.html'), 'section', 'id="ayuda"');
  const [col1, col2] = help.split(/<div class="help-col"[^>]*>/).slice(1);
  const names = (html) => [...html.matchAll(/<span class="nm"[^>]*>([^<]*)<\/span>/g)].map((m) => decode(m[1]));
  const sorted = (currency) =>
    wallets.filter((w) => w.funding_currency === currency && w.name !== 'Ualá').map((w) => w.name).sort((a, b) => a.localeCompare(b, 'es'));

  assert.deepEqual(names(col1), [...sorted('ars'), 'Ualá']);
  assert.deepEqual(names(col2), [...sorted('usd'), ...sorted('bank')]);

  const links = tags(help, 'a');
  assert.equal(links.length, wallets.length);
  for (const wallet of wallets) {
    const link = links.find((a) => decode(attr(a, 'href')) === wallet.support_url);
    assert.ok(link, wallet.name);
    assert.equal(attr(link, 'target'), '_blank');
    assert.equal(attr(link, 'rel'), 'noopener noreferrer');
    assert.equal(decode(attr(link, 'aria-label')), `Ayuda oficial de ${wallet.name} (se abre en otra pestaña)`);
  }
  assert.ok(col1.includes(wallets.find((w) => w.name === 'Ualá').gotchas[0]), 'Ualá status note');
  assert.ok(help.includes(walletMeta.last_verified.split('-').reverse().join('/')), 'verified date');
});

test('the estafas page source hardcodes no wallet name or support URL', () => {
  const source = readFileSync(new URL('../src/pages/cuidado-estafas.astro', import.meta.url), 'utf8');
  for (const { name, support_url } of wallets) {
    // "Bancos y MODO" is the group heading from the mockup, not a wallet row.
    const word = name.split(' ')[0];
    assert.doesNotMatch(source.replaceAll('Bancos y MODO', ''), new RegExp(`\\b${word}(?![\\p{L}\\d])`, 'u'), name);
    assert.ok(!source.includes(support_url), support_url);
  }
});

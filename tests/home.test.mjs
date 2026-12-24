// Asserts over the built homepage. Run `npm run build` first.
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { test } from 'node:test';

const dist = new URL('../dist/', import.meta.url);
const read = (path) => readFileSync(new URL(path, dist), 'utf8');
const { wallets } = JSON.parse(readFileSync(new URL('../src/data/wallets.json', import.meta.url), 'utf8'));

const tags = (html, name) => html.match(new RegExp(`<${name}\\b[^>]*>`, 'g')) ?? [];
const attr = (tag, name) => tag.match(new RegExp(`\\s${name}="([^"]*)"`))?.[1];
const section = (html, id) => html.match(new RegExp(`<section[^>]*\\sid="${id}"[\\s\\S]*?</section>`))?.[0] ?? '';

test('static summary table works without JavaScript', () => {
  const resumen = section(read('index.html'), 'resumen');
  assert.match(resumen, /Resumen rápido[\s\S]*<table/);
  assert.equal(tags(resumen, 'tr').length, 4);
  assert.doesNotMatch(resumen, /\shidden\b/);
});

test('renders every wallet with safe official links, and no Takenos', () => {
  const html = read('index.html');
  const list = section(html, 'billeteras');
  assert.equal(wallets.length, 12);
  for (const { name } of wallets) assert.ok(list.includes(name), name);
  assert.equal(tags(list, 'h4').length, 11, 'Ualá is a note, not a row');
  const links = tags(list, 'a');
  assert.equal(links.length, 11);
  for (const link of links) {
    assert.ok(wallets.some((w) => w.support_url === attr(link, 'href')), link);
    assert.equal(attr(link, 'rel'), 'noopener noreferrer');
  }
  assert.doesNotMatch(html, /takenos/i);
});

test('has the 3 jump cards, 5 verdicts and the locked lede', () => {
  const html = read('index.html');
  assert.deepEqual(
    tags(section(html, 'segui'), 'a').map((a) => attr(a, 'href')),
    ['/antes-de-viajar', '/en-la-caja', '/cuidado-estafas'],
  );
  assert.equal((html.match(/\sdata-outcome="[1-5]"/g) ?? []).length, 5);
  assert.match(html, /<p class="lede"[^>]*>Pagás con QR desde tu billetera argentina, pero no siempre es lo más barato\.<\/p>/);
});

test('shows the tightened copy', () => {
  const html = read('index.html');
  for (const copy of [
    'Elegí tu caso',
    'Elegí tu situación a la izquierda para ver qué te conviene.',
    'Tarjeta de crédito, pagando el resumen en dólares.',
    'PIX, desde dólares o pesos.',
    'PIX desde tu billetera en pesos.',
    'PIX en pesos, chequeando tu límite antes.',
    'PIX. Es lo más simple.',
    '6–10%',
    '15–18%',
    'frente a la tarjeta en dólares. No incluyen descuentos del comercio.',
    'El orden cambia durante el día, así que las agrupamos por moneda.',
    'no está confirmado. La prensa dice que funciona',
  ]) assert.ok(html.includes(copy), copy);
  assert.doesNotMatch(html, /En dos líneas|class="macro"|class="w-grp"/);
  assert.equal((html.match(/Verificado:/g) ?? []).length, 2, 'summary and wallets only');
  assert.equal((html.match(/\sdata-big\b/g) ?? []).length, 2, 'limit notes for big purchases');
});

test('built CSS hides screen-reader-only text', () => {
  assert.match(read('index.html'), /class="sr-only"/);
  const css = readdirSync(dist, { recursive: true }).filter((f) => f.endsWith('.css')).map(read).join('');
  assert.match(css, /\.sr-only\{[^}]*position:absolute!important[^}]*\}/);
});

test('client JS exists and never mutates styles', () => {
  const scripts = existsSync(dist) ? readdirSync(dist, { recursive: true }).filter((f) => f.endsWith('.js')) : [];
  assert.ok(scripts.length > 0, 'no client script in dist');
  for (const script of scripts) assert.doesNotMatch(read(script), /\.style\b|setProperty|cssText|["'`]style["'`]/, script);
});

test('_headers caches hashed assets and upgrades insecure requests', () => {
  const headers = read('_headers');
  assert.match(headers, /^\/_astro\/\*\n\s+Cache-Control: public, max-age=31536000, immutable$/m);
  assert.match(headers, /Content-Security-Policy:.*upgrade-insecure-requests/);
});

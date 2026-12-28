// Asserts over the built site. Run `npm run build` first.
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

const dist = fileURLToPath(new URL('../dist/', import.meta.url));
const SITE = 'https://pagoconpix.com.ar';
const DISCLAIMER =
  'Pago con PIX es una guía independiente para turistas argentinos. No somos un banco ni asesores financieros o legales, y no tenemos relación con Pix, marca del Banco Central de Brasil. Las cotizaciones y reglas cambian sin aviso. Confirmá siempre en tu app antes de pagar.';

const read = (path) => readFileSync(join(dist, path), 'utf8');
const files = existsSync(dist) ? readdirSync(dist, { recursive: true }) : [];
const pages = files.filter((f) => f.endsWith('.html'));

const tags = (html, name) => html.match(new RegExp(`<${name}\\b[^>]*>`, 'g')) ?? [];
const attr = (tag, name) => tag.match(new RegExp(`\\s${name}="([^"]*)"`))?.[1];
const meta = (html, key) => {
  const tag = tags(html, 'meta').find((t) => attr(t, 'name') === key || attr(t, 'property') === key);
  return tag && attr(tag, 'content');
};

function assertLocalFile(url, from) {
  const { origin, pathname } = new URL(url, new URL(from, `${SITE}/`));
  assert.equal(origin, SITE, `${from} loads ${url} from another origin`);
  assert.ok(existsSync(join(dist, pathname)), `${from} references missing ${pathname}`);
}

test('dist has the built pages and static files', () => {
  assert.ok(pages.includes('index.html') && pages.includes('404.html'), 'run `npm run build` first');
  for (const file of ['sitemap-index.xml', 'robots.txt', '_headers', 'og-card.png', 'favicon.svg', 'apple-touch-icon.png']) {
    assert.ok(existsSync(join(dist, file)), file);
  }
});

test('_headers carries the strict CSP', () => {
  const headers = read('_headers');
  assert.match(headers, /Content-Security-Policy: default-src 'self';/);
  assert.match(headers, /script-src 'self' https:\/\/static\.cloudflareinsights\.com;/);
  assert.match(headers, /connect-src 'self' https:\/\/cloudflareinsights\.com;/);
  assert.match(headers, /style-src 'self';/);
});

for (const page of pages) {
  test(`${page}: SEO tags and footer`, () => {
    const html = read(page);
    assert.match(html, /<html[^>]*\slang="es-AR"/);
    assert.match(html, /<title>[^<]+<\/title>/);
    for (const key of ['description', 'og:title', 'og:description']) assert.ok(meta(html, key), key);
    assert.equal(meta(html, 'og:image'), `${SITE}/og-card.png`);
    assert.equal(meta(html, 'twitter:card'), 'summary_large_image');
    const canonical = tags(html, 'link').find((t) => attr(t, 'rel') === 'canonical');
    assert.ok(attr(canonical ?? '', 'href')?.startsWith(SITE), 'canonical');
    assert.ok(html.includes(DISCLAIMER), 'footer disclaimer');
  });

  test(`${page}: passes the CSP`, () => {
    const html = read(page);
    assert.doesNotMatch(html, /<style\b/i);
    assert.doesNotMatch(html, /<[^>]+\sstyle\s*=/i);
    assert.doesNotMatch(html, /<[^>]+\son[a-z]+\s*=/i);
    for (const [, open, body] of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)) {
      assert.ok(attr(open, 'src') && body.trim() === '', 'inline script');
      assertLocalFile(attr(open, 'src'), page);
    }
    for (const link of tags(html, 'link')) {
      if (['stylesheet', 'preload', 'modulepreload', 'icon', 'apple-touch-icon'].includes(attr(link, 'rel'))) {
        assertLocalFile(attr(link, 'href'), page);
      }
    }
  });
}

test('CSS loads only same-origin files that exist', () => {
  const sheets = files.filter((f) => f.endsWith('.css'));
  assert.ok(sheets.length > 0, 'no stylesheet in dist');
  for (const sheet of sheets) {
    const css = read(sheet);
    assert.doesNotMatch(css, /@import/);
    for (const [, url] of css.matchAll(/url\(\s*['"]?([^'")]+)['"]?\s*\)/g)) assertLocalFile(url, sheet);
  }
});

test('aviso-legal is noindex, follow and every page footer links it, GitHub and contact', () => {
  assert.ok(pages.includes('aviso-legal.html'), 'aviso-legal built');
  assert.equal(meta(read('aviso-legal.html'), 'robots'), 'noindex, follow');
  assert.equal(meta(read('404.html'), 'robots'), 'noindex');
  for (const page of pages) {
    const html = read(page);
    if (page !== 'aviso-legal.html' && page !== '404.html') assert.equal(meta(html, 'robots'), undefined, page + ' robots');
    for (const href of ['/aviso-legal', 'https://github.com/jrusco/pago-con-pix', 'mailto:contacto@pagoconpix.com.ar']) {
      assert.ok(html.includes('href="' + href + '"'), page + ' footer link ' + href);
    }
  }
  const locs = [...read('sitemap-0.xml').matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]).sort();
  assert.deepEqual(locs, [SITE + '/', SITE + '/antes-de-viajar', SITE + '/cuidado-estafas', SITE + '/en-la-caja'].sort());
});

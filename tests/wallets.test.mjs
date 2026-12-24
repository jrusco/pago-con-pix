import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { parseWalletFile } from '../src/lib/wallets.ts';

const raw = readFileSync(new URL('../src/data/wallets.json', import.meta.url), 'utf8');
const fresh = () => JSON.parse(raw);

test('has exactly 12 valid wallets and no Takenos', () => {
  const { wallets } = parseWalletFile(fresh());
  assert.equal(wallets.length, 12);
  assert.ok(wallets.every((w) => !/takenos/i.test(w.name)));
});

const rejected = [
  ['unknown currency', (d) => (d.wallets[0].funding_currency = 'eur'), /funding_currency/],
  ['missing field', (d) => delete d.wallets[0].limit_reference, /limit_reference is missing/],
  ['unknown key', (d) => (d.wallets[0].gotcha = 'x'), /gotcha is not a known field/],
  ['empty name', (d) => (d.wallets[0].name = ' '), /name/],
  ['empty gotchas', (d) => (d.wallets[0].gotchas = []), /gotchas/],
  ['blank gotcha', (d) => (d.wallets[0].gotchas = ['']), /gotchas/],
  ['impossible date', (d) => (d.wallets[0].last_verified = '2026-02-30'), /last_verified/],
  ['wrong date format', (d) => (d.wallets[0].last_verified = '24/12/2026'), /last_verified/],
  ['http URL', (d) => (d.wallets[0].support_url = 'http://example.com'), /support_url/],
  ['malformed URL', (d) => (d.wallets[0].official_source_url = 'https://'), /official_source_url/],
  ['missing meta field', (d) => delete d.meta.macro_summary_es, /meta\.macro_summary_es/],
];

for (const [label, mutate, message] of rejected) {
  test(`rejects ${label}`, () => {
    const data = fresh();
    mutate(data);
    assert.throws(() => parseWalletFile(data), message);
  });
}

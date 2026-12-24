import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { formatDate, savingsRanges, splitFigures } from '../src/lib/format.ts';

const { meta } = JSON.parse(readFileSync(new URL('../src/data/wallets.json', import.meta.url), 'utf8'));

test('reads both savings ranges from the macro summary', () => {
  assert.deepEqual(savingsRanges(meta.macro_summary_es), { usdCard: [6, 10], pesosPix: [15, 18] });
});

test('fails the build when the summary loses a range', () => {
  assert.throws(() => savingsRanges('Sin porcentajes.'), /macro_summary_es/);
});

test('formats the verified date', () => {
  assert.equal(formatDate('2026-12-24'), '24/12/2026');
});

test('separates figures from prose', () => {
  assert.deepEqual(splitFigures('Hasta USD 1.000 o 2.500 USDT, R$ 5.'), [
    'Hasta ', 'USD 1.000', ' o ', '2.500 USDT', ', ', 'R$ 5', '.',
  ]);
});

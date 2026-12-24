import assert from 'node:assert/strict';
import { test } from 'node:test';
import { formatDate, splitFigures } from '../src/lib/format.ts';

test('formats the verified date', () => {
  assert.equal(formatDate('2026-12-24'), '24/12/2026');
});

test('separates figures from prose', () => {
  assert.deepEqual(splitFigures('Hasta USD 1.000 o 2.500 USDT, R$ 5.'), [
    'Hasta ', 'USD 1.000', ' o ', '2.500 USDT', ', ', 'R$ 5', '.',
  ]);
});

import assert from 'node:assert/strict';
import { test } from 'node:test';
import { initChecklist, STORAGE_KEY } from '../src/lib/checklist.ts';
import { normalizePath } from '../src/lib/path.ts';

test('normalizes built and public paths to the same value', () => {
  for (const path of ['/en-la-caja', '/en-la-caja/', '/en-la-caja.html', '/en-la-caja/index.html']) {
    assert.equal(normalizePath(path), '/en-la-caja', path);
  }
  for (const path of ['/', '/index.html']) assert.equal(normalizePath(path), '/', path);
});

/** Just enough DOM for the checklist: 4 boxes, the counter and the hidden status. */
function fakeCard() {
  const boxes = ['billeteras', 'identidad', 'limite', 'internet'].map((key) => ({
    checked: false,
    dataset: { ck: key },
    addEventListener(_, fn) {
      this.change = fn;
    },
  }));
  const count = { textContent: '0' };
  const status = { hidden: true };
  const attrs = {};
  return {
    boxes,
    count,
    status,
    attrs,
    querySelectorAll: () => boxes,
    querySelector: (selector) => (selector === '[data-count]' ? count : status),
    setAttribute: (name, value) => (attrs[name] = value),
    toggleAttribute: (name, on) => (on ? (attrs[name] = '') : delete attrs[name]),
    classList: { add() {} },
  };
}
const memory = (initial) => {
  const data = new Map(initial === undefined ? [] : [[STORAGE_KEY, initial]]);
  return { getItem: (k) => data.get(k) ?? null, setItem: (k, v) => data.set(k, v) };
};
const toggle = (card, i, value = true) => {
  card.boxes[i].checked = value;
  card.boxes[i].change();
};

test('reveals the counter and persists toggles across a reload', () => {
  const storage = memory();
  const first = fakeCard();
  initChecklist(first, () => storage);
  assert.equal(first.status.hidden, false);
  toggle(first, 0);
  toggle(first, 2);
  assert.deepEqual(JSON.parse(storage.getItem(STORAGE_KEY)), {
    billeteras: true,
    identidad: false,
    limite: true,
    internet: false,
  });

  const reloaded = fakeCard();
  initChecklist(reloaded, () => storage);
  assert.deepEqual(reloaded.boxes.map((b) => b.checked), [true, false, true, false]);
  assert.equal(reloaded.count.textContent, '2');
  assert.equal(reloaded.attrs['data-done'], '2');
});

test('marks completion at 4 of 4 and clears it on uncheck', () => {
  const card = fakeCard();
  const storage = memory();
  initChecklist(card, () => storage);
  [0, 1, 2, 3].forEach((i) => toggle(card, i));
  assert.ok('data-complete' in card.attrs);
  toggle(card, 1, false);
  assert.ok(!('data-complete' in card.attrs));
});

const broken = {
  'blocked storage access': () => {
    throw new Error('SecurityError');
  },
  'no storage object': () => null,
  'read errors': () => ({
    getItem() {
      throw new Error('read');
    },
    setItem() {},
  }),
  'quota errors': () => ({
    getItem: () => null,
    setItem() {
      throw new Error('QuotaExceededError');
    },
  }),
  'malformed JSON': () => memory('{oops'),
  'JSON null': () => memory('null'),
  'a JSON string': () => memory('"billeteras"'),
  'non-boolean values': () => memory('{"billeteras":"yes"}'),
};

for (const [label, getStorage] of Object.entries(broken)) {
  test(`keeps working with ${label}`, () => {
    const card = fakeCard();
    initChecklist(card, getStorage);
    assert.equal(card.status.hidden, false);
    assert.equal(card.count.textContent, '0');
    toggle(card, 0);
    assert.equal(card.count.textContent, '1');
  });
}

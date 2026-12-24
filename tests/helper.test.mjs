import assert from 'node:assert/strict';
import { test } from 'node:test';
import { answer, back, currentQuestion, initialState, outcome, path, progress } from '../src/lib/helper.ts';

/** Answers the questions in the order the helper asks them. */
const run = (...values) => values.reduce((state, value) => answer(state, currentQuestion(state), value), initialState);

const outcomes = [
  [1, ['usd', 'nodesc', 'chico']],
  [1, ['usd', 'nodesc', 'grande']],
  [2, ['usd', 'desc', 'chico']],
  [2, ['usd', 'desc', 'grande']],
  [3, ['pesos', 'chico']],
  [4, ['pesos', 'grande']],
  [5, ['simple', 'chico']],
  [5, ['simple', 'grande']],
];

for (const [expected, values] of outcomes) {
  test(`${values.join(' + ')} gives outcome ${expected}`, () => {
    assert.equal(outcome(run(...values)), expected);
  });
}

test('there is no outcome before the last question', () => {
  for (const values of [[], ['usd'], ['usd', 'desc'], ['pesos'], ['simple']]) {
    assert.equal(outcome(run(...values)), null);
  }
});

test('only the usd branch asks about the discount', () => {
  assert.deepEqual(path(run('usd').answers), ['q1', 'q2', 'q3']);
  assert.equal(currentQuestion(run('usd')), 'q2');
  for (const value of ['pesos', 'simple']) {
    assert.deepEqual(path(run(value).answers), ['q1', 'q3']);
    assert.equal(currentQuestion(run(value)), 'q3');
  }
});

test('counter text and segment total follow the branch', () => {
  const label = (...values) => progress(run(...values)).label;
  assert.equal(label(), 'Paso 1 de 3');
  assert.equal(label('usd'), 'Paso 2 de 3');
  assert.equal(label('usd', 'desc'), 'Paso 3 de 3');
  assert.equal(label('usd', 'desc', 'chico'), 'Listo: 3 de 3');
  for (const value of ['pesos', 'simple']) {
    assert.equal(label(value), 'Paso 2 de 2');
    assert.equal(label(value, 'chico'), 'Listo: 2 de 2');
    assert.equal(progress(back(run(value))).label, 'Paso 1 de 2');
    assert.equal(progress(run(value)).total, 2);
  }
});

test('Back from Q3 goes to Q1 when Q2 was skipped', () => {
  assert.equal(currentQuestion(back(run('pesos'))), 'q1');
  assert.equal(currentQuestion(back(run('simple'))), 'q1');
});

test('Back from Q3 goes to Q2, then Q1, on the usd branch', () => {
  const atQ2 = back(run('usd', 'desc'));
  assert.equal(currentQuestion(atQ2), 'q2');
  assert.equal(currentQuestion(back(atQ2)), 'q1');
});

test('Back from the result returns to the last question and stops at Q1', () => {
  assert.equal(currentQuestion(back(run('pesos', 'chico'))), 'q3');
  assert.equal(currentQuestion(back(run('usd', 'desc', 'chico'))), 'q3');
  assert.equal(currentQuestion(back(initialState)), 'q1');
});

test('switching to a skip branch drops the discount answer', () => {
  const atQ1 = back(back(run('usd', 'desc')));
  const switched = answer(atQ1, 'q1', 'pesos');
  assert.equal(switched.answers.q2, undefined);
  assert.equal(currentQuestion(switched), 'q3');
});

test('the initial state is the reset state', () => {
  run('usd', 'desc', 'chico');
  assert.deepEqual(initialState, { answers: {}, step: 0 });
});

// DOM wiring for the helper. CSP: toggle attributes and classes only.
import { answer, back, currentQuestion, initialState, outcome, path, progress, type QuestionId } from '../lib/helper';

const helper = document.getElementById('helper')!;
const one = <T extends HTMLElement = HTMLElement>(selector: string) => helper.querySelector<T>(selector)!;
const all = <T extends HTMLElement = HTMLElement>(selector: string) => [...helper.querySelectorAll<T>(selector)];

const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let state = initialState;
let pending: number | undefined;

function enter(el: HTMLElement) {
  if (prefersReducedMotion()) return;
  el.classList.add('is-entering');
  void el.offsetWidth;
  el.classList.remove('is-entering');
}

function render(moveFocus: boolean) {
  const { total, done, label } = progress(state);
  const question = currentQuestion(state);
  const result = outcome(state);
  const asked: QuestionId[] = path(state.answers);
  const wasDone = helper.dataset.state === 'done';

  helper.dataset.state = done ? 'done' : 'ask';
  one('[data-counter]').textContent = label;
  all('[data-seg]').forEach((seg, i) => {
    seg.hidden = i >= total;
    seg.className = i < state.step ? 'on' : i === state.step ? 'now' : '';
  });

  for (const step of all('[data-q]')) {
    const id = step.dataset.q as QuestionId;
    step.hidden = id !== question;
    for (const button of step.querySelectorAll('button')) {
      button.setAttribute('aria-pressed', String(state.answers[id] === button.dataset.v));
    }
  }

  one('[data-ctrls]').hidden = state.step === 0;
  one('[data-summary]').hidden = !done;
  const given = asked.map((id) => `${id}:${state.answers[id]}`);
  for (const item of all('[data-answer]')) item.hidden = !given.includes(item.dataset.answer!);

  one('[data-wait]').hidden = done;
  for (const verdict of all('[data-outcome]')) verdict.hidden = Number(verdict.dataset.outcome) !== result;

  const compare = one('[data-compare]');
  const rec = result ? one(`[data-outcome="${result}"]`).dataset.rec : undefined;
  compare.toggleAttribute('data-rec', Boolean(rec));
  for (const bar of all('[data-k]')) bar.classList.toggle('is-rec', bar.dataset.k === rec);
  for (const note of all('[data-big]')) note.hidden = state.answers.q3 !== 'grande';

  if (!moveFocus) return;
  if (result) {
    one(`[data-outcome="${result}"] .v-title`).focus({ preventScroll: true });
    reveal(result);
    enter(one(`[data-outcome="${result}"]`));
    enter(one('[data-summary]'));
  } else {
    one(`[data-q="${question}"] h3`).focus({ preventScroll: true });
    enter(one(`[data-q="${question}"]`));
    if (wasDone) enter(one('[data-wait]'));
  }
}

/** Scrolls the verdict into view when its headline figure is off screen. */
function reveal(result: number) {
  const block = one(`[data-outcome="${result}"]`);
  const anchor = block.querySelector('.v-fig') ?? block.querySelector('.v-title')!;
  const top = one('[data-verdict]').getBoundingClientRect().top;
  if (top < 0 || anchor.getBoundingClientRect().bottom > window.innerHeight - 16) {
    window.scrollTo({ top: window.scrollY + top - 16, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
  }
}

for (const button of all('button[data-v]')) {
  button.addEventListener('click', (event) => {
    // detail > 1 is the tail of a double click, which can land on the next question.
    if (event.detail > 1 || pending !== undefined) return;
    const step = button.closest<HTMLElement>('[data-q]')!;
    const next = answer(state, step.dataset.q as QuestionId, button.dataset.v!);
    for (const other of step.querySelectorAll('button')) other.setAttribute('aria-pressed', String(other === button));
    // A short pause lets the pressed key register before the question changes.
    pending = window.setTimeout(
      () => {
        pending = undefined;
        state = next;
        render(true);
      },
      prefersReducedMotion() ? 0 : 170,
    );
  });
}

/** Drops an answer that is still in its pause, so Back and Reset win over it. */
function cancelPending() {
  window.clearTimeout(pending);
  pending = undefined;
}

one('[data-back]').addEventListener('click', () => {
  cancelPending();
  state = back(state);
  render(true);
});
one('[data-reset]').addEventListener('click', () => {
  cancelPending();
  state = initialState;
  render(true);
});

render(false);

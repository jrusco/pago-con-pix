import { initChecklist } from '../lib/checklist';

const card = document.getElementById('checklist');
if (card) {
  // Reading window.localStorage itself can throw, so pass a getter.
  initChecklist(card, () => window.localStorage);
  // Enable the fill transition only after the saved state paints.
  requestAnimationFrame(() => requestAnimationFrame(() => card.classList.add('is-ready')));
}

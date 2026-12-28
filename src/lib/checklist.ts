/**
 * The /antes-de-viajar checklist, as progressive enhancement over plain checkboxes.
 * Storage can be missing, blocked or full (Safari private mode): the list still works.
 */
export const STORAGE_KEY = 'pagoconpix.antes-de-viajar.v1';

type GetStorage = () => Pick<Storage, 'getItem' | 'setItem'> | null;

function load(getStorage: GetStorage): Record<string, unknown> | null {
  try {
    const saved: unknown = JSON.parse(getStorage()?.getItem(STORAGE_KEY) ?? 'null');
    return typeof saved === 'object' ? (saved as Record<string, unknown> | null) : null;
  } catch {
    return null;
  }
}

function save(getStorage: GetStorage, state: Record<string, boolean>): void {
  try {
    getStorage()?.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Not persisted. The checkboxes and counter still reflect this visit.
  }
}

export function initChecklist(card: HTMLElement, getStorage: GetStorage): void {
  const boxes = [...card.querySelectorAll<HTMLInputElement>('[data-ck]')];
  const count = card.querySelector<HTMLElement>('[data-count]')!;

  const render = () => {
    const done = boxes.filter((box) => box.checked).length;
    count.textContent = String(done);
    card.setAttribute('data-done', String(done));
    card.toggleAttribute('data-complete', done === boxes.length);
  };

  const saved = load(getStorage);
  for (const box of boxes) {
    if (saved) box.checked = saved[box.dataset.ck!] === true;
    box.addEventListener('change', () => {
      render();
      save(getStorage, Object.fromEntries(boxes.map((b) => [b.dataset.ck!, b.checked])));
    });
  }
  card.querySelector<HTMLElement>('[data-prog]')!.hidden = false;
  render();
}

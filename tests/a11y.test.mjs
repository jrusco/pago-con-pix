// WCAG 2.1 AA gate over the built site. Run `npm run build` first.
import AxeBuilder from '@axe-core/playwright';
import assert from 'node:assert/strict';
import { after, before, describe, test } from 'node:test';
import { chromium } from 'playwright';
import { serve } from './serve.mjs';

const PAGES = ['/', '/antes-de-viajar', '/en-la-caja', '/cuidado-estafas', '/aviso-legal', '/no-existe-404'];
const H1 = {
  '/aviso-legal': 'Aviso legal y privacidad', '/no-existe-404': 'No encontramos esta página',
};
const WIDTHS = [320, 390, 1440];
const TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'];

let server, url, browser;
before(async () => {
  ({ server, url } = await serve());
  browser = await chromium.launch();
});
after(async () => {
  await browser?.close();
  server?.close();
});

async function open(path, width = 390) {
  const context = await browser.newContext({ viewport: { width, height: 800 }, reducedMotion: 'reduce' });
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  page.on('console', (message) => {
    if (message.text().includes('Content Security Policy')) errors.push(message.text());
  });
  const response = await page.goto(url + path);
  return { context, page, errors, status: response?.status() };
}

async function scan(page, label) {
  const { violations } = await new AxeBuilder({ page }).withTags(TAGS).analyze();
  const found = violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(' ')).join(', ')}`);
  assert.deepEqual(found, [], label);
}

/** Presses Tab until the target has focus, so only keyboard-reachable controls pass. */
async function tabTo(page, target) {
  for (let i = 0; i < 60; i++) {
    if (await target.evaluate((el) => el === document.activeElement)) return;
    await page.keyboard.press('Tab');
  }
  assert.fail(`not reachable with Tab: ${target}`);
}

describe('pages', { concurrency: 3 }, () => {
  for (const path of PAGES) {
    for (const width of WIDTHS) {
      test(`${path} at ${width}px`, async () => {
        const { context, page, errors, status } = await open(path, width);
        try {
          // A missing route falls back to 404.html, so make sure the intended page loaded.
          assert.equal(status, path === '/no-existe-404' ? 404 : 200, 'status ' + path);
          if (H1[path]) assert.equal((await page.locator('h1').textContent()).trim(), H1[path], 'h1 ' + path);
          else assert.ok((await page.locator('h1').count()) > 0, 'h1 ' + path);
          await scan(page, `axe ${path} ${width}`);

          const unlabelled = await page.evaluate(() => [
            ...[...document.querySelectorAll('img:not([alt])')].map((el) => el.outerHTML),
            ...[...document.querySelectorAll('svg')]
              .filter((el) => !el.closest('[aria-hidden="true"], [role="img"][aria-label]'))
              .map((el) => el.outerHTML.slice(0, 80)),
          ]);
          assert.deepEqual(unlabelled, [], 'img/svg without alt or aria-hidden');

          const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
          assert.ok(overflow <= 0, `horizontal overflow of ${overflow}px`);

          await page.keyboard.press('Tab');
          const skip = page.locator('.skip');
          assert.ok(await skip.evaluate((el) => el === document.activeElement), 'first Tab focuses the skip link');
          const box = await skip.boundingBox();
          assert.ok(box && box.height > 0 && box.width > 0, 'skip link has a visible size');
          const shown = await skip.evaluate((el) => {
            const cs = getComputedStyle(el);
            const r = el.getBoundingClientRect();
            const top = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2);
            return cs.visibility === 'visible' && Number(cs.opacity) > 0 && (top === el || el.contains(top));
          });
          assert.ok(shown, 'skip link is visible and not covered on focus');
          assert.ok(box.y >= 0 && box.x >= 0 && box.x + box.width <= width, 'skip link is on screen');
          await page.keyboard.press('Enter');
          assert.equal(await page.evaluate(() => document.activeElement.id), 'main');
          assert.deepEqual(errors, []);
        } finally {
          await context.close();
        }
      });
    }
  }
});

for (const [name, picks, verdict] of [
  ['3 taps', ['usd', 'nodesc', 'chico'], 1],
  ['2 taps', ['pesos', 'grande'], 4],
]) {
  test(`homepage helper works by keyboard: ${name}`, async () => {
    const { context, page, errors } = await open('/');
    try {
      for (const [i, value] of picks.entries()) {
        const option = page.locator(`[data-q]:not([hidden]) [data-v="${value}"]`);
        await option.waitFor();
        await tabTo(page, option);
        await page.keyboard.press(i % 2 ? 'Space' : 'Enter');
        await option.waitFor({ state: 'hidden' });
      }
      const title = page.locator(`[data-outcome="${verdict}"] .v-title`);
      await title.waitFor();
      assert.ok(await title.evaluate((el) => el === document.activeElement), 'focus moves to the verdict');
      await scan(page, 'axe helper result');
      await tabTo(page, page.locator('[data-reset]'));
      await page.keyboard.press('Enter');
      await page.locator('[data-q="q1"]').waitFor();
      assert.deepEqual(errors, []);
    } finally {
      await context.close();
    }
  });
}

test('checklist toggles by keyboard', async () => {
  const { context, page, errors } = await open('/antes-de-viajar');
  try {
    const boxes = page.locator('[data-ck]');
    assert.equal(await boxes.count(), 4);
    for (let i = 0; i < 4; i++) {
      await tabTo(page, boxes.nth(i));
      await page.keyboard.press('Space');
      assert.ok(await boxes.nth(i).isChecked());
      assert.equal(await page.locator('[data-count]').textContent(), String(i + 1));
    }
    await scan(page, 'axe checked checklist');
    await page.keyboard.press('Space');
    assert.ok(!(await boxes.nth(3).isChecked()));
    assert.deepEqual(errors, []);
  } finally {
    await context.close();
  }
});

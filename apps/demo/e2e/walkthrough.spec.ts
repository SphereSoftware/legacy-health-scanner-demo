import type { Page } from '@playwright/test';
import { test } from '@playwright/test';

/**
 * Writes the frames of the README walkthrough, one PNG per step. Runs only when asked:
 *   WALKTHROUGH_OUT=<folder> pnpm e2e --project=desktop e2e/walkthrough.spec.ts
 * The frames are then joined into public-repo/docs/walkthrough.gif with any GIF tool: 960 px wide,
 * about 2.5 seconds a frame, one shared palette.
 */
const out = process.env.WALKTHROUGH_OUT;

async function frame(page: Page, n: number) {
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: `${out as string}/${String(n).padStart(2, '0')}.png` });
}

test('README walkthrough', async ({ page }) => {
  test.skip(!out, 'Set WALKTHROUGH_OUT to write the frames.');
  await page.setViewportSize({ width: 1280, height: 800 });

  await page.goto('./');
  await frame(page, 1);
  await page.evaluate(() => window.scrollTo(0, 420));
  await frame(page, 2);

  await page.goto('./sap');
  await page.evaluate(() => window.scrollTo(0, 420));
  await frame(page, 3);

  await page.goto('./sap/findings');
  await frame(page, 4);

  await page.getByRole('main').getByRole('link').filter({ hasText: 'SAP_ALL' }).first().click();
  await page.getByRole('heading', { level: 1 }).waitFor();
  await frame(page, 5);

  await page.goto('./sap/report');
  await page.evaluate(() => window.scrollTo(0, 0));
  await frame(page, 6);
});

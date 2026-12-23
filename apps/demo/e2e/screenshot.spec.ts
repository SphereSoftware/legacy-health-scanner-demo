import { test } from '@playwright/test';

/**
 * Writes the README screenshot. Runs only when asked:
 *   SCREENSHOT_OUT=../../docs/screenshot.png pnpm e2e --project=desktop e2e/screenshot.spec.ts
 */
const out = process.env.SCREENSHOT_OUT;

test('README screenshot', async ({ page }) => {
  test.skip(!out, 'Set SCREENSHOT_OUT to write the screenshot.');
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto('./score');
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: out as string });
});

import type { Page } from '@playwright/test';
import { expect, test } from '@playwright/test';

/** Fails the test if the page asks for anything outside its own origin (the demo makes no network calls). */
function guardNetwork(page: Page): string[] {
  const outside: string[] = [];
  page.on('request', (req) => {
    const url = new URL(req.url());
    if (url.hostname !== '127.0.0.1' && url.protocol !== 'data:') outside.push(req.url());
  });
  return outside;
}

async function expectChrome(page: Page) {
  await expect(page.getByText('Sample data: fictional company')).toBeVisible();
  const cta = page.getByRole('banner').getByRole('link', { name: /^Request access/ });
  await expect(cta).toBeVisible();
  await expect(cta).toHaveAttribute('href', /utm_source=github&utm_medium=demo&utm_campaign=legacy-health-scanner#contact-form$/);
}

test('full demo click-through makes no outside requests', async ({ page }) => {
  const outside = guardNetwork(page);

  await page.goto('./');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('See how outdated a system is, and what to fix first.');
  await expectChrome(page);

  await page.getByRole('link', { name: 'Explore the sample scan' }).click();
  await expect(page).toHaveURL(/\/score$/);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Health score');
  await expect(page.getByRole('region', { name: 'Health score' })).toContainText('34');
  await expect(page.getByText('10 of 10 checks ran')).toBeVisible();
  await expectChrome(page);

  await page.getByRole('link', { name: /Security/ }).first().click();
  await expect(page).toHaveURL(/\/categories\/security$/);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Security');
  await expectChrome(page);

  await page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: 'Findings' }).click();
  await expect(page.getByText('Showing 23 of 23 findings')).toBeVisible();
  await page.getByLabel('Severity').selectOption('critical');
  await expect(page).toHaveURL(/severity=critical/);
  await expect(page.getByText('Showing 5 of 23 findings')).toBeVisible();
  await page.getByLabel('Search').fill('2012 R2');
  await expect(page.getByText('Showing 1 of 23 findings')).toBeVisible();
  await expectChrome(page);

  // Filters stay in the URL across a reload.
  await page.reload();
  await expect(page.getByText('Showing 1 of 23 findings')).toBeVisible();

  await page.getByRole('link', { name: 'Windows Server 2012 R2 is out of support' }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Windows Server 2012 R2 is out of support');
  await expect(page.getByText('Regular support ended on 10 October 2023')).toBeVisible();
  await expectChrome(page);

  // Deep link refresh under the subpath.
  await page.reload();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Windows Server 2012 R2 is out of support');

  await page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: 'Preview' }).click();
  await expect(page.getByRole('heading', { name: '18 more findings in the full report' })).toBeVisible();
  await expectChrome(page);

  await page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: 'Full report' }).click();
  await expect(page.getByText('Illustrative estimates.')).toBeVisible();
  await expect(page.getByRole('heading', { name: '4. Replace and retire' })).toBeVisible();
  await expectChrome(page);

  await page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: 'How it works' }).click();
  await expect(page.getByRole('heading', { name: 'How the score works' })).toBeVisible();
  await expectChrome(page);

  expect(outside).toEqual([]);
});

test('a finding expands with the keyboard', async ({ page }) => {
  await page.goto('./preview');
  const summary = page.locator('summary').first();
  await summary.focus();
  await page.keyboard.press('Enter');
  await expect(page.getByRole('heading', { name: 'Why it matters' }).first()).toBeVisible();
});

test('unknown pages show not found inside the app', async ({ page }) => {
  await page.goto('./findings/does-not-exist');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Page not found');
});

test('the page does not scroll sideways at 360px', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  for (const path of ['./', './score', './findings', './preview', './report', './about', './privacy']) {
    await page.goto(path);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    expect(overflow, path).toBeLessThanOrEqual(0);
  }
});

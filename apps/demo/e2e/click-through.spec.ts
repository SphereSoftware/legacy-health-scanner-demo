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
  await expect(page.getByText('Demo: sample data')).toBeVisible();
  const cta = page.getByRole('banner').getByRole('link', { name: /^Request access/ });
  await expect(cta).toBeVisible();
  await expect(cta).toHaveAttribute('href', /tool=legacy-health-scanner&intent=access/);
  await expect(cta).toHaveAttribute('href', /utm_source=github&utm_medium=demo&utm_campaign=legacy-health-scanner.*#contact-form$/);
}

test('full demo click-through makes no outside requests', async ({ page }) => {
  const outside = guardNetwork(page);

  await page.goto('./');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('How outdated and over-customized is your CRM or ERP?');
  await expect(page.getByRole('img', { name: /^Health score \d+ out of 100/ })).toBeVisible();
  await expectChrome(page);

  await page.getByRole('navigation', { name: 'Sample platform' }).getByRole('link', { name: /SAP ECC/ }).click();
  await expect(page).toHaveURL(/\/sap$/);
  await expect(page.getByText('Marrowfield Foods').first()).toBeVisible();
  await expect(page.getByRole('banner').getByRole('link', { name: /^Request access/ })).toHaveAttribute('href', /platform=sap/);

  await page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: 'Health score' }).click();
  await expect(page).toHaveURL(/\/sap\/score$/);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Health score');
  await expect(page.getByText('7 of 9 checks ran')).toBeVisible();
  await expectChrome(page);

  await page.getByRole('main').getByRole('link', { name: /Security/ }).first().click();
  await expect(page).toHaveURL(/\/sap\/categories\/security$/);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Security');
  await expectChrome(page);

  await page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: 'Findings' }).click();
  await expect(page.getByText('Showing the top 5 of 15 findings')).toBeVisible();
  await page.getByRole('button', { name: 'Show all 15 findings' }).click();
  await expect(page).toHaveURL(/all=1/);
  await expect(page.getByText('Showing 15 of 15 findings')).toBeVisible();
  await page.getByLabel('Search').fill('SAP_ALL');
  await expect(page.getByText('Showing 1 of 15 findings')).toBeVisible();
  await expectChrome(page);

  // Filters stay in the URL across a reload.
  await page.reload();
  await expect(page.getByText('Showing 1 of 15 findings')).toBeVisible();

  const title = 'users have full access through SAP_ALL or SAP_NEW';
  await page.getByRole('link', { name: new RegExp(title) }).click();
  await expect(page.getByRole('heading', { level: 1 })).toContainText(title);
  const block = page.getByRole('region', { name: 'Find out where your SAP ECC stands' });
  await expect(block.getByRole('link', { name: /Get the full report/ })).toHaveAttribute('href', /intent=report&platform=sap/);
  await expectChrome(page);

  // Deep link refresh under the subpath.
  await page.reload();
  await expect(page.getByRole('heading', { level: 1 })).toContainText(title);

  await page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: 'Preview' }).click();
  await expect(page.getByRole('heading', { name: '10 more findings in the full report' })).toBeVisible();
  await expectChrome(page);

  await page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: 'Full report' }).click();
  await expect(page.getByRole('heading', { name: 'In short' })).toBeVisible();
  await expect(page.getByText(/Worked example\. Sample data shown\./)).toBeVisible();
  await expectChrome(page);

  await page.getByRole('navigation', { name: 'Platform' }).getByRole('link', { name: 'NetSuite' }).click();
  await expect(page).toHaveURL(/\/netsuite\/report$/);

  await page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: 'How it works' }).click();
  await expect(page.getByRole('heading', { name: 'How the score works' })).toBeVisible();
  await expectChrome(page);

  expect(outside).toEqual([]);
});

test('a finding expands with the keyboard', async ({ page }) => {
  await page.goto('./salesforce/preview');
  const summary = page.locator('summary').first();
  await summary.focus();
  await page.keyboard.press('Enter');
  await expect(page.getByRole('heading', { name: 'Why it matters' }).first()).toBeVisible();
});

test('unknown pages show not found inside the app', async ({ page }) => {
  await page.goto('./salesforce/findings/does-not-exist');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Page not found');
});

test('the old addresses open the Salesforce sample', async ({ page }) => {
  await page.goto('./score');
  await expect(page).toHaveURL(/\/salesforce\/score$/);
});

test('the page does not scroll sideways at 360px', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  const paths = ['./', './about', './privacy'];
  for (const p of ['salesforce', 'dynamics365', 'sap', 'netsuite'])
    paths.push(`./${p}`, `./${p}/score`, `./${p}/findings?all=1`, `./${p}/categories/custom-code`, `./${p}/preview`, `./${p}/report`);
  for (const path of paths) {
    await page.goto(path);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    expect(overflow, path).toBeLessThanOrEqual(0);
  }
});

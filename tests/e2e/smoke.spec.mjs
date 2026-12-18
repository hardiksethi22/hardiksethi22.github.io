import { test, expect } from '@playwright/test';
import { PAGES, ALL_PAGES, watchErrors } from './helpers.mjs';

for (const path of ALL_PAGES) {
  test(`${path} loads cleanly with correct document structure`, async ({ page }) => {
    const errors = watchErrors(page);
    const response = await page.goto(path, { waitUntil: 'networkidle' });
    expect(response.status()).toBe(200);

    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.locator('main#main')).toHaveCount(1);
    await expect(page.locator('header.site-header')).toHaveCount(1);
    await expect(page.locator('footer.site-footer')).toHaveCount(1);
    expect((await page.title()).length).toBeGreaterThan(8);
    expect(errors, errors.join('\n')).toEqual([]);
  });
}

for (const path of PAGES) {
  test(`${path} has no inline style attributes or inline event handlers`, async ({ page }) => {
    await page.goto(path);
    expect(await page.locator('[style]').count()).toBe(0);
    const handlers = await page.evaluate(() => [...document.querySelectorAll('*')].flatMap((el) => [...el.attributes].filter((a) => a.name.startsWith('on')).map((a) => a.name)));
    expect(handlers).toEqual([]);
  });
}

test('the skip link moves focus to the main content', async ({ page, isMobile, browserName }) => {
  test.skip(isMobile, 'keyboard only');
  await page.goto('/');
  // Safari only tabs to links with Option+Tab unless a system preference is enabled.
  await page.keyboard.press(browserName === 'webkit' ? 'Alt+Tab' : 'Tab');
  const skip = page.locator('.skip-link');
  await expect(skip).toBeFocused();
  await expect(skip).toBeVisible();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/#main$/);
});

test('unknown paths serve the 404 page content, noindexed', async ({ page }) => {
  await page.goto('/404.html');
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/);
  await expect(page.locator('h1')).toContainText(/does not exist|not found/i);
});

test('the years of experience stay truthful and consistent', async ({ page }) => {
  await page.goto('/');
  const expected = await page.evaluate(() => {
    const now = new Date();
    let years = now.getFullYear() - 2018;
    if (now.getMonth() + 1 < 7) years -= 1;
    return years;
  });
  const values = await page.locator('[data-years]').allTextContents();
  expect(values.length).toBeGreaterThan(0);
  for (const v of values) expect(Number(v)).toBe(expected);
});

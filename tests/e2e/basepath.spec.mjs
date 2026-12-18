import { test, expect } from '@playwright/test';
import { PAGES, watchErrors } from './helpers.mjs';

// IDE preview servers and sub-path hosting serve the site under a prefix. A
// route maps /preview/... back to the real server so the pages are loaded as if
// they lived below that prefix.
test.describe('served under a sub-path', () => {
  test.beforeEach(async ({ context }) => {
    // Anything outside the prefix is a 404, as on a real sub-path server, so a
    // root-relative URL cannot accidentally succeed.
    await context.route('**/*', async (route) => {
      const url = new URL(route.request().url());
      if (!url.pathname.startsWith('/preview/')) {
        await route.fulfill({ status: 404, body: 'not found' });
        return;
      }
      url.pathname = url.pathname.replace('/preview/', '/');
      try {
        await route.fulfill({ response: await route.fetch({ url: url.href }) });
      } catch {
        // The page navigated away while this request was in flight.
      }
    });
  });

  test.afterEach(async ({ context }) => {
    await context.unrouteAll({ behavior: 'ignoreErrors' });
  });

  for (const path of PAGES) {
    test(`${path} loads every asset and is styled`, async ({ page }) => {
      const errors = watchErrors(page);
      await page.goto(`/preview${path}`, { waitUntil: 'networkidle' });
      await expect(page.locator('h1')).toBeVisible();
      const fontFamily = await page.evaluate(() => getComputedStyle(document.body).fontFamily);
      expect(fontFamily).toContain('Inter');
      expect(await page.evaluate(() => document.documentElement.classList.contains('js'))).toBe(true);
      expect(errors, errors.join('\n')).toEqual([]);
    });
  }

  test('navigation, wordmark and the command palette stay inside the prefix', async ({ page }) => {
    await page.goto('/preview/work/the-house-tour/', { waitUntil: 'networkidle' });
    await page.getByRole('link', { name: /^Writing$/ }).first().click();
    await expect(page).toHaveURL(/\/preview\/writing\/$/);
    await page.getByRole('link', { name: /Hardik Sethi, home/ }).click();
    await expect(page).toHaveURL(/\/preview\/$/);

    await page.keyboard.press('Control+k');
    await page.getByRole('combobox', { name: 'Search the site' }).fill('open source');
    await page.getByRole('option').filter({ hasText: 'Open source' }).first().click();
    await expect(page).toHaveURL(/\/preview\/open-source\/$/);
  });

  test('canonical and social URLs stay absolute', async ({ page }) => {
    await page.goto('/preview/', { waitUntil: 'networkidle' });
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', 'https://hardiksethi22.github.io/');
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content', /^https:\/\/hardiksethi22\.github\.io\/assets\/og\//);
  });
});

test('the 404 page keeps working at any depth', async ({ page }) => {
  const errors = watchErrors(page);
  await page.goto('/404.html', { waitUntil: 'networkidle' });
  const fontFamily = await page.evaluate(() => getComputedStyle(document.body).fontFamily);
  expect(fontFamily).toContain('Inter');
  expect(errors.filter((e) => !e.includes('404.html')), errors.join('\n')).toEqual([]);
});

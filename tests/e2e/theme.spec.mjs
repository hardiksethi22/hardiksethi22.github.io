import { test, expect } from '@playwright/test';

test.describe('theme', () => {
  test('follows the operating system preference by default', async ({ browser }) => {
    for (const scheme of ['dark', 'light']) {
      const context = await browser.newContext({ colorScheme: scheme });
      const page = await context.newPage();
      await page.goto('/');
      await expect(page.locator('html')).toHaveAttribute('data-theme', scheme);
      await context.close();
    }
  });

  test('the manual toggle switches theme and persists across pages and reloads', async ({ browser }) => {
    const context = await browser.newContext({ colorScheme: 'dark' });
    const page = await context.newPage();
    await page.goto('/');
    const toggle = page.locator('[data-theme-toggle]');
    await expect(toggle).toHaveAttribute('aria-label', 'Switch to light theme');
    await toggle.click();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
    await expect(toggle).toHaveAttribute('aria-label', 'Switch to dark theme');
    expect(await page.evaluate(() => localStorage.getItem('theme'))).toBe('light');

    await page.goto('/about/');
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
    await page.reload();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
    await context.close();
  });

  test('the stored theme is applied before first paint (no flash)', async ({ browser }) => {
    const context = await browser.newContext({ colorScheme: 'dark' });
    await context.addInitScript(() => localStorage.setItem('theme', 'light'));
    const page = await context.newPage();
    await page.addInitScript(() => {
      document.addEventListener('DOMContentLoaded', () => {
        window.__themeAtDcl = document.documentElement.getAttribute('data-theme');
      });
    });
    await page.goto('/');
    expect(await page.evaluate(() => window.__themeAtDcl)).toBe('light');
    await context.close();
  });

  test('the page background actually changes between themes', async ({ browser }) => {
    const colors = {};
    for (const scheme of ['dark', 'light']) {
      const context = await browser.newContext({ colorScheme: scheme });
      const page = await context.newPage();
      await page.goto('/');
      colors[scheme] = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
      await context.close();
    }
    expect(colors.dark).not.toBe(colors.light);
  });

  test('using the theme toggle makes no network requests to other origins', async ({ page, baseURL }) => {
    const foreign = [];
    page.on('request', (request) => {
      if (!request.url().startsWith(baseURL)) foreign.push(request.url());
    });
    await page.goto('/');
    await page.locator('[data-theme-toggle]').click();
    expect(foreign).toEqual([]);
  });
});

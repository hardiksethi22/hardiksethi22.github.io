import { test, expect } from '@playwright/test';
import { watchErrors } from './helpers.mjs';

const OPEN = process.platform === 'darwin' ? 'Meta+K' : 'Control+K';

test.describe('command palette', () => {
  test.skip(({ isMobile }) => isMobile, 'keyboard shortcut');

  test('opens with Ctrl+K and Cmd+K, focuses the search field and closes with Escape', async ({ page }) => {
    const errors = watchErrors(page);
    await page.goto('/about/');
    for (const combo of ['Control+K', 'Meta+K']) {
      await page.keyboard.press(combo);
      const dialog = page.getByRole('dialog', { name: 'Command menu' });
      await expect(dialog).toBeVisible();
      await expect(page.getByRole('combobox', { name: 'Search the site' })).toBeFocused();
      await page.keyboard.press('Escape');
      await expect(dialog).toBeHidden();
    }
    expect(errors, errors.join('\n')).toEqual([]);
  });

  test('the header button opens it and Escape returns focus to the button', async ({ page }) => {
    await page.goto('/');
    const trigger = page.getByRole('button', { name: 'Open command menu' });
    await trigger.click();
    await expect(page.getByRole('dialog', { name: 'Command menu' })).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(trigger).toBeFocused();
  });

  test('typing filters results and Enter navigates to the first match', async ({ page }) => {
    await page.goto('/');
    await page.keyboard.press(OPEN);
    const input = page.getByRole('combobox', { name: 'Search the site' });
    await input.fill('house tour');
    const options = page.getByRole('option');
    await expect(options.first()).toContainText('The House Tour');
    await expect(input).toHaveAttribute('aria-activedescendant', /palette-opt-0/);
    await input.press('Enter');
    await expect(page).toHaveURL(/\/work\/the-house-tour\/$/);
  });

  test('arrow keys move the active option and wrap around', async ({ page }) => {
    await page.goto('/');
    await page.keyboard.press(OPEN);
    const input = page.getByRole('combobox', { name: 'Search the site' });
    await input.fill('open source');
    const options = page.getByRole('option');
    expect(await options.count()).toBeGreaterThan(1);
    await expect(options.nth(0)).toHaveAttribute('aria-selected', 'true');
    await input.press('ArrowDown');
    await expect(options.nth(1)).toHaveAttribute('aria-selected', 'true');
    await input.press('ArrowUp');
    await input.press('ArrowUp');
    await expect(options.last()).toHaveAttribute('aria-selected', 'true');
  });

  test('shows a helpful message when nothing matches', async ({ page }) => {
    await page.goto('/');
    await page.keyboard.press(OPEN);
    await page.getByRole('combobox', { name: 'Search the site' }).fill('zzzzqqqq');
    await expect(page.getByText('No matches')).toBeVisible();
  });

  test('the Switch theme action toggles the theme', async ({ browser }) => {
    const context = await browser.newContext({ colorScheme: 'dark' });
    const page = await context.newPage();
    await page.goto('/');
    await page.keyboard.press(OPEN);
    await page.getByRole('combobox', { name: 'Search the site' }).fill('switch theme');
    await page.keyboard.press('Enter');
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
    await context.close();
  });

  test('every internal result points at a page or anchor that exists', async ({ page, request }) => {
    const index = await (await request.get('/assets/data/search.json')).json();
    for (const entry of index.filter((e) => e.url.startsWith('/'))) {
      const [path, hash] = entry.url.split('#');
      const response = await request.get(path);
      expect(response.status(), entry.url).toBe(200);
      if (hash) expect(await response.text(), entry.url).toContain(`id="${hash}"`);
    }
  });
});

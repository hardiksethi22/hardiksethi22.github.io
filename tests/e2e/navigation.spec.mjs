import { test, expect } from '@playwright/test';

test.describe('desktop navigation', () => {
  test.skip(({ isMobile }) => isMobile, 'desktop layout');

  test('primary links work and mark the current page', async ({ page }) => {
    await page.goto('/');
    const nav = page.getByRole('navigation', { name: 'Primary' });
    for (const name of ['Experience', 'Work', 'Open Source', 'Writing', 'About', 'Resume']) {
      await expect(nav.getByRole('link', { name })).toBeVisible();
    }
    await nav.getByRole('link', { name: 'Open Source' }).click();
    await expect(page).toHaveURL(/\/open-source\/$/);
    await expect(page.getByRole('navigation', { name: 'Primary' }).getByRole('link', { name: 'Open Source' })).toHaveAttribute('aria-current', 'page');
  });

  test('the menu button is hidden on wide screens', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('[data-nav-toggle]')).toBeHidden();
  });

  test('case study pages keep Work as the current section', async ({ page }) => {
    await page.goto('/work/the-house-tour/');
    await expect(page.getByRole('navigation', { name: 'Primary' }).getByRole('link', { name: 'Work' })).toHaveAttribute('aria-current', 'page');
  });
});

test.describe('mobile navigation', () => {
  test.use({ viewport: { width: 390, height: 844 } });

  test('menu opens, closes with Escape and returns focus', async ({ page }) => {
    await page.goto('/');
    const toggle = page.locator('[data-nav-toggle]');
    const nav = page.locator('#primary-nav');
    await expect(toggle).toBeVisible();
    await expect(toggle).toHaveAttribute('aria-expanded', 'false');
    await expect(nav.getByRole('link', { name: 'Experience' })).toBeHidden();

    await toggle.click();
    await expect(toggle).toHaveAttribute('aria-expanded', 'true');
    await expect(nav.getByRole('link', { name: 'Experience' })).toBeVisible();

    await page.keyboard.press('Escape');
    await expect(toggle).toHaveAttribute('aria-expanded', 'false');
    await expect(toggle).toBeFocused();
    await expect(nav.getByRole('link', { name: 'Experience' })).toBeHidden();
  });

  test('choosing a link navigates and the menu is closed on the next page', async ({ page }) => {
    await page.goto('/');
    await page.locator('[data-nav-toggle]').click();
    await page.locator('#primary-nav').getByRole('link', { name: 'About' }).click();
    await expect(page).toHaveURL(/\/about\/$/);
    await expect(page.locator('[data-nav-toggle]')).toHaveAttribute('aria-expanded', 'false');
  });

  test('clicking outside closes the menu', async ({ page }) => {
    await page.goto('/');
    await page.locator('[data-nav-toggle]').click();
    await page.locator('main').click({ position: { x: 5, y: 400 } });
    await expect(page.locator('[data-nav-toggle]')).toHaveAttribute('aria-expanded', 'false');
  });
});

test.describe('navigation without JavaScript', () => {
  test.use({ javaScriptEnabled: false, viewport: { width: 390, height: 844 } });

  test('primary links stay reachable on a phone', async ({ page }) => {
    await page.goto('/');
    const nav = page.getByRole('navigation', { name: 'Primary' });
    await expect(nav.getByRole('link', { name: 'Experience' })).toBeVisible();
    await expect(nav.getByRole('link', { name: 'Resume' })).toBeVisible();
    await expect(page.locator('[data-nav-toggle]')).toBeHidden();
  });
});

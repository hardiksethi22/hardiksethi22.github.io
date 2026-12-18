import { test, expect } from '@playwright/test';
import { watchErrors } from './helpers.mjs';

test.describe('House Tour screenshot gallery', () => {
  test.skip(({ isMobile }) => isMobile, 'desktop interaction');

  test('opens a lightbox, pages with arrow keys, and returns focus on close', async ({ page }) => {
    const errors = watchErrors(page);
    await page.goto('/work/the-house-tour/', { waitUntil: 'networkidle' });
    const thumbs = page.locator('a[data-gallery]');
    const count = await thumbs.count();
    expect(count).toBeGreaterThanOrEqual(6);

    await thumbs.first().scrollIntoViewIfNeeded();
    await thumbs.first().click();
    const dialog = page.locator('dialog.lightbox');
    await expect(dialog).toBeVisible();
    const title = dialog.locator('#lightbox-title');
    await expect(title).toContainText(`1 of ${count}`);

    await page.keyboard.press('ArrowRight');
    await expect(title).toContainText(`2 of ${count}`);
    await page.keyboard.press('ArrowLeft');
    await page.keyboard.press('ArrowLeft');
    await expect(title).toContainText(`${count} of ${count}`);

    await page.keyboard.press('Escape');
    await expect(dialog).toBeHidden();
    await expect(thumbs.first()).toBeFocused();
    expect(errors, errors.join('\n')).toEqual([]);
  });

  test('every screenshot has alt text, dimensions and loads', async ({ page }) => {
    await page.goto('/work/the-house-tour/', { waitUntil: 'networkidle' });
    const images = page.locator('a[data-gallery] img');
    const total = await images.count();
    for (let i = 0; i < total; i += 1) {
      const img = images.nth(i);
      await img.scrollIntoViewIfNeeded();
      expect((await img.getAttribute('alt'))?.length).toBeGreaterThan(10);
      await expect(img).toHaveAttribute('width', /\d+/);
      await expect(img).toHaveAttribute('height', /\d+/);
      await expect.poll(() => img.evaluate((el) => el.complete && el.naturalWidth > 0), { message: `image ${i + 1} loads` }).toBe(true);
    }
  });
});

test.describe('lab topology', () => {
  test('is keyboard operable and updates the inspector', async ({ page }) => {
    const errors = watchErrors(page);
    await page.goto('/lab/');
    const inspector = page.locator('#topo-inspector');
    await expect(inspector).toBeVisible();

    const nodes = page.locator('.topo button[data-topo]');
    expect(await nodes.count()).toBeGreaterThanOrEqual(6);
    const target = page.locator('.topo button[data-topo="home"]');
    await target.focus();
    await page.keyboard.press('Enter');
    await expect(target).toHaveAttribute('aria-pressed', 'true');
    await expect(inspector).toContainText(/home/i);

    await page.keyboard.press('Escape');
    await expect(inspector).toBeHidden();
    await expect(target).toHaveAttribute('aria-pressed', 'false');
    expect(errors, errors.join('\n')).toEqual([]);
  });

  test('the text version is complete and available to everyone', async ({ page }) => {
    await page.goto('/lab/');
    const details = page.locator('details.topo-text');
    await details.locator('summary').click();
    await expect(details).toHaveJSProperty('open', true);
    const ids = await page.locator('.topo button[data-topo]').evaluateAll((els) => els.map((el) => el.dataset.topo));
    for (const id of ids) await expect(page.locator(`[data-topo-detail="${id}"]`), id).toHaveCount(1);
  });

  test('exposes no private network detail in the rendered page', async ({ page }) => {
    await page.goto('/lab/');
    const text = await page.locator('main').innerText();
    expect(text).not.toMatch(/\b\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}\b/);
    expect(text).not.toMatch(/\.ts\.net|\.local\b|:\d{2,5}\b/);
  });
});

test.describe('copy email', () => {
  test('copies the address and announces it politely', async ({ page, context, browserName }) => {
    test.skip(browserName !== 'chromium', 'clipboard permissions are chromium only');
    await context.grantPermissions(['clipboard-read', 'clipboard-write']);
    await page.goto('/contact/');
    const button = page.locator('[data-copy]').first();
    const address = await button.getAttribute('data-copy');
    await button.click();
    await expect(button).toContainText('Copied');
    expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(address);
    await expect(page.locator('[role="status"]').last()).toContainText('copied');
  });
});

test.describe('resume page', () => {
  test('print button is revealed by JavaScript and print styles hide the chrome', async ({ page }) => {
    await page.goto('/resume/');
    await expect(page.locator('[data-print]')).toBeVisible();
    await page.emulateMedia({ media: 'print' });
    await expect(page.locator('header.site-header')).toBeHidden();
    await expect(page.locator('footer.site-footer')).toBeHidden();
    const background = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
    expect(background).toMatch(/rgb\(255, 255, 255\)|rgba\(0, 0, 0, 0\)/);
  });

  test('never publishes a phone number', async ({ page }) => {
    await page.goto('/resume/');
    const text = await page.locator('main').innerText();
    expect(text).not.toMatch(/\+?\d[\d\s().-]{8,}\d/);
  });
});

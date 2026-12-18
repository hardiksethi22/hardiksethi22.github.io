import { test, expect } from '@playwright/test';
import { ALL_PAGES } from './helpers.mjs';

const WIDTHS = [320, 375, 390, 768, 1024, 1440, 1920];

for (const width of WIDTHS) {
  test(`no horizontal overflow at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    for (const path of ALL_PAGES) {
      await page.goto(path, { waitUntil: 'networkidle' });
      const overflow = await page.evaluate(() => ({
        scroll: document.documentElement.scrollWidth,
        client: document.documentElement.clientWidth,
        offenders: [...document.querySelectorAll('body *')]
          .filter((el) => el.getBoundingClientRect().right > document.documentElement.clientWidth + 1 && !el.closest('.table-wrap, pre, .code, [tabindex="0"]'))
          .slice(0, 5)
          .map((el) => `${el.tagName.toLowerCase()}.${el.className}`),
      }));
      expect(overflow.scroll, `${path} @${width}: ${overflow.offenders.join(', ')}`).toBeLessThanOrEqual(overflow.client);
    }
  });
}

test('tap targets in the header are at least 40px on a phone', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  for (const selector of ['[data-nav-toggle]', '[data-theme-toggle]', '[data-palette-open]']) {
    const box = await page.locator(selector).boundingBox();
    expect(box.width, selector).toBeGreaterThanOrEqual(40);
    expect(box.height, selector).toBeGreaterThanOrEqual(40);
  }
});

test('text stays readable when the browser zooms to 200 percent', async ({ page }) => {
  await page.setViewportSize({ width: 640, height: 900 }); // 1280 css px at 200% zoom
  for (const path of ['/', '/experience/', '/work/mcp-label/']) {
    await page.goto(path);
    const scroll = await page.evaluate(() => document.documentElement.scrollWidth);
    expect(scroll, path).toBeLessThanOrEqual(640);
  }
});

for (const path of ALL_PAGES) {
  test(`large text (150%) does not overflow at 390px: ${path}`, async ({ browser }) => {
    // The page CSP blocks injected styles, so bypass it for this test-only override.
    const context = await browser.newContext({ viewport: { width: 390, height: 844 }, bypassCSP: true });
    const page = await context.newPage();
    await page.goto(path);
    await page.addStyleTag({ content: 'html { font-size: 150% !important; }' });
    const scroll = await page.evaluate(() => document.documentElement.scrollWidth);
    expect(scroll).toBeLessThanOrEqual(390);
    await context.close();
  });
}

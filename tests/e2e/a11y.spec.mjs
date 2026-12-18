import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { ALL_PAGES } from './helpers.mjs';

const TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'];

for (const scheme of ['dark', 'light']) {
  for (const path of ALL_PAGES) {
    test(`axe: ${path} (${scheme})`, async ({ browser }) => {
      const context = await browser.newContext({ colorScheme: scheme });
      const page = await context.newPage();
      await page.goto(path, { waitUntil: 'networkidle' });
      const results = await new AxeBuilder({ page }).withTags(TAGS).analyze();
      const summary = results.violations.map((v) => `${v.id} (${v.impact}): ${v.nodes.slice(0, 3).map((n) => n.target.join(' ')).join(' | ')}`);
      expect(summary, summary.join('\n')).toEqual([]);
      await context.close();
    });
  }
}

test('axe: command palette dialog is accessible', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Open command menu' }).click();
  await expect(page.getByRole('dialog', { name: 'Command menu' })).toBeVisible();
  const results = await new AxeBuilder({ page }).withTags(TAGS).analyze();
  expect(results.violations.map((v) => v.id)).toEqual([]);
});

test('axe: lightbox dialog is accessible', async ({ page }) => {
  await page.goto('/work/the-house-tour/', { waitUntil: 'networkidle' });
  await page.locator('a[data-gallery]').first().click();
  await expect(page.locator('dialog.lightbox')).toBeVisible();
  const results = await new AxeBuilder({ page }).withTags(TAGS).analyze();
  expect(results.violations.map((v) => v.id)).toEqual([]);
});

test('axe: lab topology with an item selected', async ({ page }) => {
  await page.goto('/lab/');
  await page.locator('.topo button[data-topo="home"]').click();
  const results = await new AxeBuilder({ page }).withTags(TAGS).analyze();
  expect(results.violations.map((v) => v.id)).toEqual([]);
});

test('keyboard focus is always visible', async ({ page }) => {
  await page.goto('/');
  for (let i = 0; i < 12; i += 1) {
    await page.keyboard.press('Tab');
    const outline = await page.evaluate(() => {
      const el = document.activeElement;
      const style = getComputedStyle(el);
      return { width: parseFloat(style.outlineWidth), style: style.outlineStyle, shadow: style.boxShadow };
    });
    expect(outline.style !== 'none' || outline.shadow !== 'none', `tab ${i + 1}`).toBe(true);
  }
});

test('reduced motion removes transitions and smooth scrolling', async ({ browser }) => {
  const context = await browser.newContext({ reducedMotion: 'reduce' });
  const page = await context.newPage();
  await page.goto('/');
  const result = await page.evaluate(() => ({
    scroll: getComputedStyle(document.documentElement).scrollBehavior,
    duration: getComputedStyle(document.querySelector('.btn')).transitionDuration,
  }));
  expect(result.scroll).not.toBe('smooth');
  expect(parseFloat(result.duration)).toBeLessThanOrEqual(0.01);
  await context.close();
});

test('forced colors mode keeps controls visible', async ({ browser }) => {
  const context = await browser.newContext({ forcedColors: 'active' });
  const page = await context.newPage();
  await page.goto('/');
  await expect(page.getByRole('link', { name: 'Explore my work' })).toBeVisible();
  await expect(page.locator('[data-theme-toggle]')).toBeVisible();
  await context.close();
});

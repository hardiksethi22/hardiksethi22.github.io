import { test, expect } from '@playwright/test';
import { PAGES } from './helpers.mjs';

const ORIGIN = 'https://hardiksethi22.github.io';

for (const path of PAGES) {
  test(`SEO metadata is complete on ${path}`, async ({ page }) => {
    await page.goto(path);
    const description = await page.locator('meta[name="description"]').getAttribute('content');
    expect(description.length).toBeGreaterThan(50);
    expect(description.length).toBeLessThanOrEqual(160);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', `${ORIGIN}${path}`);
    for (const property of ['og:title', 'og:description', 'og:url', 'og:image', 'og:type']) {
      await expect(page.locator(`meta[property="${property}"]`), property).toHaveCount(1);
    }
    await expect(page.locator('meta[name="twitter:card"]')).toHaveCount(1);
    await expect(page.locator('meta[name="viewport"]')).toHaveCount(1);
    await expect(page.locator('meta[http-equiv="Content-Security-Policy"]')).toHaveCount(1);
    const robots = page.locator('meta[name="robots"]');
    if (await robots.count()) await expect(robots).not.toHaveAttribute('content', /noindex/);
  });
}

test('structured data on the home page is valid JSON and identifies the person', async ({ page }) => {
  await page.goto('/');
  const blocks = await page.locator('script[type="application/ld+json"]').allTextContents();
  expect(blocks.length).toBeGreaterThan(0);
  const parsed = blocks.map((b) => JSON.parse(b));
  const person = JSON.stringify(parsed);
  expect(person).toContain('"Person"');
  expect(person).toContain('Hardik Sethi');
  expect(person).not.toMatch(/telephone|streetAddress|postalCode|addressLocality/i);
});

test('the social preview image exists and has the declared size', async ({ page, request }) => {
  await page.goto('/');
  const url = new URL(await page.locator('meta[property="og:image"]').getAttribute('content'));
  const response = await request.get(url.pathname);
  expect(response.status()).toBe(200);
  expect(response.headers()['content-type']).toContain('image/png');
  const png = await response.body();
  expect(png.readUInt32BE(16)).toBe(1200);
  expect(png.readUInt32BE(20)).toBe(630);
});

test('sitemap lists every public page and robots.txt points to it', async ({ request }) => {
  const sitemap = await (await request.get('/sitemap.xml')).text();
  for (const path of PAGES) expect(sitemap, path).toContain(`<loc>${ORIGIN}${path}</loc>`);
  expect(sitemap).not.toContain('404');
  const robots = await (await request.get('/robots.txt')).text();
  expect(robots).toContain(`Sitemap: ${ORIGIN}/sitemap.xml`);
});

test('the content security policy blocks third-party and inline script', async ({ page }) => {
  await page.goto('/');
  const csp = await page.locator('meta[http-equiv="Content-Security-Policy"]').getAttribute('content');
  expect(csp).toContain("default-src 'self'");
  expect(csp).toContain("object-src 'none'");
  expect(csp).not.toContain("'unsafe-inline'");
  expect(csp).not.toContain("'unsafe-eval'");
  const violations = await page.evaluate(
    () =>
      new Promise((resolve) => {
        const seen = [];
        document.addEventListener('securitypolicyviolation', (e) => seen.push(e.violatedDirective));
        const script = document.createElement('script');
        script.textContent = 'window.__inlineRan = true';
        document.head.append(script);
        setTimeout(() => resolve({ seen, ran: Boolean(window.__inlineRan) }), 150);
      }),
  );
  expect(violations.ran).toBe(false);
  expect(violations.seen.length).toBeGreaterThan(0);
});

test('the site works with JavaScript disabled', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  for (const path of PAGES) {
    await page.goto(path);
    await expect(page.locator('h1')).toBeVisible();
    await expect(page.locator('main')).not.toBeEmpty();
  }
  await page.goto('/lab/');
  await expect(page.locator('details.topo-text')).toHaveAttribute('open', '');
  await expect(page.locator('[data-topo-detail]').first()).toBeVisible();
  await page.goto('/work/the-house-tour/');
  await expect(page.locator('a[data-gallery]').first()).toHaveAttribute('href', /\.webp$/);
  await context.close();
});

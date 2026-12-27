import { test, expect } from '@playwright/test';
import { watchErrors } from './helpers.mjs';

const PDF = '/assets/resume/Hardik-Sethi-Resume.pdf';

test('the résumé PDF is served as a PDF', async ({ request }) => {
  const response = await request.get(PDF);
  expect(response.status()).toBe(200);
  expect(response.headers()['content-type']).toContain('application/pdf');
  expect((await response.body()).subarray(0, 5).toString()).toBe('%PDF-');
});

test('the résumé page offers the PDF as the primary action', async ({ page }) => {
  const errors = watchErrors(page);
  await page.goto('/resume/', { waitUntil: 'networkidle' });
  const link = page.getByRole('link', { name: 'Download resume' });
  await expect(link).toBeVisible();
  await expect(link).toHaveAttribute('download', '');
  expect(new URL(await link.getAttribute('href'), page.url()).pathname).toBe(PDF);
  expect(errors, errors.join('\n')).toEqual([]);
});

test('the contact page gives recruiters a scannable snapshot', async ({ page }) => {
  await page.goto('/contact/', { waitUntil: 'networkidle' });
  const snapshot = page.getByRole('complementary', { name: 'Recruiter snapshot' });
  await expect(snapshot).toBeVisible();
  for (const label of ['Role', 'Experience', 'Leadership', 'Location', 'Core stack', 'Applied in', 'Scale', 'Open source', 'Education']) {
    await expect(snapshot.locator('dt', { hasText: new RegExp(`^${label}$`) })).toHaveCount(1);
  }
  await expect(snapshot).toContainText('IST (UTC+5:30)');
  await expect(snapshot).toContainText('Self-reported');
  await expect(snapshot.getByRole('link', { name: /Download resume/ })).toHaveAttribute('href', /Hardik-Sethi-Resume\.pdf$/);
});

test('the snapshot stays readable on a narrow screen', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto('/contact/');
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
});

test('the résumé lists a short set of certifications and links to the full list', async ({ page }) => {
  await page.goto('/resume/');
  const section = page.locator('#r-cert').locator('..');
  await expect(section).toContainText('Oracle Certified Associate');
  await expect(section).toContainText('Cloud Security Fundamentals');
  await expect(section).not.toContainText('Prepare Data for ML APIs');
  await expect(section.getByRole('link', { name: /about\/#credentials/ })).toHaveAttribute('href', /about\/#credentials$/);
});

// Generates the downloadable résumé PDF from the built résumé page using the
// print stylesheet, so the PDF and the web résumé can never disagree.
//   npm run build:pdf
//
// The PDF is committed because GitHub Pages serves committed files. The
// source hash file lets `npm run check:build` detect a stale PDF.
import { chromium } from '@playwright/test';
import { mkdirSync, readFileSync, writeFileSync, statSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { phoneRules } from './lib/privacy-rules.mjs';
import { RESUME_PDF, RESUME_HASH_FILE, resumeSourceHash } from './lib/resume-hash.mjs';
import { site } from '../content/site.mjs';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const pageFile = resolve(ROOT, 'resume/index.html');
const out = resolve(ROOT, RESUME_PDF);

const browser = await chromium.launch();
try {
  const page = await browser.newPage();
  await page.goto(pathToFileURL(pageFile).href);
  await page.emulateMedia({ media: 'print', colorScheme: 'light' });
  await page.evaluate(() => document.fonts.ready);

  // Refuse to publish a PDF containing a phone number or an unexpected email.
  const text = await page.evaluate(() => document.querySelector('article.resume').innerText);
  for (const rule of phoneRules) {
    if (new RegExp(rule.pattern.source, rule.pattern.flags).test(text)) throw new Error(`Résumé text contains a ${rule.name}; refusing to write the PDF`);
  }
  const emails = [...text.matchAll(/[\w.+-]+@[\w-]+\.[\w.-]+/g)].map((m) => m[0].toLowerCase());
  if (emails.some((e) => e !== site.email.toLowerCase())) throw new Error(`Résumé text contains an unexpected email: ${emails.join(', ')}`);

  mkdirSync(dirname(out), { recursive: true });
  await page.evaluate((title) => { document.title = title; }, `${site.name} - ${site.title} - Resume`);
  await page.pdf({ path: out, tagged: true, format: 'Letter', printBackground: true, preferCSSPageSize: false, margin: { top: '0.36in', bottom: '0.36in', left: '0.46in', right: '0.46in' } });
} finally {
  await browser.close();
}

writeFileSync(resolve(ROOT, RESUME_HASH_FILE), `${resumeSourceHash(readFileSync(pageFile, 'utf8'))}\n`);
console.log(`Wrote ${RESUME_PDF} (${Math.round(statSync(out).size / 1024)} KB)`);

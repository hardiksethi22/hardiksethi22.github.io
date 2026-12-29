// Generates the downloadable résumé PDF from the built résumé page using the
// print stylesheet, so the PDF and the web résumé match. The single exception
// is the owner's phone number, which is added to the PDF only: it is read from
// an untracked file (see scripts/lib/resume-phone.mjs) and never appears in the
// résumé page or any other generated file.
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
import { readResumePhone, phoneHref } from './lib/resume-phone.mjs';
import { site } from '../content/site.mjs';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const pageFile = resolve(ROOT, 'resume/index.html');
const out = resolve(ROOT, RESUME_PDF);
const phone = readResumePhone({ root: ROOT });

const browser = await chromium.launch();
try {
  const page = await browser.newPage();
  await page.goto(pathToFileURL(pageFile).href);
  await page.emulateMedia({ media: 'print', colorScheme: 'light' });
  await page.evaluate(() => document.fonts.ready);

  // The résumé page itself must stay free of phone numbers and unexpected emails.
  const text = await page.evaluate(() => document.querySelector('article.resume').innerText);
  for (const rule of phoneRules) {
    if (new RegExp(rule.pattern.source, rule.pattern.flags).test(text)) throw new Error(`Résumé page text contains a ${rule.name}; refusing to write the PDF`);
  }
  const emails = [...text.matchAll(/[\w.+-]+@[\w-]+\.[\w.-]+/g)].map((m) => m[0].toLowerCase());
  if (emails.some((e) => e !== site.email.toLowerCase())) throw new Error(`Résumé text contains an unexpected email: ${emails.join(', ')}`);

  // Add the phone number to the first contact line of the PDF only (never to the page).
  const printed = await page.evaluate(({ number, href }) => {
    const contact = document.querySelector('article.resume .resume-contact');
    const email = contact.querySelector('a[href^="mailto:"]');
    const link = document.createElement('a');
    link.href = href;
    link.textContent = number;
    email.before(link, email.previousElementSibling.cloneNode(true));
    return contact.innerText;
  }, { number: phone, href: phoneHref(phone) });
  if (!printed.includes(phone)) throw new Error('The phone number was not added to the résumé contact line');

  mkdirSync(dirname(out), { recursive: true });
  await page.evaluate((title) => { document.title = title; }, `${site.name} - ${site.title} - Resume`);
  await page.pdf({ path: out, tagged: true, format: 'Letter', printBackground: true, preferCSSPageSize: false, margin: { top: '0.36in', bottom: '0.36in', left: '0.46in', right: '0.46in' } });
} finally {
  await browser.close();
}

writeFileSync(resolve(ROOT, RESUME_HASH_FILE), `${resumeSourceHash(readFileSync(pageFile, 'utf8'))}\n`);
console.log(`Wrote ${RESUME_PDF} (${Math.round(statSync(out).size / 1024)} KB)`);

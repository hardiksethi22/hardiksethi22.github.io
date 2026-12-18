import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { resumeSourceHash, RESUME_PDF, RESUME_HASH_FILE } from '../../scripts/lib/resume-hash.mjs';
import { phoneRules } from '../../scripts/lib/privacy-rules.mjs';
import { site } from '../../content/site.mjs';
import { credentialGroups } from '../../content/credentials.mjs';

const read = (path) => readFileSync(new URL(`../../${path}`, import.meta.url), 'utf8');

test('resumeSourceHash ignores whitespace but changes with the résumé content', () => {
  const page = (body) => `<main><article class="resume">${body}</article></main><footer>2026</footer>`;
  assert.equal(resumeSourceHash(page('<p>8+ years</p>')), resumeSourceHash(page('<p>8+   years</p>\n')));
  assert.notEqual(resumeSourceHash(page('<p>8+ years</p>')), resumeSourceHash(page('<p>9+ years</p>')));
  assert.equal(resumeSourceHash(page('<p>x</p>')), resumeSourceHash(`<nav>other</nav>${page('<p>x</p>')}`));
  assert.throws(() => resumeSourceHash('<main></main>'), /not found/);
});

test('phone rules catch real numbers and ignore the public email and dates', () => {
  const hits = (text) => phoneRules.some((rule) => new RegExp(rule.pattern.source, rule.pattern.flags).test(text));
  assert.ok(hits('Call +91 98765 43210'));
  assert.ok(hits('9876543210'));
  assert.ok(hits('(415) 555-0100'));
  assert.ok(!hits(`${site.email} · Jul 2018 – Jul 2022 · CGPA 8.55 out of 10`));
});

test('the committed résumé PDF exists, is a PDF, and matches the résumé page', () => {
  assert.ok(existsSync(new URL(`../../${RESUME_PDF}`, import.meta.url)), 'run npm run build:pdf');
  assert.equal(readFileSync(new URL(`../../${RESUME_PDF}`, import.meta.url)).subarray(0, 5).toString(), '%PDF-');
  assert.equal(read(RESUME_HASH_FILE).trim(), resumeSourceHash(read('resume/index.html')), 'PDF is stale; run npm run build:pdf');
  assert.equal(site.resumePdf, `/${RESUME_PDF}`);
});

test('the résumé page links the PDF and lists only the flagged courses', () => {
  const page = read('resume/index.html');
  assert.match(page, /href="\.\.\/assets\/resume\/Hardik-Sethi-Resume\.pdf"/);
  const courses = credentialGroups.find((g) => g.id === 'courses').items;
  const featured = courses.filter((c) => c.resume);
  assert.ok(featured.length >= 2 && featured.length < courses.length);
  for (const course of featured) assert.ok(page.includes(course.name), `${course.name} should be on the résumé`);
  for (const course of courses.filter((c) => !c.resume)) assert.ok(!page.includes(course.name), `${course.name} should only be on the About page`);
});

test('the contact page has a recruiter snapshot with location and time zone but no availability claim', () => {
  const page = read('contact/index.html');
  assert.match(page, /Recruiter snapshot/);
  assert.ok(page.includes(site.timezone));
  assert.match(page, /href="\.\.\/assets\/resume\/Hardik-Sethi-Resume\.pdf"/);
  assert.doesNotMatch(page, /open to work|actively looking|seeking|relocat|visa|sponsor/i);
});

test('no page names a target employer or announces a job search', () => {
  for (const path of ['index.html', 'about/index.html', 'resume/index.html', 'contact/index.html', 'experience/index.html']) {
    assert.doesNotMatch(read(path), /\b(?:Apple|Google LLC|Uber|Meta|Amazon|Netflix)\b.{0,40}(?:hiring|interview|application)|open to work|hire me/i, path);
  }
});

test('the résumé stays a clean first-person document without disclaimers or aspirational skills', () => {
  const page = read('resume/index.html');
  assert.doesNotMatch(page, /does not claim them alone|team-operated enterprise platforms and are self-reported/);
  assert.doesNotMatch(page, /Currently exploring/);
  assert.match(page, /Supported 99\.9% uptime in the Bank of Montreal production context\.<\/li>/);
});

test('the résumé carries the Security Ninja role without internal programme details', () => {
  const page = read('resume/index.html');
  assert.match(page, /Security Ninja: embedded product-security champion/);
  assert.doesNotMatch(page, /belt|20% time|20 percent/i);
});

test('positioning leads with transferable backend work and keeps domains as proof', () => {
  const home = read('index.html');
  const h1 = home.match(/<h1 id="hero-title">([^<]+)<\/h1>/)[1];
  assert.doesNotMatch(h1, /identity|payments|cyber/i, 'the headline must not limit the profile to one domain');
  assert.match(home, /Backend · Distributed systems · Reliability/);
  assert.match(home, /Applied in/);
  assert.match(home, /in any domain/);
  const resume = read('resume/index.html');
  for (const keyword of ['identity', 'cybersecurity', 'payments', 'Temporal', 'Kafka']) {
    assert.match(resume, new RegExp(keyword, 'i'), `résumé keeps ${keyword} for ATS matching`);
  }
});

test('humour stays rare, off every ATS surface, and in sync with the scripts that ship it', async () => {
  const { humour } = await import('../../content/humour.mjs');
  const lines = Object.values(humour);
  assert.ok(lines.length <= 6, 'keep the humour subtle');
  for (const line of lines) assert.ok(line.length <= 140, `too long: ${line}`);

  // Never on the résumé (web page or PDF source) or in any title or meta tag.
  const resume = read('resume/index.html');
  const pages = ['index.html', 'about/index.html', 'contact/index.html', 'experience/index.html', 'work/index.html', 'open-source/index.html', 'writing/index.html', 'lab/index.html', '404.html', 'resume/index.html'];
  for (const line of lines) {
    const needle = line.replace(/'/g, '&#39;');
    assert.ok(!resume.includes(line) && !resume.includes(needle), `résumé must stay humour-free: ${line}`);
    for (const path of pages) {
      const head = read(path).match(/<head>[\s\S]*?<\/head>/)?.[0] ?? '';
      assert.ok(!head.includes(line), `${path} head must stay humour-free`);
    }
  }
  assert.ok(!/<h1[^>]*>[^<]*(?:deprecated|circle back|off and on)/i.test(read('index.html')));

  // Rendered where intended.
  assert.match(read('404.html'), /no migration guide/);
  assert.match(read('contact/index.html'), /only circle back if you ask/);
  assert.match(read('about/index.html'), /meetings that could have been a design doc/);

  // Browser scripts cannot import this module cheaply, so they carry copies that must match.
  assert.ok(read('assets/js/palette.js').includes(humour.paletteEmpty));
  assert.ok(read('assets/js/main.js').includes(humour.console));

  // Nothing about people or employers, nothing edgy.
  for (const line of lines) assert.doesNotMatch(line, /\b(?:target|aci|manager|boss|colleague|recruiter|hr|salary|fired|damn|hell|sucks)\b/i, line);
});

test('the résumé states team scope and keeps only evidence-bearing, current content', () => {
  const resume = read('resume/index.html');
  assert.match(resume, /Lead a team of 3–5 engineers and have mentored about 10–15 engineers/);
  assert.match(resume, /across 8\+ downstream systems, at a peak of roughly 100 operations per second/);
  assert.match(resume, /Owned production incident triage and root-cause analysis for Bank of Montreal/);
  assert.doesNotMatch(resume, /Think-a-thon|Ideas in Action/, 'unverifiable internal awards stay off the résumé');
  assert.doesNotMatch(resume, /CGPA/, 'GPA is omitted from the résumé at 8+ years');
  assert.match(read('experience/index.html'), /Think-a-thon winner/, 'the awards remain, labelled, on the experience page');
  assert.match(read('about/index.html'), /lead a team of 3–5 engineers/);
  assert.match(read('index.html'), /Leads a team of 3–5 engineers/);
});

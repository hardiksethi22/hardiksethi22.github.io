import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { resumeSourceHash, RESUME_PDF, RESUME_HASH_FILE } from '../../scripts/lib/resume-hash.mjs';
import { phoneRules } from '../../scripts/lib/privacy-rules.mjs';
import { readResumePhone, phoneHref, PHONE_FILE } from '../../scripts/lib/resume-phone.mjs';
import { site } from '../../content/site.mjs';
import { credentialGroups } from '../../content/credentials.mjs';

const read = (path) => readFileSync(new URL(`../../${path}`, import.meta.url), 'utf8');
// Visible text of a built page: bold metrics add <strong> tags that would otherwise split phrases.
const text = (path) => read(path).replace(/<[^>]+>/g, '').replace(/&#39;/g, "'").replace(/&amp;/g, '&').replace(/\s+/g, ' ');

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

test('the résumé PDF phone number is read from an untracked file or the environment and must be well formed', () => {
  const root = mkdtempSync(join(tmpdir(), 'resume-phone-'));
  try {
    assert.throws(() => readResumePhone({ root, env: {} }), /No phone number/);
    writeFileSync(join(root, PHONE_FILE), '+1-5550100123\n');
    assert.equal(readResumePhone({ root, env: {} }), '+1-5550100123');
    assert.equal(readResumePhone({ root, env: { RESUME_PHONE: '+44 7700900123' } }), '+44 7700900123', 'the environment wins over the file');
    assert.throws(() => readResumePhone({ root, env: { RESUME_PHONE: '5550100123' } }), /country code/);
    assert.equal(phoneHref('+44 7700-900123'), 'tel:+447700900123');
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
  assert.match(read('.gitignore'), /^\.resume-phone$/m, 'the phone file must never be committed');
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

test('the résumé reads linearly: two contact lines, education beside its own content, and a print button shown by CSS not script', () => {
  const page = read('resume/index.html');
  const lines = page.match(/<div class="resume-contact">([\s\S]*?)<\/div>/)[1].match(/<p>[\s\S]*?<\/p>/g);
  assert.equal(lines.length, 2, 'location and email on one line, profile links on the next');
  assert.equal(lines[1].match(/<a /g).length, 3, 'site, GitHub and LinkedIn share the second line');
  assert.match(text('resume/index.html'), /Education & Certifications Vellore Institute of Technology · Bachelor of Technology, Information Technology 2014 – 2018 Certifications and selected courses:/);
  assert.match(page, /<button type="button" class="btn btn-outline" data-print>/, 'a hidden button revealed by script shifts the layout on load');
  assert.match(text('index.html'), /For \d+\+ years I have applied them/);
  assert.ok(text('index.html').includes(`Based in ${site.location} · ${site.timezone} ·`), 'the time zone is not nested inside parentheses');
  assert.doesNotMatch(read('index.html'), />Read more</, 'link text describes its destination');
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
  assert.match(page, /supporting <strong class="metric">99\.9%<\/strong> uptime in that production context\.<\/li>/);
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
  assert.match(text('index.html'), /Backend · Distributed systems · Reliability/);
  assert.match(home, /Applied in/);
  assert.match(home, /in any domain/);
  const resume = read('resume/index.html');
  for (const keyword of ['identity', 'cybersecurity', 'payments', 'Temporal', 'Kafka']) {
    assert.match(resume, new RegExp(keyword, 'i'), `résumé keeps ${keyword} for ATS matching`);
  }
});

test('the home page stays a short summary that links to the pages holding the detail', () => {
  const main = read('index.html').match(/<main[\s\S]*?<\/main>/)[0].replace(/<(script|style)[\s\S]*?<\/\1>/g, '');
  const words = main.replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length;
  assert.ok(words <= 1000, `the home page has ${words} words; keep the detail on the subpages`);
  for (const href of ['./experience/', './work/mcp-hub/', './open-source/']) assert.ok(main.includes(`href="${href}`), `home links to ${href}`);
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
  assert.match(text('resume/index.html'), /Lead 3–5 engineers, have mentored about 10–15, and own architecture and code reviews/);
  assert.match(text('resume/index.html'), /replaced legacy CA identity software for 300K\+ employees and store team members.*across 8\+ downstream systems, load-tested at 30–45 workflows per second/);
  assert.match(resume, /Owned production incident triage and root-cause analysis for Bank of Montreal/);
  assert.doesNotMatch(resume, /Think-a-thon|Ideas in Action/, 'unverifiable internal awards stay off the résumé');
  assert.doesNotMatch(resume, /CGPA/, 'GPA is omitted from the résumé at 8+ years');
  assert.match(read('experience/index.html'), /Think-a-thon winner/, 'the awards remain, labelled, on the experience page');
  assert.match(text('about/index.html'), /lead a team of 3–5 engineers/);
  assert.match(text('index.html'), /Leads a team of 3–5 engineers/);
});

test('the résumé keeps design work labelled as design, benchmarks traceable and the dated certification last', () => {
  const page = read('resume/index.html');
  const resume = text('resume/index.html');
  assert.doesNotMatch(resume, /SCIM 2\.0 connector framework/, 'the design-only SCIM framework is left off the résumé');
  assert.match(text('experience/index.html'), /Authored the architecture and implementation plan for a configuration-driven SCIM 2\.0 connector framework/, 'unshipped design work stays labelled as design on the experience page');
  assert.match(resume, /benchmarked in demo mode \(up to 25 synthetic hosts\)/, 'Porchlight figures stay scoped to the demo benchmarks');
  for (const figure of ['80–134 MB', 'p95 of 7 ms or less']) assert.ok(text('work/porchlight/index.html').includes(figure), `the Porchlight case study backs the résumé figure ${figure}`);
  assert.match(resume, /Manage Kubernetes in Google Cloud, Google Cloud \(Dec 2024\); Oracle Certified Associate/, 'the Java SE 8 certification comes after the current courses');
  assert.ok(!page.includes('<strong>Oracle Certified'), 'the dated certification is not emphasised');
});

test('figures the evidence does not support are not published', () => {
  const pages = ['index.html', 'about/index.html', 'experience/index.html', 'resume/index.html', 'contact/index.html', 'work/index.html', 'work/mcp-hub/index.html'];
  for (const path of pages) {
    const page = text(path);
    assert.doesNotMatch(page, /100\+? operations per second|100\+? ops\/s|100K\+ (?:rogue |security )?events|events (?:per|a) day/i, `${path} must not repeat the unverified throughput or event-volume claims`);
  }
  assert.match(text('experience/index.html'), /30–45 provisioning workflows per second in load tests/i);
  assert.match(text('experience/index.html'), /up to 100K access records per run/i);
});

test('key metrics are bold on the résumé, the homepage and the experience page', () => {
  const bold = (path, ...values) => {
    const page = read(path);
    for (const value of values) assert.ok(page.includes(`<strong class="metric">${value}</strong>`), `${path} should bold ${value}`);
  };
  bold('resume/index.html', '8+', '300K+', '30–45', '99.9%', '3–5', '10–15', '100K');
  bold('index.html', '3–5');
  bold('experience/index.html', '300K+', '30–45', '3–5', '10–15', '100K', '99.9%');
  bold('open-source/index.html', '+2,520 / −842');
});

test('no bold marker leaks into built HTML or the search index', () => {
  const pages = ['index.html', 'experience/index.html', 'work/index.html', 'work/mcp-hub/index.html', 'work/porchlight/index.html', 'work/mcp-label/index.html', 'open-source/index.html', 'lab/index.html', 'writing/index.html', 'about/index.html', 'resume/index.html', 'contact/index.html', '404.html'];
  for (const path of pages) assert.ok(!read(path).includes('**'), `${path} contains a literal **`);
  assert.ok(!read('assets/data/search.json').includes('**'), 'search.json contains a literal **');
});

test('AI and MCP work is visible to recruiters across the site and on the résumé', () => {
  const resume = text('resume/index.html');
  assert.match(resume, /Primary author of MCP Hub/);
  assert.match(resume, /Began as a hackathon project and kept earning positive feedback from many teams afterwards/, 'MCP Hub reception is stated qualitatively on the résumé');
  assert.match(resume, /prototype Kotlin and Spring AI MCP server/);
  assert.match(resume, /Model Context Protocol \(MCP\)/, 'the full term appears alongside the acronym for ATS matching');
  assert.match(resume, /AI and agentic tooling/);
  assert.match(text('index.html'), /MCP servers and AI tooling, built for real systems/);
  assert.match(text('experience/index.html'), /MCP Hub/);
  assert.match(text('about/index.html'), /MCP Hub/);
  assert.match(read('index.html'), /href="\.\/work\/mcp-hub\/"/);
  assert.doesNotMatch(text('lab/index.html'), /exploration, not production experience/);
});

test('the MCP Hub case study stays conceptual: no internal figures, hostnames or unverified claims', () => {
  const page = text('work/mcp-hub/index.html');
  assert.match(page, /Internal to Target/);
  assert.match(page, /primary author/i);
  assert.match(page, /began as a hackathon project and kept earning positive feedback from many teams/);
  assert.match(page, /qualitative and self-reported/, 'reception is labelled as qualitative, not a usage figure');
  assert.doesNotMatch(page, /\b\d{3,}\s+(?:repositories|repos|tools|servers|commits)\b/i, 'no internal catalogue or commit counts');
  assert.doesNotMatch(page, /days to minutes|\d+\s+(?:teams|users|engineers)\s+(?:use|adopt)|\.target\.com/i, 'no invented outcomes or internal hostnames');
  const ld = JSON.parse(read('work/mcp-hub/index.html').match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
  const node = Array.isArray(ld) ? ld.find((n) => n['@type'] === 'TechArticle') : ld;
  assert.equal(node?.['@type'], 'TechArticle', 'internal work is not marked up as public source code');
});

// Publication guard: fails when generated or source files contain material that
// must never be published (contact numbers, internal names, private network
// details, secrets, third-party trackers).
//   node scripts/privacy-scan.mjs
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, extname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { site } from '../content/site.mjs';
import { phoneRules } from './lib/privacy-rules.mjs';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const SKIP_DIRS = new Set(['node_modules', '.git', 'test-results', 'playwright-report', 'tests', '.idea', '.impeccable']);
const SKIP_FILES = new Set(['package-lock.json', 'scripts/privacy-scan.mjs']);
const TEXT = new Set(['.html', '.css', '.js', '.mjs', '.json', '.md', '.xml', '.txt', '.svg', '.yml', '.yaml']);

const ALLOWED_IPS = new Set(['127.0.0.1', '0.0.0.0']);
const ALLOWED_EMAILS = new Set([site.email.toLowerCase(), 'noreply@github.com', 'users.noreply.github.com']);

const rules = [
  ...phoneRules,
  // "MCP Hub" is named on purpose (described conceptually, with no internal figures); other internal names stay blocked.
  { name: 'Target-internal system name', pattern: /\b(?:SAFER|NIDA)\b/g },
  { name: 'Target internal host or wiki', pattern: /\b(?:confluence|jira|git|bullseye)[\w.-]*\.target\.com\b|\.tgt\b/gi },
  { name: 'private homelab repository', pattern: /homelab-toolkit/gi },
  { name: 'Tailscale MagicDNS hostname', pattern: /\b[\w-]+\.[\w-]+\.ts\.net\b/gi },
  { name: 'private key material', pattern: /-----BEGIN [A-Z ]*PRIVATE KEY-----/g },
  { name: 'access token', pattern: /\b(?:ghp|gho|ghs|github_pat)_[A-Za-z0-9_]{20,}|AKIA[0-9A-Z]{16}|xox[baprs]-[A-Za-z0-9-]{10,}/g },
  { name: 'analytics or tracker', pattern: /google-analytics|googletagmanager|gtag\(|plausible\.io|segment\.com|hotjar|fbq\(|komarev|capsule-render|readme-typing-svg|mixpanel/gi },
];

function* walk(dir) {
  for (const name of readdirSync(dir)) {
    if (SKIP_DIRS.has(name)) continue;
    const full = join(dir, name);
    if (statSync(full).isDirectory()) yield* walk(full);
    else yield full;
  }
}

const findings = [];
const report = (file, line, rule, text) => findings.push({ file, line, rule, text: text.trim().slice(0, 100) });

for (const file of walk(ROOT)) {
  const rel = relative(ROOT, file);
  if (SKIP_FILES.has(rel) || !TEXT.has(extname(file))) continue;
  const lines = readFileSync(file, 'utf8').split('\n');
  lines.forEach((text, index) => {
    for (const rule of rules) {
      if ([...text.matchAll(rule.pattern)].length) report(rel, index + 1, rule.name, text);
    }
    for (const [ip] of text.matchAll(/(?<![\d.])(?:\d{1,3}\.){3}\d{1,3}(?![\d.])/g)) {
      if (!ALLOWED_IPS.has(ip)) report(rel, index + 1, 'IP address', text);
    }
    for (const [email] of text.matchAll(/[\w.+-]+@[\w-]+(?:\.[\w-]+)+/g)) {
      if (!ALLOWED_EMAILS.has(email.toLowerCase()) && ![...ALLOWED_EMAILS].some((a) => email.toLowerCase().endsWith(a))) {
        report(rel, index + 1, `unapproved email ${email}`, text);
      }
    }
  });
}

// Generated pages must not load anything from another origin.
for (const file of walk(ROOT)) {
  if (extname(file) !== '.html') continue;
  const source = readFileSync(file, 'utf8');
  const rel = relative(ROOT, file);
  for (const match of source.matchAll(/<(script|link|img|iframe|source|video|audio)\b[^>]*\b(?:src|href)="(https?:)?\/\/[^"]+"[^>]*>/gi)) {
    const tag = match[0];
    const loads = /^<(script|img|iframe|source|video|audio)\b/i.test(tag) || /rel="(stylesheet|preload|prefetch|modulepreload|icon)"/i.test(tag);
    if (loads) report(rel, 0, 'external resource loaded by the page', tag);
  }
}

if (findings.length) {
  console.error(`Privacy scan found ${findings.length} problem(s):`);
  for (const f of findings) console.error(`  ${f.file}:${f.line}  [${f.rule}]  ${f.text}`);
  process.exit(1);
}
console.log('Privacy scan passed: no contact numbers, internal names, private network details, secrets or trackers found.');

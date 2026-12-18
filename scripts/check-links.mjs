// Checks the generated site without a browser:
//  - internal links, assets and #anchors resolve
//  - ids are unique and ARIA id references resolve
//  - external links use https; target=_blank always has rel=noopener
//   node scripts/check-links.mjs
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const SKIP = new Set(['node_modules', '.git', 'tests', 'test-results', 'playwright-report', 'templates', 'content', 'scripts']);

function* htmlFiles(dir) {
  for (const name of readdirSync(dir)) {
    if (SKIP.has(name)) continue;
    const full = join(dir, name);
    if (statSync(full).isDirectory()) yield* htmlFiles(full);
    else if (name.endsWith('.html')) yield full;
  }
}

const pages = new Map();
for (const file of htmlFiles(ROOT)) {
  const urlPath = '/' + relative(ROOT, file).replace(/index\.html$/, '');
  const source = readFileSync(file, 'utf8');
  const ids = [...source.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
  pages.set(urlPath, { file: relative(ROOT, file), source, ids: new Set(ids), idList: ids });
}

const problems = [];
const fail = (page, message) => problems.push(`${page.file}: ${message}`);

function resolveTarget(fromPath, href) {
  const [pathPart, hash = ''] = href.split('#');
  const base = pathPart.startsWith('/') ? pathPart : new URL(pathPart || '.', `http://x${fromPath}`).pathname;
  return { path: pathPart === '' ? fromPath : base, hash };
}

for (const [urlPath, page] of pages) {
  const { source } = page;

  const seen = new Set();
  for (const id of page.idList) {
    if (seen.has(id)) fail(page, `duplicate id "${id}"`);
    seen.add(id);
  }

  for (const match of source.matchAll(/\s(?:aria-labelledby|aria-describedby|aria-controls|for)="([^"]+)"/g)) {
    for (const ref of match[1].split(/\s+/)) {
      if (!page.ids.has(ref)) fail(page, `ARIA/for reference to missing id "${ref}"`);
    }
  }

  for (const match of source.matchAll(/<a\b[^>]*>/g)) {
    const tag = match[0];
    if (/target="_blank"/.test(tag) && !/rel="[^"]*noopener/.test(tag)) fail(page, `target=_blank without rel=noopener: ${tag.slice(0, 80)}`);
  }

  for (const match of source.matchAll(/\s(?:href|src)="([^"]*)"/g)) {
    const href = match[1];
    if (!href || href.startsWith('mailto:') || href.startsWith('tel:') || href.startsWith('data:') || href === '#') continue;
    if (/^http:\/\//i.test(href)) {
      fail(page, `insecure http link ${href}`);
      continue;
    }
    if (/^https:\/\//i.test(href)) continue;
    const { path, hash } = resolveTarget(urlPath, href);
    const isAsset = /\.[a-z0-9]+$/i.test(path) && !path.endsWith('.html');
    if (isAsset) {
      if (!existsSync(join(ROOT, path))) fail(page, `missing asset ${href}`);
      continue;
    }
    const target = pages.get(path.endsWith('/') || path.endsWith('.html') ? path.replace(/index\.html$/, '') : `${path}/`);
    if (!target) {
      fail(page, `broken link ${href}`);
      continue;
    }
    if (hash && !target.ids.has(hash)) fail(page, `missing anchor ${href}`);
  }
}

if (problems.length) {
  console.error(`Link check found ${problems.length} problem(s):`);
  for (const problem of problems) console.error(`  ${problem}`);
  process.exit(1);
}
console.log(`Link check passed across ${pages.size} pages.`);

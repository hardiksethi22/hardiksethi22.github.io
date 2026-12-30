// Static site generator. Reads content/ and templates/, writes HTML into the
// repository root so GitHub Pages can serve it with no build step.
//   node scripts/build.mjs

import { mkdirSync, writeFileSync, rmSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { site, nav, yearsOfExperience } from '../content/site.mjs';
import { projects } from '../content/projects.mjs';
import { upstreams } from '../content/opensource.mjs';
import { allArticles } from '../content/articles.mjs';
import { plain, toString } from './lib/html.mjs';
import { layout } from '../templates/layout.mjs';
import { homePage } from '../templates/home.mjs';
import { experiencePage, workPage, caseStudyPage, openSourcePage, labPage } from '../templates/pages.mjs';
import { writingIndexPage, articlePage } from '../templates/writing.mjs';
import { aboutPage, resumePage, contactPage, notFoundPage } from '../templates/profile.mjs';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const GENERATED_DIRS = ['experience', 'work', 'open-source', 'lab', 'writing', 'about', 'resume', 'contact'];

export function collectPages() {
  const pages = [
    homePage(),
    experiencePage(),
    workPage(),
    caseStudyPage('mcp-hub'),
    caseStudyPage('porchlight'),
    caseStudyPage('mcp-label'),
    openSourcePage(),
    labPage(),
    writingIndexPage(),
    ...allArticles().filter((a) => a.kind === 'local').map(articlePage),
    aboutPage(),
    resumePage(),
    contactPage(),
    notFoundPage(),
  ];
  return pages;
}

export function outputPath(urlPath) {
  if (urlPath.endsWith('.html')) return urlPath.slice(1);
  return `${urlPath.slice(1)}index.html`;
}

export function searchIndex() {
  const entries = [];
  const add = (group, title, url, desc, keywords = '', external = false) =>
    entries.push({ group, title: plain(title), url, desc: plain(desc), keywords, ...(external ? { external: true } : {}) });

  add('Pages', 'Home', '/', site.tagline, 'overview start');
  add('Pages', 'Experience', '/experience/', 'Target and ACI Worldwide, with case studies', 'career jobs identity payments');
  add('Pages', 'Selected work', '/work/', 'Independent engineering projects', 'projects portfolio');
  add('Pages', 'Open source', '/open-source/', 'Merged contributions with pull request links', 'pull requests oss twindesk vega scim');
  add('Pages', 'Engineering lab', '/lab/', 'Abstracted homelab architecture', 'homelab infrastructure network topology');
  add('Pages', 'Writing', '/writing/', 'Articles on systems, trade-offs and AI tooling', 'articles blog posts');
  add('Pages', 'About', '/about/', 'Background, capabilities, credentials and recognition', 'bio skills certifications');
  add('Pages', 'Resume', '/resume/', 'Plain, printable resume', 'resume cv pdf print');
  add('Pages', 'Contact', '/contact/', 'Email, LinkedIn and GitHub', 'email hire reach');

  add('Experience', 'Identity lifecycle case study (Target)', '/experience/#target', 'Engineering reliable identity lifecycle systems at enterprise scale', 'temporal kafka provisioning iam');
  add('Experience', 'MCP and AI tooling at Target', '/work/mcp-hub/', 'MCP Hub and an identity-operations MCP server prototype', 'mcp model context protocol ai agents spring ai kotlin developer portal');
  add('Experience', 'Payments case study (ACI Worldwide)', '/experience/#aci', 'Building and operating real-time payment infrastructure', 'iso 20022 zelle gateway');

  for (const key of ['mcp-hub', 'porchlight', 'mcp-label']) {
    const p = projects[key];
    add('Work', p.name, `/work/${p.slug}/`, p.headline, p.stack.join(' '));
  }
  for (const key of ['tailmesh', 'tslinks', 'tagtrail', 'storage-compass', 'ai-photo-selector']) {
    const p = projects[key];
    add('Work', p.name, `/work/#${p.slug}`, p.headline, p.stack.join(' '));
  }
  for (const up of upstreams) {
    add('Open source', `${up.name} contributions`, `/open-source/#${up.id}`, `${up.contributions.length} merged pull requests`, `${up.repo} pull request`);
  }
  for (const a of allArticles()) {
    if (a.kind === 'local') add('Writing', a.title, `/writing/${a.slug}/`, a.summary, a.tags.join(' '));
    else add('Writing', a.title, a.url ?? '/writing/', a.summary, a.tags.join(' '), Boolean(a.url));
  }
  add('Links', 'Email', `mailto:${site.email}`, site.email, 'contact write', true);
  add('Links', 'GitHub profile', site.links.github, 'github.com/hardiksethi22', 'code repositories', true);
  add('Links', 'LinkedIn profile', site.links.linkedin, 'linkedin.com/in/hardiksethi22', 'social', true);
  add('Links', 'npm: @mcp-label/cli', site.links.npmMcpLabel, 'Published package', 'package', true);
  add('Links', 'Porchlight live demo', projects['porchlight'].demo, 'Interactive demo, synthetic data', 'demo', true);
  add('Links', 'tailmesh live demo', projects['tailmesh'].demo, 'Interactive demo, synthetic tailnet data', 'demo go tailscale acl', true);
  add('Links', 'tslinks live demo', projects['tslinks'].demo, 'Interactive browser demo', 'demo go tsnet golink', true);
  return entries;
}

export function buildSite({ root = ROOT } = {}) {
  const written = [];
  const write = (relative, content) => {
    const full = join(root, relative);
    mkdirSync(dirname(full), { recursive: true });
    writeFileSync(full, content);
    written.push(relative);
  };

  for (const dir of GENERATED_DIRS) rmSync(join(root, dir), { recursive: true, force: true });

  const pages = collectPages();
  for (const page of pages) write(outputPath(page.path), toString(layout(page)));

  const urls = pages.filter((p) => p.robots !== 'noindex').map((p) => `${site.url}${p.path}`);
  write(
    'sitemap.xml',
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${u}</loc></url>`).join('\n')}\n</urlset>\n`,
  );
  write('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${site.url}/sitemap.xml\n`);
  write('.nojekyll', '');
  write('assets/data/search.json', `${JSON.stringify(searchIndex())}\n`);
  return { pages, written };
}

const isMain = process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1];
if (isMain) {
  const { pages } = buildSite();
  console.log(`Built ${pages.length} pages. Experience: ${yearsOfExperience()}+ years. Nav: ${nav.map((n) => n.label).join(', ')}.`);
  if (!existsSync(join(ROOT, 'assets/css/site.css'))) console.warn('Note: assets/css/site.css is missing.');
}

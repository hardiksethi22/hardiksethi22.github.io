import { createHash } from 'node:crypto';
import { html, raw, esc, plain, toString } from '../scripts/lib/html.mjs';
import { site, nav, footerNav } from '../content/site.mjs';
import { icon } from './components.mjs';

// Runs before first paint so the saved or system theme never flashes. Browsers block
// ES modules on file://, so that case keeps the no-JavaScript layout.
export const THEME_INIT = `(function(){var d=document.documentElement;if(location.protocol!=='file:')d.classList.add('js');var t=null;try{t=localStorage.getItem('theme')}catch(e){}if(t!=='light'&&t!=='dark'){t=window.matchMedia&&window.matchMedia('(prefers-color-scheme: light)').matches?'light':'dark'}d.setAttribute('data-theme',t)})();`;

const themeHash = `sha256-${createHash('sha256').update(THEME_INIT).digest('base64')}`;

const CSP = [
  "default-src 'self'",
  `script-src 'self' '${themeHash}'`,
  "style-src 'self'",
  "img-src 'self' data:",
  "font-src 'self'",
  "connect-src 'self'",
  "object-src 'none'",
  "base-uri 'none'",
  "form-action 'none'",
].join('; ');

const absolute = (path) => `${site.url}${path}`;

function isCurrent(href, currentPath) {
  if (href === '/') return currentPath === '/';
  return currentPath === href || currentPath.startsWith(href);
}

function header(currentPath) {
  const links = nav.map((item) => {
    const current = isCurrent(item.href, currentPath);
    return html`<li><a class="nav-link" href="${item.href}"${raw(current ? ' aria-current="page"' : '')}>${item.label}</a></li>`;
  });
  const resumeCurrent = currentPath.startsWith('/resume/');
  return html`<header class="site-header">
    <div class="container header-inner">
      <a class="wordmark" href="/" aria-label="${site.name}, home">
        <img src="/assets/images/favicon.svg" alt="" width="28" height="28">
        <span class="wordmark-name">${site.name}</span>
      </a>
      <nav class="primary-nav" id="primary-nav" aria-label="Primary">
        <ul>
          ${links}
          <li class="nav-resume"><a class="btn btn-outline btn-sm" href="/resume/"${raw(resumeCurrent ? ' aria-current="page"' : '')}>Resume</a></li>
        </ul>
      </nav>
      <div class="header-actions">
        <button type="button" class="icon-btn palette-trigger" data-palette-open aria-keyshortcuts="Control+K Meta+K">
          ${icon('search')}<span class="visually-hidden">Open command menu</span> <kbd class="kbd" data-kbd>Ctrl K</kbd>
        </button>
        <button type="button" class="icon-btn theme-toggle" data-theme-toggle aria-label="Switch theme">
          <span class="theme-icon theme-icon-sun">${icon('sun')}</span><span class="theme-icon theme-icon-moon">${icon('moon')}</span>
        </button>
        <button type="button" class="icon-btn nav-toggle" data-nav-toggle aria-expanded="false" aria-controls="primary-nav" aria-label="Open menu">
          <span class="nav-toggle-open">${icon('menu')}</span><span class="nav-toggle-close">${icon('close')}</span>
        </button>
      </div>
    </div>
  </header>`;
}

function footer() {
  return html`<footer class="site-footer">
    <div class="container footer-grid">
      <div class="footer-about">
        <p class="footer-name">${site.name}</p>
        <p>${site.title}. ${site.specialization}.</p>
        <p class="footer-small">Views are my own and do not represent my employer.</p>
      </div>
      <nav aria-label="Site">
        <h2 class="footer-heading">Explore</h2>
        <ul>
          ${nav.map((item) => html`<li><a href="${item.href}">${item.label}</a></li>`)}
          ${footerNav.map((item) => html`<li><a href="${item.href}">${item.label}</a></li>`)}
        </ul>
      </nav>
      <nav aria-label="Elsewhere">
        <h2 class="footer-heading">Elsewhere</h2>
        <ul>
          <li><a href="${site.links.github}" target="_blank" rel="noopener noreferrer">GitHub<span class="visually-hidden"> (opens in a new tab)</span></a></li>
          <li><a href="${site.links.linkedin}" target="_blank" rel="noopener noreferrer">LinkedIn<span class="visually-hidden"> (opens in a new tab)</span></a></li>
          <li><a href="${site.links.npmMcpLabel}" target="_blank" rel="noopener noreferrer">npm: @mcp-label/cli<span class="visually-hidden"> (opens in a new tab)</span></a></li>
          <li><a href="mailto:${site.email}">Email</a></li>
        </ul>
      </nav>
    </div>
    <div class="container">
      <div class="footer-base">
        <p>Plain HTML, CSS and a little JavaScript. No analytics, cookies or trackers.</p>
        <p><a href="https://github.com/hardiksethi22/hardiksethi22.github.io" target="_blank" rel="noopener noreferrer">Source<span class="visually-hidden"> (opens in a new tab)</span></a></p>
      </div>
    </div>
  </footer>`;
}

// Rewrites root-relative href/src values to document-relative ones so the pages
// work under any base path (IDE preview servers, sub-path hosting). The 404 page
// is served at arbitrary depths by GitHub Pages, so it keeps root-relative URLs.
export function relativizeUrls(markup, path) {
  if (path === '/404.html') return markup;
  const depth = path.split('/').filter(Boolean).length - (path.endsWith('/') ? 0 : 1);
  const prefix = depth <= 0 ? './' : '../'.repeat(depth);
  return markup.replace(/(\s(?:href|src))="\/(?!\/)([^"]*)"/g, (_, attr, rest) => `${attr}="${prefix}${rest}"`);
}

export function layout(page) {
  const { path, body, jsonld = [], modules = [], bodyClass = '', ogImage = '/assets/og/default.png', robots, type = 'website' } = page;
  // Meta tags cannot hold markup, so any **bold** marker in a title or description is stripped.
  const title = plain(page.title);
  const description = plain(page.description);
  const fullTitle = title === site.name ? `${site.name} · ${site.title}` : `${title} · ${site.name}`;
  const url = absolute(path);
  const ld = (Array.isArray(jsonld) ? jsonld : [jsonld]).filter(Boolean);
  const scripts = ['/assets/js/main.js', ...modules];

  const document = html`<!doctype html>
<html lang="en" data-theme="light">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${fullTitle}</title>
  <meta name="description" content="${description}">
  <link rel="canonical" href="${url}">
  ${robots ? html`<meta name="robots" content="${robots}">` : ''}
  <meta name="color-scheme" content="light dark">
  <meta name="theme-color" media="(prefers-color-scheme: light)" content="#f4f4f0">
  <meta name="theme-color" media="(prefers-color-scheme: dark)" content="#111315">
  <meta http-equiv="Content-Security-Policy" content="${CSP}">
  <meta name="referrer" content="strict-origin-when-cross-origin">
  <meta property="og:site_name" content="${site.name}">
  <meta property="og:type" content="${type}">
  <meta property="og:title" content="${fullTitle}">
  <meta property="og:description" content="${description}">
  <meta property="og:url" content="${url}">
  <meta property="og:image" content="${absolute(ogImage)}">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="${site.name}, ${site.title}">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="icon" href="/assets/images/favicon.svg" type="image/svg+xml">
  <link rel="preload" href="/assets/fonts/archivo-latin.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="preload" href="/assets/fonts/inter-latin.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="/assets/css/site.css">
  <script>${raw(THEME_INIT)}</script>
  ${ld.map((data) => raw(`<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`))}
</head>
<body class="${bodyClass}">
  <a class="skip-link" href="#main">Skip to content</a>
  ${header(path)}
  <main id="main" tabindex="-1">
${body}
  </main>
  ${footer()}
  ${scripts.map((src) => raw(`<script type="module" src="${esc(src)}"></script>`))}
</body>
</html>
`;
  return raw(relativizeUrls(toString(document), path));
}

export { absolute };

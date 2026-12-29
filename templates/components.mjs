import { html, raw, rich } from '../scripts/lib/html.mjs';
import { site, yearsOfExperience } from '../content/site.mjs';

// Icon paths follow the Lucide set (ISC license).
const ICONS = {
  arrow: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
  external: '<path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
  github:
    '<path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/>',
  linkedin:
    '<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/>',
  mail: '<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>',
  moon: '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',
  search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
  menu: '<line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/>',
  close: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
  copy: '<rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  print:
    '<path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><path d="M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6"/><rect x="6" y="14" width="12" height="8" rx="1"/>',
  download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/><path d="M12 15V3"/>',
  package:
    '<path d="m7.5 4.27 9 5.15"/><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/>',
};

export function icon(name, { size = 18 } = {}) {
  return raw(
    `<svg class="icon" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${ICONS[name]}</svg>`,
  );
}

export function ext(href, children, { className = '', label } = {}) {
  const cls = className ? ` class="${className}"` : '';
  const aria = label ? html` aria-label="${label}"` : '';
  return html`<a${raw(cls)} href="${href}" target="_blank" rel="noopener noreferrer"${aria}>${children}<span class="visually-hidden"> (opens in a new tab)</span></a>`;
}

export function link(href, children, className = '') {
  const cls = className ? ` class="${className}"` : '';
  return html`<a${raw(cls)} href="${href}">${children}</a>`;
}

// Small geometric pinout/datum mark for section headers (never emoji).
export function specMark() {
  return raw('<svg class="spec-mark" width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true" focusable="false"><rect x="1" y="1" width="10" height="10" stroke="currentColor" stroke-width="1.5"/><rect x="4" y="4" width="4" height="4" fill="currentColor"/></svg>');
}

export function sectionHead({ eyebrow, title, lede, id, level = 2, action }) {
  const tag = `h${level}`;
  const heading = raw(`<${tag} class="section-title"${id ? ` id="${id}"` : ''}>`);
  const close = raw(`</${tag}>`);
  return html`<header class="section-head">
    ${eyebrow || action ? html`<div class="section-rail">
      ${eyebrow ? html`<span class="ref-tag">${specMark()}<span>${eyebrow}</span></span>` : html`<span></span>`}
      ${action ? html`<div class="section-head-action">${action}</div>` : ''}
    </div>` : ''}
    <div class="section-head-text">
      ${heading}${title}${close}
      ${lede ? html`<p class="lede">${lede}</p>` : ''}
    </div>
  </header>`;
}

export function tags(items, { label = 'Technologies' } = {}) {
  return html`<ul class="tags" aria-label="${label}">${items.map((item) => html`<li>${item}</li>`)}</ul>`;
}

// "A · B · C" as parts that wrap whole; CSS clips a separator that would start a line.
export function dotted(value) {
  const parts = String(value).split(' · ');
  if (parts.length < 2) return rich(value);
  return html`<span class="dotted">${parts.map((part, i) => html`<span>${i ? html`<span class="dot" aria-hidden="true">·</span> ` : ''}${rich(part)}</span> `)}</span>`;
}

export function basisBadge(basis) {
  return html`<span class="basis" title="Not independently verified">${basis}</span>`;
}

export function flowDiagram({ id, title, nodes, alt, note }) {
  return html`<figure class="diagram diagram-flow" aria-labelledby="${id}-title">
    <figcaption id="${id}-title" class="diagram-title">
      <span class="badge-illustrative">Illustrative</span> ${title}
    </figcaption>
    <p class="visually-hidden">${alt}</p>
    <ol class="flow" aria-hidden="false">
      ${nodes.map((node, index) => html`<li class="flow-step"><span class="flow-index" aria-hidden="true">${String(index + 1).padStart(2, '0')}</span><span class="flow-name">${node}</span></li>`)}
    </ol>
    ${note ? html`<p class="diagram-note">${note}</p>` : ''}
  </figure>`;
}

export function laneDiagram({ id, title, lanes, links, note }) {
  const items = [];
  lanes.forEach((lane, index) => {
    items.push(html`<li class="lane">
      <p class="lane-label">${lane.label}</p>
      ${lane.sub ? html`<p class="lane-sub">${lane.sub}</p>` : ''}
      <ul class="lane-boxes">${lane.boxes.map((box) => html`<li><strong>${box.title}</strong><span>${box.sub}</span></li>`)}</ul>
    </li>`);
    if (index < lanes.length - 1) {
      items.push(html`<li class="lane-link"><span class="lane-link-text">${links[index]}</span><span class="lane-arrow" aria-hidden="true"></span></li>`);
    }
  });
  return html`<figure class="diagram diagram-lanes" aria-labelledby="${id}-title">
    <figcaption id="${id}-title" class="diagram-title">${title}</figcaption>
    <ol class="lanes">${items}</ol>
    ${note ? html`<p class="diagram-note">${note}</p>` : ''}
  </figure>`;
}

export function formatDate(iso, { month = 'short' } = {}) {
  const date = new Date(`${iso}T00:00:00Z`);
  return date.toLocaleDateString('en-US', { month, day: 'numeric', year: 'numeric', timeZone: 'UTC' });
}

export function copyEmail(email) {
  return html`<button type="button" class="btn btn-ghost" data-copy="${email}" data-copy-label="Copy email address">
    ${icon('copy')}<span data-copy-text>Copy email</span>
  </button>`;
}

// The build-time number is a fallback; main.js recomputes it from data-since.
export function yearsSpan() {
  const { year, month } = site.careerStart;
  return html`<span data-years data-since="${year}-${String(month).padStart(2, '0')}">${yearsOfExperience()}</span>+`;
}

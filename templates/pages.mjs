import { html, raw, rich } from '../scripts/lib/html.mjs';
import { site, yearsOfExperience } from '../content/site.mjs';
import { experience, education, caseStudies } from '../content/experience.mjs';
import { projects, tierLabels } from '../content/projects.mjs';
import { upstreams, ossNote, ownRepos } from '../content/opensource.mjs';
import { lab, topology, labExperiments } from '../content/lab.mjs';
import { icon, ext, link, sectionHead, tags, basisBadge, flowDiagram, laneDiagram, formatDate } from './components.mjs';

const slugify = (text) => text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

function pageHead({ eyebrow, title, lede, id = 'page-title', actions }) {
  return html`<section class="page-head">
    <div class="container">
      ${sectionHead({ eyebrow, title, lede, id, level: 1 })}
      ${actions ? html`<div class="cta-row">${actions}</div>` : ''}
    </div>
  </section>`;
}

function bulletList(items) {
  return html`<ul class="bullets">${items.map((item) => html`<li>${rich(item)}</li>`)}</ul>`;
}

function csSection(section, extra = '') {
  const id = slugify(section.heading);
  return html`<section class="cs-section" id="${id}" aria-labelledby="${id}-h">
    <h2 id="${id}-h">${section.heading}</h2>
    ${section.body ? html`<p>${rich(section.body)}</p>` : ''}
    ${section.items ? bulletList(section.items) : ''}
    ${extra}
  </section>`;
}

/* ---------- Experience ---------- */

function jobArticle(job) {
  const study = caseStudies[job.id];
  return html`<article class="job" id="${job.id}" aria-labelledby="${job.id}-h">
    <header class="job-head">
      <p class="eyebrow">${job.start} – ${job.end} · ${job.location}</p>
      <h2 id="${job.id}-h">${job.role}, ${job.company}</h2>
      <p class="muted">${job.domain}</p>
    </header>
    <p class="lead">${rich(job.summary)}</p>
    <h3>What I do</h3>
    ${bulletList(job.responsibilities)}
    <h3>Selected achievements ${basisBadge('self-reported')}</h3>
    <ul class="bullets">${job.achievements.map((a) => html`<li>${rich(a.text)}</li>`)}</ul>
    ${tags(job.stack)}
    <div class="case-study" id="${job.id}-case-study">
      <p class="eyebrow">Case study</p>
      <h3 class="case-title">${study.title}</h3>
      <p>${rich(study.intro)}</p>
      ${study.sections.map(
        (s) => html`<section class="cs-sub"><h4>${s.heading}</h4>${s.body ? html`<p>${rich(s.body)}</p>` : ''}${s.items ? bulletList(s.items) : ''}</section>`,
      )}
      ${flowDiagram({ ...study.diagram, note: 'A generic pattern for illustration. It is not an architecture diagram of any employer’s or customer’s system.' })}
    </div>
  </article>`;
}

export function experiencePage() {
  return {
    path: '/experience/',
    title: 'Experience',
    description: `${yearsOfExperience()}+ years of backend engineering: enterprise identity and cybersecurity at Target, and real-time payment gateways at ACI Worldwide.`,
    body: html`${pageHead({
      eyebrow: 'Experience',
      title: 'Building systems that have to be correct',
      lede: 'Two employers, two domains and one habit: designing for partial failure and being able to explain what happened afterwards. Employer details are kept at a public-safe level: internal service names, topology and security controls are omitted.',
    })}
    <section class="section section-flush">
      <div class="container prose-wide">
        ${experience.map(jobArticle)}
        <article class="job" id="education" aria-labelledby="education-h">
          <header class="job-head">
            <p class="eyebrow">${education.period}</p>
            <h2 id="education-h">${education.school}</h2>
            <p class="muted">${education.degree} · ${education.detail}</p>
          </header>
        </article>
        <p class="footnote">Achievements marked “self-reported” come from my resume and describe team-operated platforms where relevant.</p>
      </div>
    </section>`,
  };
}

/* ---------- Work ---------- */

export function workPage() {
  const mh = projects['mcp-hub'];
  const ht = projects['porchlight'];
  const ml = projects['mcp-label'];
  const independents = ['tagtrail', 'storage-compass', 'ai-photo-selector'].map((k) => projects[k]);
  return {
    path: '/work/',
    title: 'Selected work',
    description: 'Selected engineering work by Hardik Sethi: MCP Hub, Porchlight, MCP Label, TagTrail, Storage Compass and AI Photo Selector.',
    body: html`${pageHead({
      eyebrow: 'Selected work',
      title: 'Projects I built, and what I learned building them',
      lede: 'Three flagship projects with case studies, then smaller independent experiments. MCP Hub is internal to Target, so it is described conceptually. Open-source contributions to other people’s projects are on their own page.',
    })}
    <section class="section section-flush" id="flagship">
      <div class="container prose-wide">
        <h2 class="tier-title">${tierLabels[1]}</h2>
        <ul class="rows">
          ${[mh, ht, ml].map((p) => html`<li class="row">
            <div class="row-main">
              <h3><a href="/work/${p.slug}/">${p.name}: ${p.headline}</a></h3>
              <p>${p.summary}</p>
              <p class="row-meta mono">${p.status}</p>
              ${tags(p.stack)}
              <p><a class="text-link" href="/work/${p.slug}/">Read the case study ${icon('arrow', { size: 16 })}</a></p>
            </div>
          </li>`)}
        </ul>

        <h2 class="tier-title" id="open-source-work">${tierLabels[2]}</h2>
        <p>Merged contributions to TwinDesk, Vega and SCIM Gateway, with the problem, my change and a link to each pull request.</p>
        <p><a class="text-link" href="/open-source/">Open-source ledger ${icon('arrow', { size: 16 })}</a></p>

        <h2 class="tier-title" id="experiments">${tierLabels[3]}</h2>
        <div class="stack-articles">
          ${independents.map(
            (p) => html`<article class="experiment" id="${p.slug}" aria-labelledby="${p.slug}-h">
              <p class="eyebrow">${p.category}${p.private ? ' · Private repository' : ''}</p>
              <h3 id="${p.slug}-h">${p.name}: ${p.headline}</h3>
              <p>${p.summary}</p>
              <p class="footnote">${p.note}</p>
              ${tags(p.stack)}
              <div class="cta-row">
                ${p.repo ? ext(p.repo, [icon('github'), 'Repository'], { className: 'btn btn-outline btn-sm' }) : ''}
                ${p.site ? ext(p.site, 'Project site', { className: 'btn btn-outline btn-sm' }) : ''}
              </div>
            </article>`,
          )}
        </div>

        <h2 class="tier-title" id="lab-work">${tierLabels[4]}</h2>
        <p>The homelab, automation and smaller experiments that sit behind the projects above.</p>
        <p><a class="text-link" href="/lab/">Engineering lab ${icon('arrow', { size: 16 })}</a></p>
      </div>
    </section>`,
  };
}

/* ---------- Case studies ---------- */

function toc(blocks) {
  return html`<nav class="toc" aria-label="On this page">
    <h2 class="toc-title">On this page</h2>
    <ol>${blocks.map((b) => html`<li><a href="#${b.id}">${b.title}</a></li>`)}</ol>
  </nav>`;
}

function parseTable(markdown) {
  const rows = markdown.trim().split('\n').map((line) => line.trim().replace(/^\||\|$/g, '').split('|').map((c) => c.trim()));
  const [head, , ...body] = rows;
  return html`<div class="table-wrap" tabindex="0" role="group" aria-label="Example report summary table">
    <table class="data-table">
      <thead><tr>${head.map((h) => html`<th scope="col">${h}</th>`)}</tr></thead>
      <tbody>${body.map((r) => html`<tr>${r.map((c, i) => (i === 0 ? html`<th scope="row">${c}</th>` : html`<td>${c}</td>`))}</tr>`)}</tbody>
    </table>
  </div>`;
}

function gallery(p) {
  return html`<section class="cs-section" id="screenshots" aria-labelledby="screenshots-h">
    <h2 id="screenshots-h">Screenshots</h2>
    <p>${p.screenshotNote}</p>
    <ul class="gallery">
      ${p.screenshots.map(
        (shot) => html`<li>
          <a href="/assets/img/porchlight/${shot.file}.webp" data-gallery data-title="${shot.title}" data-caption="${shot.caption}">
            <img src="/assets/img/porchlight/${shot.file}.webp" width="1440" height="900" loading="lazy" decoding="async"
              alt="${shot.title}: ${shot.caption} Synthetic demo data.">
          </a>
          <p class="gallery-caption"><strong>${shot.title}.</strong> ${shot.caption}</p>
        </li>`,
      )}
    </ul>
  </section>`;
}

function porchlightBlocks(p) {
  const blocks = [];
  for (const s of p.caseStudy.sections) {
    const id = slugify(s.heading);
    let extra = '';
    if (s.heading === 'Architecture') extra = laneDiagram(p.architecture);
    blocks.push({ id, title: s.heading, html: csSection(s, extra) });
    if (s.heading === 'Security boundaries') blocks.push({ id: 'screenshots', title: 'Screenshots', html: gallery(p) });
  }
  blocks.push({
    id: 'demo-and-source',
    title: 'Demo and source',
    html: html`<section class="cs-section" id="demo-and-source" aria-labelledby="demo-and-source-h">
      <h2 id="demo-and-source-h">Demo and source</h2>
      <p>The demo runs in your browser on synthetic data and opens no connections to real infrastructure.</p>
      <ul class="bullets">
        <li>${ext(p.demo, 'Live demo')}</li>
        <li>${ext(p.repo, 'Source repository')}</li>
        <li>${ext(p.docs.architecture, 'Architecture document')}</li>
        <li>${ext(p.docs.threatModel, 'Threat model')}</li>
        <li>${ext(p.docs.performance, 'Performance notes')}</li>
      </ul>
    </section>`,
  });
  return blocks;
}

function mcpLabBlocks(p) {
  const blocks = [];
  for (const s of p.caseStudy.sections) {
    const id = slugify(s.heading);
    let extra = '';
    if (s.heading === 'Design decisions') extra = laneDiagram(p.architecture);
    blocks.push({ id, title: s.heading, html: csSection(s, extra) });
    if (s.heading === 'How the tool helps') {
      blocks.push({
        id: 'try-it',
        title: 'Try it',
        html: html`<section class="cs-section" id="try-it" aria-labelledby="try-it-h">
          <h2 id="try-it-h">Try it</h2>
          <p>${p.commandNote}</p>
          <pre class="code mono" tabindex="0" aria-label="Command"><code>$ ${p.command}</code></pre>
          <pre class="code mono" tabindex="0" aria-label="Example output from the command"><code>${p.output}</code></pre>
          <h3>Example Markdown report</h3>
          <p>${p.reportNote}</p>
          ${parseTable(p.report)}
        </section>`,
      });
    }
  }
  blocks.push({
    id: 'links',
    title: 'Links',
    html: html`<section class="cs-section" id="links" aria-labelledby="links-h">
      <h2 id="links-h">Links</h2>
      <ul class="bullets">
        <li>${ext(p.npm, 'npm: @mcp-label/cli')}</li>
        <li>${ext(p.repo, 'Source repository')}</li>
        <li>${link('/writing/', 'Related writing: governed MCP servers and AI tool interfaces')}</li>
      </ul>
      <p class="footnote">Download and adoption figures are omitted until independently verifiable.</p>
    </section>`,
  });
  return blocks;
}

function mcpHubBlocks(p) {
  const blocks = [];
  for (const s of p.caseStudy.sections) {
    const id = slugify(s.heading);
    const extra = s.heading === 'Design decisions' ? flowDiagram(p.diagram) : '';
    blocks.push({ id, title: s.heading, html: csSection(s, extra) });
  }
  blocks.push({
    id: 'related',
    title: 'Related',
    html: html`<section class="cs-section" id="related" aria-labelledby="related-h">
      <h2 id="related-h">Related</h2>
      <ul class="bullets">
        <li>${link('/work/mcp-label/', 'MCP Label: an open-source CLI that explains what an MCP server config can do before you install it')}</li>
        <li>${link('/writing/', 'Writing: building a governed MCP server with Spring AI and Kotlin')}</li>
        <li>${link('/experience/#target', 'My role and the wider identity platform work at Target')}</li>
      </ul>
    </section>`,
  });
  return blocks;
}

const caseStudyBlocks = { porchlight: porchlightBlocks, 'mcp-label': mcpLabBlocks, 'mcp-hub': mcpHubBlocks };

function caseStudyActions(p) {
  if (p.slug === 'porchlight') {
    return html`${ext(p.demo, ['Live demo ', icon('external', { size: 16 })], { className: 'btn btn-primary' })}${ext(p.repo, [icon('github'), 'GitHub'], { className: 'btn btn-outline' })}`;
  }
  if (p.slug === 'mcp-label') {
    return html`${ext(p.npm, [icon('package'), 'npm'], { className: 'btn btn-primary' })}${ext(p.repo, [icon('github'), 'GitHub'], { className: 'btn btn-outline' })}`;
  }
  return html`${link('/work/mcp-label/', ['Public companion: MCP Label ', icon('arrow', { size: 16 })], 'btn btn-primary')}${link('/experience/#target', 'Role at Target', 'btn btn-outline')}`;
}

// Internal (employer) work has no repository to point at, so it is described as an article.
function caseStudyJsonLd(p) {
  const author = { '@type': 'Person', name: site.name, url: site.url };
  if (p.internal) {
    return { '@context': 'https://schema.org', '@type': 'TechArticle', headline: p.metaTitle ?? p.name, description: p.summary, about: 'Model Context Protocol', author };
  }
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareSourceCode',
    name: p.name,
    description: p.summary,
    codeRepository: p.repo,
    programmingLanguage: 'TypeScript',
    license: 'https://opensource.org/licenses/MIT',
    author,
  };
}

export function caseStudyPage(slug) {
  const p = projects[slug];
  const blocks = caseStudyBlocks[slug](p);
  return {
    path: `/work/${slug}/`,
    title: p.metaTitle ?? `${p.name}: ${p.headline}`,
    description: p.metaDescription ?? p.summary,
    modules: slug === 'porchlight' ? ['/assets/js/gallery.js'] : [],
    jsonld: caseStudyJsonLd(p),
    body: html`<section class="page-head">
      <div class="container">
        <p class="eyebrow"><a href="/work/">Selected work</a> · Flagship project${p.internal ? ' · Internal to Target' : ''}</p>
        <h1 class="section-title" id="page-title">${p.name}</h1>
        <p class="subtitle">${p.headline}</p>
        <p class="lede">${p.summary}</p>
        <p class="row-meta mono">${p.status}</p>
        <div class="cta-row">${caseStudyActions(p)}</div>
      </div>
    </section>
    ${slug === 'porchlight'
      ? html`<div class="container"><figure class="hero-shot"><img src="/assets/img/porchlight/overview.webp" width="1440" height="900" fetchpriority="high" decoding="async" alt="Porchlight overview with three hosts, resource gauges and a health summary. Synthetic demo data."><figcaption>Overview from the public demo. All data is synthetic.</figcaption></figure></div>`
      : ''}
    <section class="section section-flush">
      <div class="container cs-layout">
        <aside class="cs-aside">
          ${toc(blocks)}
          <div class="aside-block">
            <h2 class="toc-title">Stack</h2>
            ${tags(p.stack)}
          </div>
        </aside>
        <div class="cs-main">
          <p class="lead">${p.caseStudy.lead}</p>
          ${blocks.map((b) => b.html)}
        </div>
      </div>
    </section>`,
  };
}

/* ---------- Open source ---------- */

function prArticle(up, pr) {
  const url = `${up.url}/pull/${pr.number}`;
  return html`<article class="pr" id="pr-${up.id}-${pr.number}" aria-labelledby="pr-${up.id}-${pr.number}-h">
    <header>
      <p class="row-meta mono"><span class="status status-ok">${pr.status}</span> <time datetime="${pr.date}">${formatDate(pr.date, { month: 'long' })}</time> · ${up.repo}#${pr.number}</p>
      <h3 id="pr-${up.id}-${pr.number}-h">${pr.title}</h3>
    </header>
    <dl class="pr-facts">
      <div><dt>The problem</dt><dd>${pr.problem}</dd></div>
      <div><dt>My contribution</dt><dd>${pr.contribution}</dd></div>
      <div><dt>Outcome</dt><dd>${rich(pr.impact)}</dd></div>
    </dl>
    ${tags(pr.areas, { label: 'Areas' })}
    <p>${ext(url, [`Pull request #${pr.number} `, icon('external', { size: 16 })], { className: 'text-link' })}</p>
  </article>`;
}

export function openSourcePage() {
  return {
    path: '/open-source/',
    title: 'Open source',
    description: 'Merged open-source contributions by Hardik Sethi to TwinDesk, Vega and SCIM Gateway, each linked to its pull request with the problem, change and outcome.',
    body: html`${pageHead({
      eyebrow: 'Open source',
      title: 'Merged contributions, with the evidence',
      lede: 'A curated record of substantive upstream work. Every entry links to its pull request. I do not display fork counts, stars or upstream popularity, and I do not claim commits made by others.',
    })}
    <section class="section section-flush">
      <div class="container prose-wide">
        ${upstreams.map(
          (up) => html`<section class="upstream" id="${up.id}" aria-labelledby="${up.id}-h">
            <header class="job-head">
              <p class="eyebrow">${up.role}</p>
              <h2 id="${up.id}-h">${up.name}</h2>
              <p>${up.description}</p>
              <p class="row-meta mono">${ext(up.url, up.repo)} · ${ext(up.fork, 'my fork')}</p>
              <p class="footnote">${up.roleNote}</p>
            </header>
            ${up.contributions.map((pr) => prArticle(up, pr))}
            ${up.why ? html`<p class="callout"><strong>Why this matters to me.</strong> ${up.why}</p>` : ''}
          </section>`,
        )}
        <p class="footnote">${ossNote}</p>
        <h2 class="tier-title">Independent projects</h2>
        <ul class="rows">
          ${ownRepos.map(
            (r) => html`<li class="row"><div class="row-main"><h3>${r.href.startsWith('/') ? link(r.href, r.name) : ext(r.href, r.name)}</h3><p>${r.note}</p></div></li>`,
          )}
        </ul>
      </div>
    </section>`,
  };
}

/* ---------- Lab ---------- */

function topoNode(node) {
  return html`<button type="button" class="topo-node${node.kind === 'external' ? ' topo-external' : ''}" data-topo="${node.id}" aria-controls="topo-inspector" aria-pressed="false">
    <span class="topo-tag mono">${node.tag}</span>
    <span class="topo-name">${node.title}</span>
  </button>`;
}

function topoLink(l) {
  return html`<button type="button" class="topo-link" data-topo="${l.id}" aria-controls="topo-inspector" aria-pressed="false">
    <span class="topo-link-name">${l.title}</span>
    <span class="topo-link-meta mono">${l.meta}</span>
  </button>`;
}

function topoPlane(plane) {
  return html`<button type="button" class="topo-plane" data-topo="${plane.id}" aria-controls="topo-inspector" aria-pressed="false">
    <span class="topo-name">${plane.title}</span>
    <span class="topo-link-meta mono">${plane.meta}</span>
  </button>`;
}

function topoDetail(item, kindLabel) {
  return html`<section class="topo-detail" id="topo-detail-${item.id}" data-topo-detail="${item.id}" aria-labelledby="topo-detail-${item.id}-h">
    <h3 id="topo-detail-${item.id}-h">${item.title}</h3>
    <p class="row-meta mono">${kindLabel}${item.meta ? ` · ${item.meta}` : ''}</p>
    <p>${item.description}</p>
    <h4>Design decisions</h4>
    ${bulletList(item.decisions)}
    <h4>Trade-offs</h4>
    ${bulletList(item.tradeoffs)}
  </section>`;
}

export function labPage() {
  const byId = Object.fromEntries(topology.nodes.map((n) => [n.id, n]));
  const links = Object.fromEntries(topology.links.map((l) => [l.id, l]));
  return {
    path: '/lab/',
    title: 'Engineering lab',
    description: 'An abstracted, accessible view of the homelab where Hardik Sethi experiments with distributed infrastructure, secure networking and observability.',
    modules: ['/assets/js/topology.js'],
    body: html`${pageHead({ eyebrow: 'Engineering lab', title: lab.headline, lede: lab.intro })}
    <section class="section section-flush">
      <div class="container prose-wide">
        <p class="callout callout-privacy"><strong>Privacy by design.</strong> ${lab.privacy}</p>

        <h2 class="tier-title" id="topology">Architecture, abstracted</h2>
        <p>Select any node, connection or plane to read the design decisions and trade-offs. A full text version follows the diagram.</p>

        <div class="topo" role="group" aria-label="Interactive homelab architecture diagram">
          <div class="topo-row">
            ${topoNode(byId.internet)}${topoLink(links.ingress)}${topoNode(byId.cloud)}${topoLink(links.overlay)}${topoNode(byId.home)}
          </div>
          <div class="topo-row topo-row-admin">
            ${topoNode(byId.client)}${topoLink(links.admin)}
          </div>
          <div class="topo-planes">${topology.planes.map(topoPlane)}</div>
        </div>
        <div class="topo-inspector" id="topo-inspector" aria-live="polite" hidden></div>

        <details class="topo-text" open>
          <summary>Text version of the diagram</summary>
          <div class="topo-text-body">
            ${topology.nodes.map((n) => topoDetail(n, 'Node'))}
            ${topology.links.map((l) => topoDetail(l, 'Connection'))}
            ${topology.planes.map((p) => topoDetail(p, 'Plane'))}
          </div>
        </details>

        <h2 class="tier-title">What I use it to explore</h2>
        <ul class="bullets">${lab.topics.map((t) => html`<li>${t}</li>`)}</ul>

        <h2 class="tier-title">Where the ideas went</h2>
        <ul class="rows">
          ${labExperiments.map((e) => html`<li class="row"><div class="row-main"><h3>${e.title}</h3><p>${e.text}</p><p>${link(e.href, [e.cta, ' ', icon('arrow', { size: 16 })], 'text-link')}</p></div></li>`)}
        </ul>

        <p class="callout"><strong>An honest note.</strong> ${lab.disclaimer}</p>
      </div>
    </section>`,
  };
}

export { pageHead, bulletList };

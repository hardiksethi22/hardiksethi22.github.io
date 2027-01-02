import { html, raw, rich } from '../scripts/lib/html.mjs';
import { site, yearsOfExperience, leadership } from '../content/site.mjs';
import { experience, education, caseStudies } from '../content/experience.mjs';
import { projects, tierLabels } from '../content/projects.mjs';
import { upstreams, adoptedContributions, ossNote, ownRepos, prDiff, upstreamStats, totalOssStats } from '../content/opensource.mjs';
import { lab, topology, labExperiments } from '../content/lab.mjs';
import { icon, ext, link, sectionHead, tags, basisBadge, flowDiagram, laneDiagram, formatDate, yearsSpan, specMark } from './components.mjs';

const slugify = (text) => text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const fmtNum = (n) => n.toLocaleString('en-US');
const fmtDiff = (add, del) => `+${fmtNum(add)} / −${fmtNum(del)}`;

function telemetryStrip(items, label) {
  return html`<div class="telemetry-wrap sheet-strip">
    <ul class="telemetry telemetry-4" aria-label="${label}">
      ${items.map((item) => html`<li class="telemetry-cell">
        <p class="telemetry-value">${item.value}</p>
        <p class="telemetry-label">${item.label}</p>
        ${item.note ? html`<p class="telemetry-note mono">${item.note}</p>` : ''}
      </li>`)}
    </ul>
  </div>`;
}

function pageHead({ eyebrow, title, lede, id = 'page-title', actions, action, aside, strip, sheet = false }) {
  const headClass = sheet ? 'page-head page-head-sheet' : 'page-head';
  if (aside) {
    return html`<section class="${headClass}">
      <div class="container">
        ${eyebrow || action
          ? html`<div class="section-rail">
              ${eyebrow ? html`<span class="ref-tag">${specMark()}<span>${eyebrow}</span></span>` : html`<span></span>`}
              ${action ? html`<div class="section-head-action">${action}</div>` : ''}
            </div>`
          : ''}
        <div class="sheet-hero-grid">
          <div class="sheet-hero-copy">
            <h1 class="section-title" id="${id}">${title}</h1>
            ${lede ? html`<p class="lede">${lede}</p>` : ''}
            ${actions ?? ''}
          </div>
          <div class="sheet-hero-aside">${aside}</div>
        </div>
        ${strip ?? ''}
      </div>
    </section>`;
  }
  return html`<section class="${headClass}">
    <div class="container">
      ${sectionHead({ eyebrow, title, lede, id, level: 1, action })}
      ${actions ? html`<div class="cta-row">${actions}</div>` : ''}
      ${strip ?? ''}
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

function jobArticle(job, idx) {
  const study = caseStudies[job.id];
  return html`<article class="job job-sheet" id="${job.id}" aria-labelledby="${job.id}-h">
    <header class="job-sheet-head">
      <div>
        <h2 id="${job.id}-h">${job.role}, ${job.company}</h2>
        <p class="muted">${job.domain}</p>
      </div>
      <div class="job-sheet-meta mono">
        <span class="status${idx === 0 ? ' status-ok' : ''}">${idx === 0 ? 'Active' : 'Completed'}</span>
        <span>${job.start} – ${job.end}</span>
        <span class="muted">${job.location}</span>
      </div>
    </header>
    <p class="lead job-lead">${rich(job.summary)}</p>
    <div class="job-columns">
      <div class="job-col">
        <h3 id="${job.id}-do">What I do</h3>
        ${bulletList(job.responsibilities)}
      </div>
      <div class="job-col">
        <h3 id="${job.id}-ach">Selected achievements ${basisBadge('self-reported')}</h3>
        <ul class="bullets">${job.achievements.map((a) => html`<li>${rich(a.text)}</li>`)}</ul>
      </div>
    </div>
    ${tags(job.stack)}
    <div class="case-study" id="${job.id}-case-study">
      <p class="row-meta mono">Case study</p>
      <h3 class="case-title">${study.title}</h3>
      <p>${rich(study.intro)}</p>
      <div class="cs-sub-grid">
        ${study.sections.map(
          (s) => html`<section class="cs-sub"><h4>${s.heading}</h4>${s.body ? html`<p>${rich(s.body)}</p>` : ''}${s.items ? bulletList(s.items) : ''}</section>`,
        )}
      </div>
      ${flowDiagram({ ...study.diagram, note: 'A generic pattern for illustration. It is not an architecture diagram of any employer’s or customer’s system.' })}
    </div>
  </article>`;
}

export function experiencePage() {
  const strip = telemetryStrip([
    { value: yearsSpan(), label: 'years engineering', note: 'since Jul 2018' },
    { value: '300K+', label: 'employees & store team', note: '8+ downstream systems' },
    { value: '30–45/s', label: 'provisioning workflows', note: 'load-tested · Temporal · Kafka' },
    { value: '99.9%', label: 'uptime (BMO)', note: 'ISO 20022 production' },
  ], 'Career scope metrics');

  return {
    path: '/experience/',
    title: 'Experience',
    description: `${yearsOfExperience()}+ years of backend engineering: enterprise identity and cybersecurity at Target, and real-time payment gateways at ACI Worldwide.`,
    body: html`${pageHead({
      sheet: true,
      eyebrow: 'Experience',
      title: 'Building systems that have to be correct',
      lede: 'Two employers, two domains and one habit: designing for partial failure and being able to explain what happened afterwards. Employer details are kept at a public-safe level: internal service names, topology and security controls are omitted.',
      action: link('/resume/', ['View resume ', icon('arrow', { size: 16 })], 'text-link'),
      strip,
    })}
    <section class="section section-flush">
      <div class="container cs-layout exp-layout">
        <aside class="cs-aside">
          <nav class="toc" aria-label="On this page">
            <h2 class="toc-title">On this page</h2>
            <ol>
              ${experience.map((job) => html`<li><a href="#${job.id}">${job.company}</a></li>`)}
              <li><a href="#education">Education</a></li>
            </ol>
          </nav>
          <div class="aside-block">
            <h2 class="toc-title">Team scope</h2>
            <p class="aside-stat">Leads <strong>${leadership.teamSize}</strong> engineers and mentored about <strong>${leadership.mentored}</strong> engineers.</p>
            <p class="footnote">Self-reported from my resume.</p>
          </div>
        </aside>
        <div class="cs-main exp-main">
          ${experience.map(jobArticle)}
          <article class="job job-sheet edu-strip" id="education" aria-labelledby="education-h">
            <div>
              <h2 id="education-h">${education.school}</h2>
              <p class="muted">${education.degree} · ${education.detail}</p>
            </div>
            <p class="mono muted">${education.period}</p>
          </article>
          <p class="footnote">Achievements marked “self-reported” come from my resume and describe team-operated platforms where relevant.</p>
        </div>
      </div>
    </section>`,
  };
}

/* ---------- Work ---------- */

function workPreview(p) {
  if (p.slug === 'porchlight') {
    return html`<figure class="work-plate">
      <img src="/assets/img/porchlight/overview.webp" width="1440" height="900" loading="lazy" decoding="async"
        alt="Porchlight overview showing three hosts with CPU, memory and disk bars, a service health summary and a cluster attention bar. Synthetic demo data.">
      <figcaption class="mono">FIG · Porchlight overview (synthetic demo data)</figcaption>
    </figure>`;
  }
  if (p.slug === 'mcp-label') {
    const excerpt = p.output.split('\n').slice(0, 10).join('\n');
    return html`<figure class="work-plate">
      <div class="terminal terminal-compact" role="img" aria-label="Excerpt of real MCP Label terminal output showing a Critical capability impact and a D hardening grade for a deliberately risky example config.">
        <p class="terminal-bar mono"><span>$ ${p.command}</span></p>
        <pre class="mono" aria-hidden="true">${excerpt}</pre>
      </div>
      <figcaption class="mono">FIG · Real heuristic scan on synthetic risky config</figcaption>
    </figure>`;
  }
  return html`<figure class="work-plate work-pattern" aria-labelledby="work-mh-pat">
    <p class="work-pattern-title mono" id="work-mh-pat"><span class="badge-illustrative">Illustrative</span> Discovery-to-connection pattern</p>
    <ol class="work-pattern-steps">
      ${p.diagram.nodes.map((node, i) => html`<li><span class="mono muted">${String(i + 1).padStart(2, '0')}</span><span>${node}</span></li>`)}
    </ol>
    <figcaption class="mono">No internal screenshots or repository published.</figcaption>
  </figure>`;
}

function cellPreview(p) {
  if (p.slug === 'tailmesh') {
    return html`<figure class="work-plate cell-plate">
      <img src="/assets/img/tailmesh/graph.webp" width="1440" height="900" loading="lazy" decoding="async"
        alt="Tailmesh graph view showing five synthetic peers across three zones, direct and DERP paths, PacketFilter drift and exposure summary badges.">
      <figcaption class="mono">FIG · Tailmesh static demo (synthetic tailnet data)</figcaption>
    </figure>`;
  }
  if (p.slug === 'tslinks') {
    return html`<figure class="work-plate cell-plate">
      <img src="/assets/img/tslinks/links.webp" width="1440" height="900" loading="lazy" decoding="async"
        alt="tslinks interactive demo showing homelab and personal namespace toggles, tag filters, health indicators and six synthetic shortlinks.">
      <figcaption class="mono">FIG · tslinks interactive demo (mocked local data)</figcaption>
    </figure>`;
  }
  if (p.slug === 'tagtrail') {
    return html`<figure class="work-plate cell-plate">
      <img src="/assets/img/tagtrail/preview.webp" width="1072" height="467" loading="lazy" decoding="async"
        alt="TagTrail workspace preview showing synthetic Demo Keyring and Demo Backpack sightings along Ocean Beach Trail with no real tracker identifiers.">
      <figcaption class="mono">FIG · TagTrail synthetic workspace preview</figcaption>
    </figure>`;
  }
  return '';
}

export function workPage() {
  const mh = projects['mcp-hub'];
  const ht = projects['porchlight'];
  const ml = projects['mcp-label'];
  const goTools = ['tailmesh', 'tslinks'].map((k) => projects[k]);
  const independents = ['tagtrail', 'storage-compass', 'ai-photo-selector'].map((k) => projects[k]);
  const ossTotals = totalOssStats();
  const strip = telemetryStrip([
    { value: '3', label: 'flagship case studies', note: 'MCP Hub · Porchlight · MCP Label' },
    { value: String(goTools.length), label: 'Go networking tools', note: 'tailmesh · tslinks · MIT' },
    { value: String(independents.length), label: 'independent apps', note: 'macOS · automation' },
    { value: String(ossTotals.prs), label: 'merged OSS PRs', note: `${ossTotals.repos} upstream repos` },
  ], 'Selected work overview');

  return {
    path: '/work/',
    title: 'Selected work',
    description: 'Selected engineering work by Hardik Sethi: MCP Hub, Porchlight, MCP Label, tailmesh, tslinks, TagTrail, Storage Compass and AI Photo Selector.',
    body: html`${pageHead({
      sheet: true,
      eyebrow: 'Selected work',
      title: 'Projects I built, and what I learned building them',
      lede: 'Three flagship projects with case studies, two shipped Go networking tools, and three smaller independent experiments. MCP Hub is internal to Target, so it is described conceptually. Open-source contributions to other people’s projects are on their own page.',
      action: link('/open-source/', ['Open-source ledger ', icon('arrow', { size: 16 })], 'text-link'),
      strip,
    })}
    <section class="section section-flush" id="flagship">
      <div class="container">
        <div class="section-rail section-rail-spaced">
          <h2 class="ref-tag ref-heading">${tierLabels[1]}</h2>
        </div>
        <div class="work-flagship-list">
          ${[mh, ht, ml].map((p) => html`<article class="work-flagship">
            <div class="work-flagship-copy">
              <p class="row-meta mono"><span class="status${p.slug === 'porchlight' ? ' status-ok' : ''}">${p.internal ? 'Internal' : 'Open source'}</span> · ${p.status}</p>
              <h3><a href="/work/${p.slug}/">${p.name}: ${p.headline}</a></h3>
              <p>${p.summary}</p>
              ${tags(p.stack)}
              <div class="cta-row">
                <a class="btn btn-primary btn-sm" href="/work/${p.slug}/">Read the case study ${icon('arrow', { size: 16 })}</a>
                ${p.demo ? ext(p.demo, 'Live demo', { className: 'btn btn-outline btn-sm' }) : ''}
                ${p.npm ? ext(p.npm, [icon('package', { size: 16 }), 'npm'], { className: 'btn btn-outline btn-sm' }) : ''}
                ${p.repo ? ext(p.repo, [icon('github', { size: 16 }), 'GitHub'], { className: 'btn btn-ghost btn-sm' }) : ''}
              </div>
            </div>
            <div class="work-flagship-media">${workPreview(p)}</div>
          </article>`)}
        </div>
      </div>
    </section>

    <section class="section section-band" id="go-tools" aria-labelledby="go-tools-h">
      <div class="container">
        <div class="section-rail">
          <h2 class="ref-tag ref-heading" id="go-tools-h">Go &amp; Tailscale infrastructure tools</h2>
          <span class="mono muted ref-meta">single-binary · MIT · live browser demos</span>
        </div>
        <div class="stepped-grid stepped-2">
          ${goTools.map(
            (p) => html`<article class="stepped-cell experiment-cell" id="${p.slug}" aria-labelledby="${p.slug}-h">
              <p class="row-meta mono">${p.category} · ${p.status}</p>
              <h3 id="${p.slug}-h">${p.name}</h3>
              <p class="cell-sub">${p.headline}</p>
              <p>${p.summary}</p>
              <p class="footnote">${p.note}</p>
              <div class="cell-foot">
                ${cellPreview(p)}
                ${tags(p.stack)}
                <div class="cta-row">
                  ${p.demo ? ext(p.demo, 'Live demo', { className: 'btn btn-primary btn-sm' }) : ''}
                  ${p.repo ? ext(p.repo, [icon('github', { size: 16 }), 'GitHub'], { className: 'btn btn-outline btn-sm' }) : ''}
                  ${p.release ? ext(p.release, 'Release', { className: 'btn btn-ghost btn-sm' }) : ''}
                </div>
              </div>
            </article>`,
          )}
        </div>

        <div class="section-rail section-rail-spaced" id="experiments">
          <h2 class="ref-tag ref-heading" id="experiments-h">${tierLabels[3]}</h2>
        </div>
        <div class="stepped-grid stepped-3">
          ${independents.map(
            (p) => html`<article class="stepped-cell experiment-cell" id="${p.slug}" aria-labelledby="${p.slug}-h">
              <p class="row-meta mono">${p.category}${p.private ? ' · Private' : ' · Public'}</p>
              <h3 id="${p.slug}-h">${p.name}</h3>
              <p class="cell-sub">${p.headline}</p>
              <p>${p.summary}</p>
              <p class="footnote">${p.note}</p>
              <div class="cell-foot">
                ${cellPreview(p)}
                ${tags(p.stack)}
                ${p.repo || p.site
                  ? html`<div class="cta-row">
                      ${p.repo ? ext(p.repo, [icon('github', { size: 16 }), 'Repository'], { className: 'btn btn-outline btn-sm' }) : ''}
                      ${p.site ? ext(p.site, 'Project site', { className: 'btn btn-outline btn-sm' }) : ''}
                    </div>`
                  : ''}
              </div>
            </article>`,
          )}
        </div>
      </div>
    </section>

    <section class="section" aria-labelledby="work-more-h">
      <div class="container">
        <div class="section-rail">
          <h2 class="ref-tag ref-heading" id="work-more-h">Related engineering records</h2>
        </div>
        <div class="stepped-grid stepped-2">
          <div class="stepped-cell" id="open-source-work">
            <p class="row-meta mono">${tierLabels[2]}</p>
            <h3>Open-source contributions</h3>
            <p>Merged contributions to TwinDesk, Vega and SCIM Gateway, with the problem, my change and a link to each pull request.</p>
            <p class="cell-action"><a class="text-link" href="/open-source/">Open-source ledger ${icon('arrow', { size: 16 })}</a></p>
          </div>
          <div class="stepped-cell" id="lab-work">
            <p class="row-meta mono">${tierLabels[4]}</p>
            <h3>Engineering lab</h3>
            <p>The homelab, automation and smaller experiments that sit behind the projects above.</p>
            <p class="cell-action"><a class="text-link" href="/lab/">Engineering lab ${icon('arrow', { size: 16 })}</a></p>
          </div>
        </div>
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
      ? html`<div class="container"><figure class="hero-shot"><img src="/assets/img/porchlight/overview.webp" width="1440" height="900" fetchpriority="high" decoding="async" alt="Porchlight overview with three hosts, CPU, memory and disk bars and a health summary. Synthetic demo data."><figcaption>Overview from the public demo. All data is synthetic.</figcaption></figure></div>`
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

function prLedgerRow(up, pr, { open = false } = {}) {
  const url = `${up.url}/pull/${pr.number}`;
  const diff = prDiff(pr);
  const diffText = fmtDiff(diff.add, diff.del);
  const fileLabel = diff.files === 1 ? '1 file' : `${diff.files} files`;
  return html`<details class="pr-row" id="pr-${up.id}-${pr.number}"${open ? raw(' open') : ''}>
    <summary class="pr-summary">
      <span class="pr-col-id mono"><span class="status status-ok">${pr.status}</span> <span class="pr-num">#${pr.number}</span></span>
      <span class="pr-col-date mono"><time datetime="${pr.date}">${formatDate(pr.date)}</time></span>
      <span class="pr-col-title">
        <span class="pr-title">${pr.title}</span>
        <span class="pr-areas mono">${pr.areas.join(' · ')}</span>
      </span>
      <span class="pr-col-diff mono"><strong class="metric">${diffText}</strong> <span class="pr-files">${fileLabel}</span></span>
      <span class="pr-toggle" aria-hidden="true"></span>
    </summary>
    <div class="pr-body">
      <dl class="pr-facts pr-facts-grid">
        <div><dt>The problem</dt><dd>${pr.problem}</dd></div>
        <div><dt>My contribution</dt><dd>${pr.contribution}</dd></div>
        <div><dt>Outcome</dt><dd>${rich(pr.impact)}</dd></div>
      </dl>
      <div class="pr-foot">
        ${tags(pr.areas, { label: 'Areas' })}
        <p>${ext(url, [`View pull request #${pr.number} `, icon('external', { size: 15 })], { className: 'text-link' })}</p>
      </div>
    </div>
  </details>`;
}

function adoptedLedgerRow(item, { open = false } = {}) {
  return html`<details class="pr-row" id="${item.id}"${open ? raw(' open') : ''}>
    <summary class="pr-summary">
      <span class="pr-col-id mono"><span class="status">${item.status}</span> <span class="pr-num">#${item.number}</span></span>
      <span class="pr-col-date mono"><time datetime="${item.date}">${formatDate(item.date)}</time></span>
      <span class="pr-col-title">
        <span class="pr-title">${item.title}</span>
        <span class="pr-areas mono">${item.repo} · ${item.areas.join(' · ')}</span>
      </span>
      <span class="pr-col-diff mono"><strong>${item.refLabel}</strong> <span class="pr-files">${item.refNote}</span></span>
      <span class="pr-toggle" aria-hidden="true"></span>
    </summary>
    <div class="pr-body">
      <dl class="pr-facts pr-facts-grid">
        <div><dt>The problem</dt><dd>${item.problem}</dd></div>
        <div><dt>My contribution</dt><dd>${item.contribution}</dd></div>
        <div><dt>Outcome</dt><dd>${rich(item.impact)}</dd></div>
      </dl>
      <div class="pr-foot">
        ${tags(item.areas, { label: 'Areas' })}
        <p>${item.links.map((l, i) => html`${i ? ' · ' : ''}${ext(l.href, [l.label, ' ', icon('external', { size: 15 })], { className: 'text-link' })}`)}</p>
      </div>
    </div>
  </details>`;
}

export function openSourcePage() {
  const totals = totalOssStats();
  const strip = telemetryStrip([
    { value: String(totals.prs), label: 'merged pull requests', note: `latest ${formatDate(totals.latest)}` },
    { value: String(totals.repos), label: 'upstream repositories', note: upstreams.map((u) => u.name).join(' · ') },
    { value: fmtDiff(totals.add, totals.del), label: 'lines changed', note: 'across merged PRs' },
    { value: String(totals.files), label: 'files touched', note: 'directly merged PRs only' },
  ], 'Open-source contribution summary');

  return {
    path: '/open-source/',
    title: 'Open source',
    description: 'Merged open-source contributions by Hardik Sethi to TwinDesk, Vega and SCIM Gateway, each linked to its pull request with the problem, change and outcome.',
    body: html`${pageHead({
      sheet: true,
      eyebrow: 'Open source',
      title: 'Merged contributions, with the evidence',
      lede: 'A curated record of substantive upstream work. Every entry links to its pull request. I do not display fork counts, stars or upstream popularity, and I do not claim commits made by others.',
      action: ext(site.links.github, [icon('github', { size: 16 }), ' GitHub profile'], { className: 'text-link' }),
      strip,
    })}
    <section class="section section-band" aria-labelledby="upstream-directory-h">
      <div class="container">
        <div class="section-rail">
          <h2 class="ref-tag ref-heading" id="upstream-directory-h">Upstream directory</h2>
          <span class="mono muted ref-meta">${totals.repos} repositories · ${totals.prs} merged PRs</span>
        </div>
        <div class="table-wrap" tabindex="0" role="group" aria-label="Upstream repositories directory">
          <table class="data-table spec-table">
            <thead>
              <tr>
                <th scope="col">Upstream</th>
                <th scope="col">Stack</th>
                <th scope="col">Role</th>
                <th scope="col">Merged</th>
                <th scope="col">Diff</th>
                <th scope="col">Latest</th>
                <th scope="col">Ledger</th>
              </tr>
            </thead>
            <tbody>
              ${upstreams.map((up) => {
                const s = upstreamStats(up);
                return html`<tr>
                  <th scope="row">
                    <span class="spec-name">${up.name}</span>
                    <span class="spec-repo mono">${up.repo}</span>
                  </th>
                  <td class="mono nowrap-md">${up.stack ?? ''}</td>
                  <td class="nowrap-md">${up.role}</td>
                  <td class="mono num"><strong class="metric">${s.prs}</strong></td>
                  <td class="mono num nowrap-md">${fmtDiff(s.add, s.del)} <span class="muted">(${s.files} files)</span></td>
                  <td class="mono nowrap-md">${formatDate(s.latest)}</td>
                  <td class="nowrap-md"><a class="text-link" href="#${up.id}">Inspect ${icon('arrow', { size: 14 })}</a></td>
                </tr>`;
              })}
            </tbody>
          </table>
        </div>
        <p class="footnote">${ossNote}</p>
      </div>
    </section>

    ${upstreams.map((up, upIdx) => {
      const s = upstreamStats(up);
      return html`<section class="section${upIdx % 2 === 1 ? ' section-band' : ''}" id="${up.id}" aria-labelledby="${up.id}-h">
        <div class="container upstream-layout">
          <div class="upstream-aside">
            <p class="row-meta mono">${up.role}</p>
            <h2 id="${up.id}-h">${up.name}</h2>
            <p class="upstream-desc">${up.description}</p>
            <p class="upstream-links mono">${ext(up.url, up.repo)} · ${ext(up.fork, 'my fork')}</p>
            <dl class="upstream-spec mono">
              <div><dt>Merged</dt><dd><strong class="metric">${s.prs}</strong> PRs</dd></div>
              <div><dt>Diff</dt><dd>${fmtDiff(s.add, s.del)}</dd></div>
              <div><dt>Files</dt><dd>${s.files}</dd></div>
              <div><dt>Latest</dt><dd>${formatDate(s.latest)}</dd></div>
            </dl>
            <p class="footnote">${up.roleNote}</p>
            ${up.why ? html`<p class="callout upstream-why"><strong>Why this matters to me.</strong> ${up.why}</p>` : ''}
          </div>
          <div class="pr-ledger-wrap">
            <div class="pr-ledger-head mono" aria-hidden="true">
              <span>PR</span>
              <span>Date</span>
              <span>Change &amp; areas</span>
              <span>Diff</span>
              <span></span>
            </div>
            <div class="pr-ledger">
              ${up.contributions.map((pr, prIdx) => prLedgerRow(up, pr, { open: upIdx === 0 && prIdx === 0 }))}
            </div>
          </div>
        </div>
      </section>`;
    })}

    <section class="section${upstreams.length % 2 === 1 ? ' section-band' : ''}" id="twindesk-4-adoptions" aria-labelledby="twindesk-4-adoptions-h">
      <div class="container upstream-layout">
        <div class="upstream-aside">
          <p class="row-meta mono">Not directly merged</p>
          <h2 id="twindesk-4-adoptions-h">TwinDesk 4 adoptions</h2>
          <p class="upstream-desc">Changes ported or rewritten by the maintainer for TwinDesk 4’s C++ engine rewrite, with attribution. Kept separate from the directly-merged ledger above.</p>
          <dl class="upstream-spec mono">
            <div><dt>Items</dt><dd><strong class="metric">${adoptedContributions.length}</strong></dd></div>
            <div><dt>Status</dt><dd>Credited</dd></div>
            <div><dt>Target</dt><dd>TwinDesk 4</dd></div>
            <div><dt>Latest</dt><dd>${formatDate(adoptedContributions[0].date)}</dd></div>
          </dl>
          <p class="footnote">Neither item is counted in the ${totals.prs}-PR merged total or line-diff tally. TwinDesk 4 itself is not yet released.</p>
        </div>
        <div class="pr-ledger-wrap">
          <div class="pr-ledger-head mono" aria-hidden="true">
            <span>PR</span>
            <span>Date</span>
            <span>Change &amp; areas</span>
            <span>Outcome</span>
            <span></span>
          </div>
          <div class="pr-ledger">
            ${adoptedContributions.map((item, idx) => adoptedLedgerRow(item, { open: idx === 0 }))}
          </div>
        </div>
      </div>
    </section>

    <section class="section${(upstreams.length + 1) % 2 === 1 ? ' section-band' : ''}" id="maintained" aria-labelledby="maintained-h">
      <div class="container">
        <div class="section-rail">
          <h2 class="ref-tag ref-heading" id="maintained-h">Independent projects I maintain</h2>
          <span class="mono muted ref-meta">${ownRepos.length} repositories</span>
        </div>
        <div class="stepped-grid stepped-3">
          ${ownRepos.map(
            (r) => html`<article class="stepped-cell own-repo-cell">
              <p class="row-meta mono">${r.kind}</p>
              <h3>${r.href.startsWith('/') ? link(r.href, r.name) : ext(r.href, r.name)}</h3>
              <p>${r.note}</p>
              <p class="cell-action">${r.href.startsWith('/') ? link(r.href, ['Read the case study ', icon('arrow', { size: 15 })], 'text-link') : ext(r.href, ['View repository ', icon('external', { size: 15 })], { className: 'text-link' })}</p>
            </article>`,
          )}
        </div>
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
    body: html`${pageHead({
      sheet: true,
      eyebrow: 'Engineering lab',
      title: lab.headline,
      lede: lab.intro,
      action: link('/work/porchlight/', ['Porchlight case study ', icon('arrow', { size: 16 })], 'text-link'),
    })}
    <section class="section">
      <div class="container">
        <p class="callout callout-privacy"><strong>Privacy by design.</strong> ${lab.privacy}</p>

        <div class="section-rail section-rail-spaced">
          <h2 class="ref-tag ref-heading" id="topology">Architecture, abstracted</h2>
          <span class="mono muted ref-meta">${topology.nodes.length} nodes · ${topology.links.length} links · ${topology.planes.length} planes</span>
        </div>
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
      </div>
    </section>

    <section class="section section-band" aria-labelledby="lab-outcomes-h">
      <div class="container">
        <div class="section-rail">
          <h2 class="ref-tag ref-heading" id="lab-outcomes-h">Topics &amp; outcomes</h2>
        </div>
        <div class="stepped-grid stepped-2">
          <div class="stepped-cell">
            <h3>What I use it to explore</h3>
            <ul class="bullets">${lab.topics.map((t) => html`<li>${t}</li>`)}</ul>
          </div>
          <div class="stepped-cell">
            <h3>Where the ideas went</h3>
            <ul class="rows rows-tight">
              ${labExperiments.map((e) => html`<li class="row"><div class="row-main"><h4>${e.title}</h4><p>${e.text}</p><p>${link(e.href, [e.cta, ' ', icon('arrow', { size: 15 })], 'text-link')}</p></div></li>`)}
            </ul>
          </div>
        </div>
        <p class="callout lab-disclaimer"><strong>An honest note.</strong> ${lab.disclaimer}</p>
      </div>
    </section>`,
  };
}

export { pageHead, bulletList };

import { html } from '../scripts/lib/html.mjs';
import { site, yearsOfExperience, heroFacts, telemetry, metricsNote, pillars } from '../content/site.mjs';
import { experience } from '../content/experience.mjs';
import { projects } from '../content/projects.mjs';
import { upstreams } from '../content/opensource.mjs';
import { lab } from '../content/lab.mjs';
import { skillGroups } from '../content/skills.mjs';
import { icon, ext, link, sectionHead, tags, copyEmail, formatDate, yearsSpan, specMark } from './components.mjs';
import { articleCards } from './writing.mjs';

const years = yearsSpan;

function hero() {
  const totalPrs = upstreams.reduce((sum, u) => sum + u.contributions.length, 0);
  return html`<section class="hero" id="top" aria-labelledby="hero-title">
    <div class="container">
      <div class="masthead-bar mono">
        <span class="masthead-id">${specMark()} ${site.name} · ${site.title}</span>
        <span class="masthead-meta"><span class="status status-ok">Senior / Staff Backend &amp; Platform</span></span>
      </div>
      <div class="hero-grid">
        <div class="hero-copy">
          <h1 id="hero-title">${site.tagline}</h1>
          <p class="lead">I design and operate distributed backend systems — durable workflows, event-driven services and production reliability. Over ${years()} years I have applied them to enterprise identity, cybersecurity and real-time payments, while shipping open-source infrastructure and AI security tooling.</p>
          <div class="cta-row">
            <a class="btn btn-primary" href="${site.resumePdf}" download>${icon('download')} Download 1-page résumé</a>
            <a class="btn btn-outline" href="/work/">Explore my work ${icon('arrow')}</a>
            <a class="btn btn-ghost" href="/contact/">Contact</a>
          </div>
          <ul class="social-row" aria-label="Profiles and contact">
            <li>${ext(site.links.github, [icon('github'), 'GitHub'], { className: 'social-link' })}</li>
            <li>${ext(site.links.linkedin, [icon('linkedin'), 'LinkedIn'], { className: 'social-link' })}</li>
            <li>${link('/resume/', [icon('print'), 'Web résumé'], 'social-link')}</li>
            <li>${link('/contact/', [icon('mail'), site.email], 'social-link')}</li>
          </ul>
          <p class="hero-location">Based in ${site.location} (${site.timezone}) · Hard backend and platform problems, in any domain.</p>
        </div>
        <aside class="hero-facts" aria-labelledby="facts-title">
          <h2 class="facts-title" id="facts-title"><span>System profile</span><span class="mono">PINOUT</span></h2>
          <dl>
            ${heroFacts.map((fact) => html`<div class="fact"><dt>${fact.label}</dt><dd>${fact.value}${fact.note ? html`<span class="fact-note">${fact.note}</span>` : ''}</dd></div>`)}
          </dl>
        </aside>
      </div>
      <div class="telemetry-wrap" id="impact">
        <ul class="telemetry" aria-label="Key engineering metrics">
          ${telemetry.map((item) => {
            const val = item.value.includes('{years}') ? years() : item.value.replace('{prs}', String(totalPrs));
            return html`<li class="telemetry-cell">
              <p class="telemetry-value">${val}</p>
              <p class="telemetry-label">${item.label}</p>
              <p class="telemetry-note mono">${item.note}</p>
            </li>`;
          })}
        </ul>
        <p class="footnote">${metricsNote}</p>
      </div>
    </div>
  </section>`;
}

function focus() {
  return html`<section class="section section-band" aria-labelledby="focus-title">
    <div class="container">
      ${sectionHead({ eyebrow: 'Core discipline', title: 'What I deliver', id: 'focus-title' })}
      <ol class="spec-grid">
        ${pillars.map((pillar, i) => html`<li class="spec-col">
          <span class="spec-idx mono">D${i + 1}</span>
          <h3>${pillar.title}</h3>
          <p>${pillar.text}</p>
          ${link(pillar.href, [pillar.cta, ' ', icon('arrow', { size: 16 })], 'text-link')}
        </li>`)}
      </ol>
    </div>
  </section>`;
}

function experienceSummary() {
  return html`<section class="section" id="experience" aria-labelledby="experience-title">
    <div class="container">
      ${sectionHead({
        eyebrow: 'Experience ledger',
        title: 'Two domains, one habit: correctness under load',
        id: 'experience-title',
        action: link('/experience/', ['Full experience ', icon('arrow', { size: 16 })], 'text-link'),
      })}
      <ol class="timeline">
        ${experience.map((job, idx) => html`<li class="timeline-item">
          <div class="timeline-side">
            <p class="timeline-date mono">${job.start} – ${job.end}</p>
            <p class="timeline-status"><span class="status${idx === 0 ? ' status-ok' : ''}">${idx === 0 ? 'Active' : 'Completed'}</span></p>
          </div>
          <div class="timeline-body">
            <h3>${job.role}, ${job.company}</h3>
            <p class="muted">${job.domain}</p>
            <p>${job.summary}</p>
            <ul class="bullets">${job.achievements.slice(0, 3).map((item) => html`<li>${item.text}</li>`)}</ul>
            ${tags(job.stack.slice(0, 6))}
            <p>${link(`/experience/#${job.id}`, ['Read the case study ', icon('arrow', { size: 16 })], 'text-link')}</p>
          </div>
        </li>`)}
      </ol>
    </div>
  </section>`;
}

function spotlight() {
  const pl = projects['porchlight'];
  const ml = projects['mcp-label'];
  const excerpt = ml.output.split('\n').slice(0, 11).join('\n');
  return html`<section class="section section-band" id="spotlight" aria-labelledby="spotlight-title">
    <div class="container">
      ${sectionHead({
        eyebrow: 'Selected work',
        title: 'Shipped systems & developer tooling',
        lede: 'Two flagship projects with full architecture write-ups and trade-offs, followed by compact independent builds.',
        id: 'spotlight-title',
        action: link('/work/', ['All work ', icon('arrow', { size: 16 })], 'text-link'),
      })}

      <article class="feature-lead">
        <div class="feature-lead-head">
          <div>
            <p class="feature-meta mono"><span class="status status-ok">Flagship</span> · ${pl.status}</p>
            <h3>${pl.name}: ${pl.headline}</h3>
          </div>
          <div class="cta-row cta-inline">
            <a class="btn btn-primary" href="/work/${pl.slug}/">Case study ${icon('arrow')}</a>
            ${ext(pl.demo, 'Live demo', { className: 'btn btn-outline' })}
            ${ext(pl.repo, 'GitHub', { className: 'btn btn-ghost' })}
          </div>
        </div>
        <figure class="feature-plate">
          <img src="/assets/img/porchlight/overview.webp" width="1440" height="900" loading="lazy" decoding="async"
            alt="Porchlight overview showing three hosts with CPU, memory and disk gauges, a service health summary and a cluster attention bar. All data is synthetic.">
          <figcaption class="mono">FIG 01 · Porchlight overview (synthetic demo data, zero backend connections).</figcaption>
        </figure>
        <div class="feature-lead-body">
          <p class="lead">${pl.summary}</p>
          <ul class="bullets bullets-2col">${pl.highlights.slice(0, 4).map((item) => html`<li>${item}</li>`)}</ul>
          ${tags(pl.stack.slice(0, 8))}
        </div>
      </article>

      <article class="feature feature-secondary">
        <div class="feature-copy">
          <p class="feature-meta mono"><span class="status">Flagship · npm</span> · ${ml.status}</p>
          <h3>${ml.name}: ${ml.headline}</h3>
          <p>${ml.summary}</p>
          <ul class="bullets">${ml.highlights.slice(0, 4).map((item) => html`<li>${item}</li>`)}</ul>
          ${tags(ml.stack)}
          <div class="cta-row">
            <a class="btn btn-primary" href="/work/${ml.slug}/">Case study ${icon('arrow')}</a>
            ${ext(ml.npm, [icon('package'), 'npm'], { className: 'btn btn-outline' })}
            ${ext(ml.repo, 'GitHub', { className: 'btn btn-ghost' })}
          </div>
        </div>
        <figure class="feature-media">
          <div class="terminal" role="img" aria-label="Excerpt of real MCP Label terminal output showing a Critical capability impact and a D hardening grade for a deliberately risky example config.">
            <p class="terminal-bar mono"><span>$ ${ml.command}</span></p>
            <pre class="mono" aria-hidden="true">${excerpt}</pre>
          </div>
          <figcaption class="mono">FIG 02 · Real heuristic scan output on the repository’s synthetic risky config.</figcaption>
        </figure>
      </article>

      <div class="subhead" id="projects">
        <h3>Additional builds</h3>
      </div>
      <div class="table-wrap" tabindex="0" role="group" aria-label="Additional independent projects">
        <table class="data-table ledger-table">
          <thead>
            <tr>
              <th scope="col">Project</th>
              <th scope="col">Status</th>
              <th scope="col">Summary</th>
              <th scope="col">Stack</th>
            </tr>
          </thead>
          <tbody>
            ${['tagtrail', 'storage-compass', 'ai-photo-selector'].map((key) => {
              const p = projects[key];
              return html`<tr>
                <th scope="row"><a href="/work/#${p.slug}">${p.name}</a></th>
                <td><span class="status${p.private ? '' : ' status-ok'}">${p.private ? 'Private' : 'Public'}</span></td>
                <td>${p.summary}</td>
                <td class="mono small">${p.stack.slice(0, 4).join(' · ')}</td>
              </tr>`;
            })}
          </tbody>
        </table>
      </div>
    </div>
  </section>`;
}

function openSourceSummary() {
  return html`<section class="section" id="opensource" aria-labelledby="oss-title">
    <div class="container">
      ${sectionHead({
        eyebrow: 'Open source ledger',
        title: 'Merged upstream contributions',
        lede: 'Every entry links straight to its merged pull request. Closed and unmerged PRs are excluded.',
        id: 'oss-title',
        action: link('/open-source/', ['Full ledger ', icon('arrow', { size: 16 })], 'text-link'),
      })}
      <div class="table-wrap" tabindex="0" role="group" aria-label="Merged open-source pull requests">
        <table class="data-table ledger-table">
          <thead>
            <tr>
              <th scope="col">PR</th>
              <th scope="col">Repository</th>
              <th scope="col">Change</th>
              <th scope="col">Status</th>
              <th scope="col">Merged</th>
            </tr>
          </thead>
          <tbody>
            ${upstreams.flatMap((up) =>
              up.contributions.map((pr) => html`<tr>
                <th scope="row" class="mono">${ext(`${up.url}/pull/${pr.number}`, `#${pr.number}`)}</th>
                <td class="mono small"><a href="/open-source/#${up.id}">${up.repo}</a></td>
                <td>${pr.title}</td>
                <td><span class="status status-ok">${pr.status}</span></td>
                <td class="mono small nowrap">${formatDate(pr.date, { month: 'short' })}</td>
              </tr>`),
            )}
          </tbody>
        </table>
      </div>
    </div>
  </section>`;
}

function labTeaser() {
  return html`<section class="section section-band" id="homelab" aria-labelledby="lab-title">
    <div class="container">
      ${sectionHead({
        eyebrow: 'Engineering lab',
        title: lab.headline,
        lede: lab.intro,
        id: 'lab-title',
        action: link('/lab/', ['Explore topology ', icon('arrow', { size: 16 })], 'text-link'),
      })}
      <ul class="chips-inline" aria-label="Lab topics">${lab.topics.slice(0, 6).map((t) => html`<li>${t}</li>`)}</ul>
    </div>
  </section>`;
}

function writingSummary() {
  return html`<section class="section" id="writing" aria-labelledby="writing-title">
    <div class="container">
      ${sectionHead({
        eyebrow: 'Technical writing',
        title: 'Notes on systems, trade-offs and AI tooling',
        id: 'writing-title',
        action: link('/writing/', ['All writing ', icon('arrow', { size: 16 })], 'text-link'),
      })}
      ${articleCards({ limit: 3 })}
    </div>
  </section>`;
}

function capabilities() {
  return html`<section class="section section-band" id="stack" aria-labelledby="stack-title">
    <div class="container">
      ${sectionHead({
        eyebrow: 'Capabilities matrix',
        title: 'Production stack, grouped by outcome',
        lede: 'The About page separates professional, open-source, personal and exploratory experience.',
        id: 'stack-title',
        action: link('/about/#capabilities', ['Full breakdown ', icon('arrow', { size: 16 })], 'text-link'),
      })}
      <div class="table-wrap" tabindex="0" role="group" aria-label="Capabilities and technologies">
        <table class="data-table ledger-table">
          <thead>
            <tr>
              <th scope="col">Domain</th>
              <th scope="col">Outcome</th>
              <th scope="col">Primary technologies</th>
            </tr>
          </thead>
          <tbody>
            ${skillGroups.map((group) => html`<tr>
              <th scope="row">${group.title}</th>
              <td>${group.outcome}</td>
              <td class="mono small">${(group.items.production ?? group.items.personal).slice(0, 7).join(' · ')}</td>
            </tr>`)}
          </tbody>
        </table>
      </div>
    </div>
  </section>`;
}

function contact() {
  return html`<section class="section section-contact" id="contact" aria-labelledby="contact-title">
    <div class="container contact-block">
      <div>
        <h2 class="section-title" id="contact-title">${specMark()} Ready to ship reliable backend systems.</h2>
        <p class="lede">Glad to talk about Senior and Staff Backend, Distributed Systems or Platform engineering roles, open source, or technical collaboration in any domain. Email gets the fastest reply.</p>
      </div>
      <div class="contact-actions">
        <a class="btn btn-primary" href="${site.resumePdf}" download>${icon('download')} Download 1-page résumé</a>
        <div class="cta-row">
          <a class="btn btn-outline-inv" href="mailto:${site.email}">${icon('mail')} ${site.email}</a>
          ${copyEmail(site.email)}
        </div>
        <div class="cta-row">
          ${ext(site.links.linkedin, [icon('linkedin'), 'LinkedIn'], { className: 'btn btn-ghost-inv' })}
          ${ext(site.links.github, [icon('github'), 'GitHub'], { className: 'btn btn-ghost-inv' })}
        </div>
      </div>
    </div>
  </section>`;
}

export function homePage() {
  const person = {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    mainEntity: {
      '@type': 'Person',
      name: site.name,
      jobTitle: site.title,
      url: site.url,
      sameAs: [site.links.github, site.links.linkedin],
      worksFor: { '@type': 'Organization', name: 'Target Corporation' },
      alumniOf: { '@type': 'CollegeOrUniversity', name: 'Vellore Institute of Technology' },
      address: { '@type': 'PostalAddress', addressCountry: 'IN' },
      knowsAbout: ['Distributed systems', 'Backend engineering', 'Workflow orchestration', 'Event-driven architecture', 'Platform engineering', 'Identity and access management', 'Real-time payments', 'ISO 20022', 'Java', 'Spring Boot', 'Apache Kafka', 'Temporal', 'Model Context Protocol'],
    },
  };
  return {
    path: '/',
    title: site.name,
    description: `Senior Software Engineer with ${yearsOfExperience()}+ years building reliable backend and distributed systems, applied to enterprise identity, cybersecurity and payments.`,
    jsonld: person,
    body: html`${hero()}${focus()}${experienceSummary()}${spotlight()}${openSourceSummary()}${labTeaser()}${writingSummary()}${capabilities()}${contact()}`,
  };
}

import { html, rich } from '../scripts/lib/html.mjs';
import { site, yearsOfExperience, heroFacts, telemetry, metricsNote } from '../content/site.mjs';
import { experience } from '../content/experience.mjs';
import { projects } from '../content/projects.mjs';
import { upstreams } from '../content/opensource.mjs';
import { aiWork, aiIntro, aiProjectCount } from '../content/ai.mjs';
import { icon, ext, link, sectionHead, dotted, copyEmail, yearsSpan, specMark } from './components.mjs';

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
          <p class="lead">I design and operate distributed backend systems — durable workflows, event-driven services and production reliability. For ${years()} years I have applied them to enterprise identity, cybersecurity and real-time payments. Today I also build MCP and AI developer tooling at Target, and ship open-source infrastructure and AI security tools.</p>
          <div class="cta-row">
            <a class="btn btn-primary" href="${site.resumePdf}" download>${icon('download')} Download resume</a>
            <a class="btn btn-outline" href="/work/">Explore my work ${icon('arrow')}</a>
            <a class="btn btn-ghost" href="/contact/">Contact</a>
          </div>
          <ul class="social-row" aria-label="Profiles and contact">
            <li>${ext(site.links.github, [icon('github'), 'GitHub'], { className: 'social-link' })}</li>
            <li>${ext(site.links.linkedin, [icon('linkedin'), 'LinkedIn'], { className: 'social-link' })}</li>
            <li>${link('/resume/', [icon('print'), 'Web resume'], 'social-link')}</li>
            <li>${link('/contact/', [icon('mail'), site.email], 'social-link')}</li>
          </ul>
          <p class="hero-location">Based in ${site.location} · ${site.timezone} · Hard backend and platform problems, in any domain.</p>
        </div>
        <aside class="hero-facts" aria-labelledby="facts-title">
          <h2 class="facts-title" id="facts-title"><span>System profile</span><span class="mono">PINOUT</span></h2>
          <dl>
            ${heroFacts.map((fact) => html`<div class="fact"><dt>${fact.label}</dt><dd>${dotted(fact.value)}${fact.note ? html`<span class="fact-note">${rich(fact.note)}</span>` : ''}</dd></div>`)}
          </dl>
        </aside>
      </div>
      <div class="telemetry-wrap" id="impact">
        <ul class="telemetry" aria-label="Key engineering metrics">
          ${telemetry.map((item) => {
            const val = item.value.includes('{years}') ? years() : item.value.replace('{prs}', String(totalPrs)).replace('{mcp}', String(aiProjectCount));
            return html`<li class="telemetry-cell">
              <p class="telemetry-value">${val}</p>
              <p class="telemetry-label">${item.label}</p>
              <p class="telemetry-note mono">${dotted(item.note)}</p>
            </li>`;
          })}
        </ul>
        <p class="footnote">${metricsNote}</p>
      </div>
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
            <p>${rich(job.summary)}</p>
            <p>${link(`/experience/#${job.id}`, ['Read the case study ', icon('arrow', { size: 16 })], 'text-link')}</p>
          </div>
        </li>`)}
      </ol>
    </div>
  </section>`;
}

function aiSection() {
  return html`<section class="section" id="ai" aria-labelledby="ai-title">
    <div class="container">
      ${sectionHead({
        eyebrow: 'AI & MCP engineering',
        title: 'MCP servers and AI tooling, built for real systems',
        lede: aiIntro,
        id: 'ai-title',
        action: link('/work/mcp-hub/', ['MCP Hub case study ', icon('arrow', { size: 16 })], 'text-link'),
      })}
      <ul class="rows">
        ${aiWork.map((item) => html`<li class="row">
          <div class="row-main">
            <p class="row-meta mono">${item.kind}</p>
            <h3>${link(item.href, item.name)}</h3>
            <p>${item.text}</p>
            <p>${link(item.href, [item.cta, ' ', icon('arrow', { size: 16 })], 'text-link')}</p>
          </div>
        </li>`)}
      </ul>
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
        </div>
      </article>

      <article class="feature feature-secondary">
        <div class="feature-copy">
          <p class="feature-meta mono"><span class="status">Flagship · npm</span> · ${ml.status}</p>
          <h3>${ml.name}: ${ml.headline}</h3>
          <p>${ml.summary}</p>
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

      <div class="subhead" id="opensource">
        <h3>Merged open-source contributions</h3>
      </div>
      <ul class="rows rows-compact" aria-label="Open-source projects with merged pull requests">
        ${upstreams.map((up) => html`<li class="row row-compact">
          <span class="row-main"><a href="/open-source/#${up.id}">${up.repo}</a><span class="muted"> · ${up.description}</span></span>
          <span class="mono muted nowrap">${up.contributions.length} merged</span>
        </li>`)}
      </ul>
      <p class="footnote">${link('/open-source/', ['Every merged pull request, with links ', icon('arrow', { size: 16 })], 'text-link')}</p>
    </div>
  </section>`;
}

function contact() {
  return html`<section class="section section-contact" id="contact" aria-labelledby="contact-title">
    <div class="container contact-block">
      <div>
        <h2 class="section-title" id="contact-title">${specMark()} Ready to ship reliable backend systems.</h2>
        <p class="lede">Glad to talk about Senior and Staff Backend, Distributed Systems or Platform engineering roles, open source or technical collaboration in any domain. Email gets the fastest reply.</p>
      </div>
      <div class="contact-actions">
        <a class="btn btn-primary" href="${site.resumePdf}" download>${icon('download')} Download resume</a>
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
      knowsAbout: ['Distributed systems', 'Backend engineering', 'Workflow orchestration', 'Event-driven architecture', 'Platform engineering', 'Identity and access management', 'Real-time payments', 'ISO 20022', 'Java', 'Spring Boot', 'Apache Kafka', 'Temporal', 'Model Context Protocol', 'AI agent tooling', 'Spring AI', 'Kotlin'],
    },
  };
  return {
    path: '/',
    title: site.name,
    description: `Senior Software Engineer with ${yearsOfExperience()}+ years in backend and distributed systems, applied to identity, cybersecurity and payments, now building MCP and AI tooling.`,
    jsonld: person,
    body: html`${hero()}${experienceSummary()}${aiSection()}${spotlight()}${contact()}`,
  };
}

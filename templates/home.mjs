import { html } from '../scripts/lib/html.mjs';
import { site, yearsOfExperience, heroFacts, metrics, metricsNote, pillars } from '../content/site.mjs';
import { experience } from '../content/experience.mjs';
import { projects } from '../content/projects.mjs';
import { upstreams } from '../content/opensource.mjs';
import { lab } from '../content/lab.mjs';
import { skillGroups } from '../content/skills.mjs';
import { icon, ext, link, sectionHead, tags, copyEmail, formatDate, yearsSpan } from './components.mjs';
import { articleCards } from './writing.mjs';

const years = yearsSpan;

function hero() {
  return html`<section class="hero" id="top" aria-labelledby="hero-title">
    <div class="container hero-grid">
      <div class="hero-copy">
        <p class="hero-id"><span class="hero-name">${site.name}</span><span class="hero-role">${site.title}</span></p>
        <h1 id="hero-title">${site.tagline}</h1>
        <p class="lead">I design and operate distributed backend systems: durable workflows, event-driven services and production reliability. Over ${years()} years I have applied them to enterprise identity, cybersecurity and real-time payments. Outside work, I build open-source developer tools and self-hosted infrastructure software.</p>
        <div class="cta-row">
          <a class="btn btn-primary" href="/work/">Explore my work ${icon('arrow')}</a>
          <a class="btn btn-outline" href="/resume/">View resume</a>
        </div>
        <ul class="social-row" aria-label="Profiles and contact">
          <li>${ext(site.links.github, [icon('github'), 'GitHub'], { className: 'social-link' })}</li>
          <li>${ext(site.links.linkedin, [icon('linkedin'), 'LinkedIn'], { className: 'social-link' })}</li>
          <li>${link('/contact/', [icon('mail'), 'Contact'], 'social-link')}</li>
        </ul>
        <p class="hero-location">Based in ${site.location} · Interested in hard backend and platform problems, in any domain.</p>
      </div>
      <aside class="hero-facts" aria-labelledby="facts-title">
        <h2 class="facts-title" id="facts-title">At a glance</h2>
        <dl>
          ${heroFacts.map((fact) => html`<div class="fact"><dt>${fact.label}</dt><dd>${fact.value}${fact.note ? html`<span class="fact-note">${fact.note}</span>` : ''}</dd></div>`)}
        </dl>
      </aside>
    </div>
  </section>`;
}

function impact() {
  return html`<section class="section section-tight" id="impact" aria-labelledby="impact-title">
    <div class="container">
      ${sectionHead({ eyebrow: 'Engineering impact', title: 'Scale I have worked at', id: 'impact-title' })}
      <ul class="metrics">
        ${metrics.map((metric) => html`<li class="metric">
          <p class="metric-value">${metric.value.includes('{years}') ? years() : metric.value}</p>
          <p class="metric-label">${metric.label}</p>
          <p class="metric-context">${metric.context}</p>
        </li>`)}
      </ul>
      <p class="footnote">${metricsNote}</p>
    </div>
  </section>`;
}

function focus() {
  return html`<section class="section section-tight" aria-labelledby="focus-title">
    <div class="container">
      ${sectionHead({ eyebrow: 'Focus', title: 'What I build', id: 'focus-title' })}
      <ul class="pillars">
        ${pillars.map((pillar) => html`<li class="pillar"><h3>${pillar.title}</h3><p>${pillar.text}</p>${link(pillar.href, [pillar.cta, ' ', icon('arrow', { size: 16 })], 'text-link')}</li>`)}
      </ul>
    </div>
  </section>`;
}

function experienceSummary() {
  return html`<section class="section" id="experience" aria-labelledby="experience-title">
    <div class="container">
      ${sectionHead({
        eyebrow: 'Experience',
        title: 'Two domains, one habit: correctness under load',
        id: 'experience-title',
        action: link('/experience/', ['Full experience ', icon('arrow', { size: 16 })], 'text-link'),
      })}
      <ol class="timeline">
        ${experience.map((job) => html`<li class="timeline-item">
          <p class="timeline-date mono">${job.start} – ${job.end}</p>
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
  const ht = projects['the-house-tour'];
  const ml = projects['mcp-label'];
  const excerpt = ml.output.split('\n').slice(0, 11).join('\n');
  return html`<section class="section" id="spotlight" aria-labelledby="spotlight-title">
    <div class="container">
      ${sectionHead({
        eyebrow: 'Selected work',
        title: 'Independent engineering projects',
        lede: 'Two projects I built and maintain, each with a full write-up of the problem, architecture and trade-offs.',
        id: 'spotlight-title',
        action: link('/work/', ['All work ', icon('arrow', { size: 16 })], 'text-link'),
      })}

      <article class="feature">
        <div class="feature-copy">
          <p class="eyebrow">Flagship · ${ht.status}</p>
          <h3>${ht.name}: ${ht.headline}</h3>
          <p>${ht.summary}</p>
          <ul class="bullets">${ht.highlights.slice(0, 4).map((item) => html`<li>${item}</li>`)}</ul>
          ${tags(ht.stack.slice(0, 7))}
          <div class="cta-row">
            <a class="btn btn-primary" href="/work/${ht.slug}/">Read the case study ${icon('arrow')}</a>
            ${ext(ht.demo, 'Live demo', { className: 'btn btn-outline' })}
            ${ext(ht.repo, 'GitHub', { className: 'btn btn-ghost' })}
          </div>
        </div>
        <figure class="feature-media">
          <img src="/assets/img/the-house-tour/overview.webp" width="1440" height="900" loading="lazy" decoding="async"
            alt="The House Tour overview showing three hosts with CPU, memory and disk gauges, a service health summary and a cluster attention bar. All data is synthetic.">
          <figcaption>Infrastructure overview from the demo, using synthetic data.</figcaption>
        </figure>
      </article>

      <article class="feature feature-reverse">
        <div class="feature-copy">
          <p class="eyebrow">Flagship · ${ml.status}</p>
          <h3>${ml.name}: ${ml.headline}</h3>
          <p>${ml.summary}</p>
          <ul class="bullets">${ml.highlights.slice(0, 4).map((item) => html`<li>${item}</li>`)}</ul>
          ${tags(ml.stack)}
          <div class="cta-row">
            <a class="btn btn-primary" href="/work/${ml.slug}/">Read the case study ${icon('arrow')}</a>
            ${ext(ml.npm, [icon('package'), 'npm'], { className: 'btn btn-outline' })}
            ${ext(ml.repo, 'GitHub', { className: 'btn btn-ghost' })}
          </div>
        </div>
        <figure class="feature-media">
          <div class="terminal" role="img" aria-label="Excerpt of real MCP Label terminal output showing a Critical capability impact and a D hardening grade for a deliberately risky example config.">
            <p class="terminal-bar mono"><span>$ ${ml.command}</span></p>
            <pre class="mono" aria-hidden="true">${excerpt}</pre>
          </div>
          <figcaption>Real output, trimmed, from the repository’s synthetic example config.</figcaption>
        </figure>
      </article>

      <div class="subhead" id="projects">
        <h3>More independent projects</h3>
      </div>
      <ul class="rows">
        ${['tagtrail', 'storage-compass', 'ai-photo-selector'].map((key) => {
          const p = projects[key];
          return html`<li class="row">
            <div class="row-main">
              <h4><a href="/work/#${p.slug}">${p.name}</a>${p.private ? html` <span class="status">Private</span>` : ''}</h4>
              <p>${p.summary}</p>
            </div>
            ${tags(p.stack.slice(0, 5))}
          </li>`;
        })}
      </ul>
    </div>
  </section>`;
}

function openSourceSummary() {
  return html`<section class="section" id="opensource" aria-labelledby="oss-title">
    <div class="container">
      ${sectionHead({
        eyebrow: 'Open source',
        title: 'Merged contributions, linked to the pull requests',
        lede: 'A curated record of substantive upstream work. Closed and unmerged pull requests are not counted.',
        id: 'oss-title',
        action: link('/open-source/', ['Full ledger ', icon('arrow', { size: 16 })], 'text-link'),
      })}
      <div class="oss-grid">
        ${upstreams.map((up) => html`<article class="oss-card">
          <h3><a href="/open-source/#${up.id}">${up.name}</a></h3>
          <p class="muted">${up.role} · ${up.repo}</p>
          <ul class="pr-list">
            ${up.contributions.map((pr) => html`<li>
              <span class="pr-num mono">#${pr.number}</span>
              <span class="pr-title">${ext(`${up.url}/pull/${pr.number}`, pr.title)}</span>
              <span class="pr-meta mono">${pr.status} · ${formatDate(pr.date, { month: 'short' })}</span>
            </li>`)}
          </ul>
        </article>`)}
      </div>
    </div>
  </section>`;
}

function labTeaser() {
  return html`<section class="section" id="homelab" aria-labelledby="lab-title">
    <div class="container">
      ${sectionHead({
        eyebrow: 'Engineering lab',
        title: lab.headline,
        lede: lab.intro,
        id: 'lab-title',
        action: link('/lab/', ['Explore the lab ', icon('arrow', { size: 16 })], 'text-link'),
      })}
      <ul class="chips-inline" aria-label="Lab topics">${lab.topics.slice(0, 6).map((t) => html`<li>${t}</li>`)}</ul>
    </div>
  </section>`;
}

function writingSummary() {
  return html`<section class="section" id="writing" aria-labelledby="writing-title">
    <div class="container">
      ${sectionHead({
        eyebrow: 'Writing',
        title: 'Notes on systems, trade-offs and AI tooling',
        id: 'writing-title',
        action: link('/writing/', ['All writing ', icon('arrow', { size: 16 })], 'text-link'),
      })}
      ${articleCards({ limit: 3 })}
    </div>
  </section>`;
}

function capabilities() {
  return html`<section class="section" id="stack" aria-labelledby="stack-title">
    <div class="container">
      ${sectionHead({
        eyebrow: 'Capabilities',
        title: 'Skills, grouped by what they are for',
        lede: 'Production technologies are listed first. The About page separates professional, open-source, personal and exploratory experience.',
        id: 'stack-title',
        action: link('/about/#capabilities', ['Details ', icon('arrow', { size: 16 })], 'text-link'),
      })}
      <ul class="capabilities">
        ${skillGroups.map((group) => html`<li class="capability"><h3>${group.title}</h3><p class="muted">${group.outcome}</p><p class="mono small">${(group.items.production ?? group.items.personal).slice(0, 6).join(' · ')}</p></li>`)}
      </ul>
    </div>
  </section>`;
}

function contact() {
  return html`<section class="section section-contact" id="contact" aria-labelledby="contact-title">
    <div class="container contact-block">
      <div>
        <p class="eyebrow">Contact</p>
        <h2 class="section-title" id="contact-title">Let’s build reliable systems.</h2>
        <p class="lede">I’m glad to talk about backend and distributed systems, platform engineering, security, open source or technical collaboration in any domain. Email is the best way to reach me.</p>
      </div>
      <div class="contact-actions">
        <a class="btn btn-primary" href="mailto:${site.email}">${icon('mail')} ${site.email}</a>
        ${copyEmail(site.email)}
        <div class="cta-row">
          ${ext(site.links.linkedin, [icon('linkedin'), 'LinkedIn'], { className: 'btn btn-outline' })}
          ${ext(site.links.github, [icon('github'), 'GitHub'], { className: 'btn btn-outline' })}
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
    body: html`${hero()}${impact()}${focus()}${experienceSummary()}${spotlight()}${openSourceSummary()}${labTeaser()}${writingSummary()}${capabilities()}${contact()}`,
  };
}

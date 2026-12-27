import { html } from '../scripts/lib/html.mjs';
import { site, yearsOfExperience, heroFacts, metrics, leadership } from '../content/site.mjs';
import { experience, education, recognition, community } from '../content/experience.mjs';
import { skillGroups, experienceClasses } from '../content/skills.mjs';
import { credentialGroups, credentialNote } from '../content/credentials.mjs';
import { projects } from '../content/projects.mjs';
import { humour } from '../content/humour.mjs';
import { upstreams } from '../content/opensource.mjs';
import { icon, ext, link, sectionHead, basisBadge, copyEmail, yearsSpan } from './components.mjs';
import { pageHead, bulletList } from './pages.mjs';

const principles = [
  {
    title: 'Design for partial failure',
    text: 'Dependencies are slow, wrong or missing more often than diagrams admit. I want the system to degrade in a way an operator can see and understand.',
  },
  {
    title: 'Unknown stays unknown',
    text: 'A missing metric is not zero and an unknown policy result is not “allowed”. Showing uncertainty honestly is part of correctness.',
  },
  {
    title: 'Make outcomes explainable',
    text: 'Did it happen, did it happen once, and can we show why? Auditable workflows and precise error reporting come from payments and identity work alike.',
  },
  {
    title: 'State the limits',
    text: 'Static analysis does not prove safety. A homelab is not production. Writing down residual risks makes a project more trustworthy, not less.',
  },
];

function capabilityGroup(group) {
  const entries = Object.entries(experienceClasses).filter(([key]) => group.items[key]?.length);
  return html`<article class="capability-group" id="cap-${group.id}" aria-labelledby="cap-${group.id}-h">
    <h3 id="cap-${group.id}-h">${group.title}</h3>
    <p class="muted">${group.outcome}</p>
    <dl class="cap-classes">
      ${entries.map(([key, label]) => html`<div class="cap-class cap-${key}"><dt>${label}</dt><dd class="mono">${group.items[key].join(' · ')}</dd></div>`)}
    </dl>
    <p class="cap-proof">Evidence: ${group.proof.map((p, i) => html`${i ? ' · ' : ''}${link(p.href, p.label)}`)}</p>
  </article>`;
}

export function aboutPage() {
  return {
    path: '/about/',
    title: 'About',
    description: `About Hardik Sethi: ${yearsOfExperience()}+ years of backend and distributed systems engineering, plus open-source developer tools and self-hosted infrastructure.`,
    body: html`${pageHead({
      eyebrow: 'About',
      title: 'Engineering for the moment complexity shows up',
      lede: 'I am a software engineer who enjoys building systems that remain reliable when real-world complexity increases.',
    })}
    <section class="section section-flush">
      <div class="container prose-wide">
        <div class="prose">
          <p>I am a backend and distributed-systems engineer. The domain has changed over my career, from real-time payments to enterprise identity and cybersecurity, but the engineering problems have stayed the same: durable workflows, partial failure and operational visibility. At Target I lead a team of ${leadership.teamSize} engineers working on the identity lifecycle platform and on services that detect and remediate risky access, and I have mentored about ${leadership.mentored} engineers. Before that, at ACI Worldwide, I built Java payment gateways and owned production support for a major banking customer.</p>
          <p>I am particularly interested in distributed workflows, event-driven architecture, operational reliability and making complex systems easier to understand, and I am keen to apply that to new problem domains.</p>
          <p>Outside work, I build open-source developer tools, experiment with self-hosted infrastructure and explore security-conscious AI integrations. I contribute upstream to Vega and SCIM Gateway, and I write about the trade-offs I run into.</p>
          <p class="muted">Based in ${site.location}. Interested in hard backend and platform problems, in any domain.</p>
          <p class="muted aside">${humour.aboutAside}</p>
        </div>

        <h2 class="tier-title" id="principles">How I work</h2>
        <ul class="principles">${principles.map((p) => html`<li><h3>${p.title}</h3><p>${p.text}</p></li>`)}</ul>

        <h2 class="tier-title" id="capabilities">Capabilities</h2>
        <p>Grouped by the outcome they support. Each technology is tagged by how I have used it, so a production stack is not confused with something I am still learning. There are no proficiency scores.</p>
        <div class="capability-groups">${skillGroups.map(capabilityGroup)}</div>

        <h2 class="tier-title" id="credentials">Credentials</h2>
        ${credentialGroups.map(
          (g) => html`<section class="cred-group" aria-labelledby="cred-${g.id}-h">
            <h3 id="cred-${g.id}-h">${g.title}</h3>
            ${g.note ? html`<p class="muted">${g.note}</p>` : ''}
            <ul class="rows rows-compact">${g.items.map(
              (item) => html`<li class="row row-compact"><span class="row-main">${item.name}${item.issuer ? html`<span class="muted"> · ${item.issuer}</span>` : ''}${item.status ? html` <span class="status${item.status === 'Active' ? ' status-ok' : ''}">${item.status}</span>` : ''}</span><span class="mono muted">${item.date}</span></li>`,
            )}</ul>
          </section>`,
        )}
        <p class="footnote">${credentialNote}</p>

        <h2 class="tier-title" id="recognition">Recognition</h2>
        <p>Internal recognition from employers. These are not industry awards.</p>
        <ul class="rows">${recognition.map((r) => html`<li class="row"><div class="row-main"><h3>${r.title} <span class="muted">· ${r.org}</span></h3><p>${r.text} ${basisBadge(r.basis)}</p></div></li>`)}</ul>

        <h2 class="tier-title" id="community">Community</h2>
        <ul class="rows">${community.map((c) => html`<li class="row"><div class="row-main"><h3>${c.title}</h3><p>${c.text}</p></div></li>`)}</ul>

        <h2 class="tier-title" id="education">Education</h2>
        <p><strong>${education.school}</strong><br>${education.degree}, ${education.period} · ${education.detail}</p>

        <p class="cta-row"><a class="btn btn-primary" href="/resume/">View resume ${icon('arrow')}</a><a class="btn btn-outline" href="/contact/">Get in touch</a></p>
      </div>
    </section>`,
  };
}

/* ---------- Resume ---------- */

export function resumePage() {
  const y = yearsOfExperience();
  const production = skillGroups.map((g) => ({ title: g.title, items: g.items.production ?? [] })).filter((g) => g.items.length);
  const other = ['TypeScript', 'Node.js', 'React', 'React Native', 'Swift', 'SwiftUI'];
  const courses = credentialGroups.find((g) => g.id === 'courses').items.filter((c) => c.resume);
  const oca = credentialGroups.find((g) => g.id === 'professional').items[0];
  const pl = projects['porchlight'];
  const ml = projects['mcp-label'];
  return {
    path: '/resume/',
    title: 'Résumé',
    description: `One-page résumé of Hardik Sethi, Senior Software Engineer with ${y}+ years in backend engineering, distributed systems, enterprise identity and real-time payments.`,
    bodyClass: 'page-resume',
    body: html`<section class="page-head no-print">
      <div class="container">
        ${sectionHead({
          eyebrow: 'Résumé · US Letter · 1 page',
          title: 'Résumé',
          lede: 'Text-first, ATS-readable, generated directly into a crisp one-page US Letter PDF with identical content.',
          id: 'page-title',
          level: 1,
        })}
        <div class="cta-row">
          <a class="btn btn-primary" href="${site.resumePdf}" download>${icon('download')} Download PDF</a>
          <button type="button" class="btn btn-outline" data-print hidden>${icon('print')} Print this page</button>
          <a class="btn btn-outline" href="/contact/">Contact</a>
        </div>
      </div>
    </section>
    <section class="section section-flush">
      <div class="container">
        <article class="resume" aria-label="Résumé of ${site.name}">
          <header class="resume-head">
            <div class="resume-id">
              <h2 class="resume-name">${site.name}</h2>
              <p class="resume-title">${site.title} · ${site.specialization}</p>
            </div>
            <p class="resume-contact">${site.location} · <a href="mailto:${site.email}">${site.email}</a> · <a href="${site.url}">${site.url.replace('https://', '')}</a> · <a href="${site.links.github}">github.com/hardiksethi22</a> · <a href="${site.links.linkedin}">linkedin.com/in/hardiksethi22</a></p>
          </header>

          <section aria-labelledby="r-summary"><h3 id="r-summary">Summary</h3>
            <p>Senior Software Engineer with ${yearsSpan()} years building distributed backend systems for enterprise identity, cybersecurity and real-time payments using Java, Spring Boot, Kafka and Temporal. Leads production-facing teams, designs durable workflows and ships open-source tooling.</p>
          </section>

          <section aria-labelledby="r-exp"><h3 id="r-exp">Experience</h3>
            ${experience.map((job) => {
              const items = job.resumeBullets ?? [
                ...job.achievements.filter((a) => a.resume !== false).slice(0, 5).map((a) => a.resumeText ?? a.text),
                ...job.responsibilities.slice(0, job.resumeResponsibilities ?? 3),
              ];
              return html`<div class="resume-job">
                <div class="resume-job-head"><p><strong>${job.role}</strong>, ${job.company} <span class="resume-domain">· ${job.domain}</span></p><p class="resume-dates">${job.start} – ${job.end}</p></div>
                ${bulletList(items)}
              </div>`;
            })}
          </section>

          <section aria-labelledby="r-proj"><h3 id="r-proj">Selected Projects &amp; Open Source</h3>
            <ul class="bullets">
              <li><strong>${pl.name}</strong> (${pl.repo.replace('https://', '')}): Agentless, YAML-configured ops console streaming SSH/Docker telemetry over SSE with Tailscale ACL reachability, read-only security audits and Privacy Mode.</li>
              <li><strong>${ml.name}</strong> (${ml.npm.replace('https://', '')}): Local-first static analyzer turning MCP server configs into permission and install-risk labels for CI and review.</li>
              ${upstreams.map((up) => html`<li><strong>${up.name}</strong> (${up.repo}): ${up.contributions.length} merged pull requests as an ${up.role}${up.id === 'vega' ? ' (Android TV focus & D-pad, downloads, Library search, player seekbar)' : up.id === 'scimgateway' ? ' (async group-membership fixes in SOAP & Loki plugins)' : ''}.</li>`)}
            </ul>
          </section>

          <section aria-labelledby="r-skills"><h3 id="r-skills">Skills</h3>
            <dl class="resume-skills">
              ${production.map((g) => html`<div><dt>${g.title}</dt><dd>${g.items.join(', ')}</dd></div>`)}
              <div class="resume-skills-full"><dt>Open source &amp; personal</dt><dd>${other.join(', ')}</dd></div>
            </dl>
          </section>

          <section class="resume-bottom" aria-labelledby="r-edu">
            <div>
              <h3 id="r-edu">Education</h3>
              <p><strong>${education.school}</strong> · ${education.degree}, ${education.period}</p>
            </div>
            <div>
              <h3 id="r-cert">Certifications &amp; Selected Courses</h3>
              <p><strong>${oca.name}</strong>, ${oca.issuer} (${oca.date}) · ${courses.map((c) => `${c.name}, ${c.issuer} (${c.date})`).join('; ')} · Full list: <a href="${site.url}/about/#credentials">${site.url.replace('https://', '')}/about/#credentials</a></p>
            </div>
          </section>
        </article>
      </div>
    </section>`,
  };
}

/* ---------- Contact ---------- */

// Factual summary for people screening candidates. Everything is derived from
// the shared content modules so it cannot drift from the rest of the site.
function recruiterSnapshot() {
  const fact = (label) => heroFacts.find((f) => f.label === label).value;
  const scale = ['identities', 'events', 'throughput']
    .map((id) => metrics.find((m) => m.id === id))
    .map((m) => `${m.value} ${m.label}`)
    .join(' · ');
  const rows = [
    { label: 'Role', value: site.title, note: site.specialization },
    { label: 'Experience', value: html`${yearsSpan()} years`, note: 'Backend engineering since July 2018' },
    { label: 'Leadership', value: fact('Leadership'), note: `Mentored about ${leadership.mentored} engineers; self-reported` },
    { label: 'Location', value: `${site.location} · ${site.timezone}` },
    { label: 'Core stack', value: fact('Core stack') },
    { label: 'Applied in', value: fact('Applied in') },
    { label: 'Scale', value: scale, note: 'Self-reported; team-operated enterprise platforms' },
    { label: 'Open source', value: fact('Open source'), note: 'Merged upstream pull requests, linked from the ledger' },
    { label: 'Education', value: `${education.degree}, ${education.school}` },
  ];
  return html`<aside class="hero-facts snapshot" aria-labelledby="snapshot-title">
    <h2 class="facts-title" id="snapshot-title">Recruiter snapshot</h2>
    <dl>${rows.map((r) => html`<div class="fact"><dt>${r.label}</dt><dd>${r.value}${r.note ? html`<span class="fact-note">${r.note}</span>` : ''}</dd></div>`)}</dl>
    <p class="cta-row">
      <a class="btn btn-primary" href="${site.resumePdf}" download>${icon('download')} Résumé (PDF)</a>
      <a class="btn btn-outline" href="/resume/">Web résumé</a>
      <a class="btn btn-outline" href="/experience/">Experience</a>
    </p>
  </aside>`;
}

export function contactPage() {
  return {
    path: '/contact/',
    title: 'Contact',
    description: 'Contact Hardik Sethi about distributed systems, identity and security engineering, open-source collaboration or engineering work.',
    body: html`${pageHead({
      eyebrow: 'Contact',
      title: 'Let’s build reliable systems.',
      lede: 'Email is the best way to reach me. I read everything and reply when I can add something useful.',
    })}
    <section class="section section-flush">
      <div class="container prose-wide">
        <div class="contact-actions contact-actions-lg">
          <a class="btn btn-primary" href="mailto:${site.email}">${icon('mail')} ${site.email}</a>
          ${copyEmail(site.email)}
          <div class="cta-row">
            ${ext(site.links.linkedin, [icon('linkedin'), 'LinkedIn'], { className: 'btn btn-outline' })}
            ${ext(site.links.github, [icon('github'), 'GitHub'], { className: 'btn btn-outline' })}
          </div>
        </div>
        <div class="snapshot-wrap">${recruiterSnapshot()}</div>
        <h2 class="tier-title">A useful first message</h2>
        ${bulletList([
          'The team, product area and the problem the role works on.',
          'Level and scope of the role, and the location or remote arrangement.',
          'Interview process and timeline, if you already know them.',
          'Anything you need from me, such as a résumé, links or a call.',
        ])}
        <h2 class="tier-title">Other good reasons to write</h2>
        ${bulletList([
          'Backend, distributed systems or platform engineering, in any domain.',
          'Open-source collaboration, including Vega, SCIM Gateway, Porchlight and MCP Label.',
          'Questions about a project, a case study or an article.',
          'Engineering collaboration with teams anywhere in the world.',
        ])}
        <p class="footnote">${humour.contactFootnote}</p>
      </div>
    </section>`,
  };
}

/* ---------- 404 ---------- */

export function notFoundPage() {
  return {
    path: '/404.html',
    title: 'Page not found',
    description: 'The page you were looking for does not exist.',
    robots: 'noindex',
    body: html`<section class="page-head">
      <div class="container">
        <p class="eyebrow">404</p>
        <h1 class="section-title" id="page-title">This page does not exist.</h1>
        <p class="lede">The link may be old or mistyped. ${humour.notFound} These are the places most people are looking for.</p>
        <ul class="bullets">
          <li><a href="/">Home</a></li>
          <li><a href="/work/">Selected work</a></li>
          <li><a href="/open-source/">Open source</a></li>
          <li><a href="/writing/">Writing</a></li>
          <li><a href="/resume/">Résumé</a></li>
        </ul>
      </div>
    </section>`,
  };
}

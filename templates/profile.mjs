import { html, rich } from '../scripts/lib/html.mjs';
import { site, yearsOfExperience, heroFacts, metrics, leadership } from '../content/site.mjs';
import { experience, education, recognition, community } from '../content/experience.mjs';
import { skillGroups, experienceClasses } from '../content/skills.mjs';
import { credentialGroups, credentialNote } from '../content/credentials.mjs';
import { projects } from '../content/projects.mjs';
import { humour } from '../content/humour.mjs';
import { upstreams, adoptedContributions } from '../content/opensource.mjs';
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
  const oca = credentialGroups.find((g) => g.id === 'professional').items[0];
  const profileRows = [
    { label: 'Role', value: `${site.title}, Target Corporation` },
    { label: 'Experience', value: html`${yearsSpan()} years (since Jul 2018)` },
    { label: 'Leadership', value: `Leads ${leadership.teamSize} · mentored about ${leadership.mentored}` },
    { label: 'Location', value: `${site.location} · ${site.timezone}` },
    { label: 'Education', value: `${education.degree}, ${education.school}` },
    { label: 'Active cert', value: `${oca.name} (${oca.date})` },
    { label: 'Open source', value: upstreams.map((u) => u.name).join(' · ') },
  ];
  return {
    path: '/about/',
    title: 'About',
    description: `About Hardik Sethi: ${yearsOfExperience()}+ years of backend and distributed systems engineering, plus AI and MCP developer tooling, open source and self-hosted infrastructure.`,
    body: html`${pageHead({
      sheet: true,
      eyebrow: 'About',
      title: 'Engineering for the moment complexity shows up',
      lede: 'I am a software engineer who enjoys building systems that remain reliable when real-world complexity increases.',
      actions: html`<div class="cta-row"><a class="btn btn-primary" href="/resume/">View resume ${icon('arrow')}</a><a class="btn btn-outline" href="/contact/">Get in touch</a></div>`,
      aside: html`<aside class="hero-facts" aria-labelledby="about-spec-title">
        <h2 class="facts-title" id="about-spec-title"><span>Profile spec</span><span class="mono">OVERVIEW</span></h2>
        <dl>${profileRows.map((r) => html`<div class="fact"><dt>${r.label}</dt><dd>${r.value}</dd></div>`)}</dl>
      </aside>`,
    })}
    <section class="section">
      <div class="container about-bio-grid">
        <div class="prose">
          <p>${rich(`I am a backend and distributed-systems engineer. The domain has changed, from real-time payments at ACI Worldwide to enterprise identity at Target, but the problems have not: durable workflows, partial failure and operational visibility. At Target I lead a team of **${leadership.teamSize}** engineers on the identity lifecycle platform and have mentored about **${leadership.mentored}** engineers.`)}</p>
          <p>I also build AI developer tooling at Target: MCP Hub, an internal portal where engineers discover, test and register Model Context Protocol (MCP) servers, and a prototype MCP server in Kotlin and Spring AI that gives AI assistants bounded, auditable access to identity-platform operations. ${link('/work/mcp-hub/', 'Read the MCP Hub case study')}.</p>
          <p>Outside work I build open-source developer and infrastructure tools such as Porchlight, MCP Label, tailmesh and tslinks, experiment with self-hosted infrastructure, contribute upstream to TwinDesk, Vega and SCIM Gateway, and write about the trade-offs I run into.</p>
          <p class="muted">Based in ${site.location}. Interested in hard backend and platform problems, in any domain.</p>
          <p class="muted aside">${humour.aboutAside}</p>
        </div>
        <div>
          <div class="section-rail">
            <h2 class="ref-tag ref-heading" id="principles">How I work</h2>
          </div>
          <ul class="stepped-grid stepped-2 principles-sheet">${principles.map((p) => html`<li class="stepped-cell"><h3>${p.title}</h3><p>${p.text}</p></li>`)}</ul>
        </div>
      </div>
    </section>

    <section class="section section-band" aria-labelledby="capabilities">
      <div class="container">
        <div class="section-rail">
          <h2 class="ref-tag ref-heading" id="capabilities">Capabilities</h2>
          <span class="mono muted ref-meta">grouped by outcome · no proficiency scores</span>
        </div>
        <p class="cap-intro">Each technology is tagged by how I have used it, so a production stack is not confused with something I am still learning.</p>
        <div class="capability-groups cap-grid">${skillGroups.map(capabilityGroup)}</div>
      </div>
    </section>

    <section class="section" aria-labelledby="credentials">
      <div class="container about-records-grid">
        <div>
          <div class="section-rail">
            <h2 class="ref-tag ref-heading" id="credentials">Credentials</h2>
          </div>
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
        </div>

        <div class="about-side-records">
          <section aria-labelledby="recognition">
            <div class="section-rail">
              <h2 class="ref-tag ref-heading" id="recognition">Recognition</h2>
            </div>
            <p class="muted">Internal recognition from employers. These are not industry awards.</p>
            <ul class="rows">${recognition.map((r) => html`<li class="row"><div class="row-main"><h3>${r.title} <span class="muted">· ${r.org}</span></h3><p>${r.text} ${basisBadge(r.basis)}</p></div></li>`)}</ul>
          </section>

          <section class="about-sub-record" aria-labelledby="community">
            <div class="section-rail">
              <h2 class="ref-tag ref-heading" id="community">Community</h2>
            </div>
            <ul class="rows">${community.map((c) => html`<li class="row"><div class="row-main"><h3>${c.title}</h3><p>${rich(c.text)}</p></div></li>`)}</ul>
          </section>

          <section class="about-sub-record" aria-labelledby="education">
            <div class="section-rail">
              <h2 class="ref-tag ref-heading" id="education">Education</h2>
            </div>
            <p class="edu-block"><strong>${education.school}</strong><br>${education.degree}, ${education.period} · ${education.detail}</p>
          </section>
        </div>
      </div>
    </section>`,
  };
}

/* ---------- Resume ---------- */

export function resumePage() {
  const y = yearsOfExperience();
  const production = skillGroups.map((g) => ({ title: g.title, items: g.items.production ?? [] })).filter((g) => g.items.length);
  const other = ['Go', 'TypeScript', 'Node.js', 'React', 'React Native', 'Swift', 'SwiftUI'];
  const courses = credentialGroups.find((g) => g.id === 'courses').items.filter((c) => c.resume);
  const oca = credentialGroups.find((g) => g.id === 'professional').items[0];
  const pl = projects['porchlight'];
  const ml = projects['mcp-label'];
  const tm = projects['tailmesh'];
  const tl = projects['tslinks'];
  const ossTotal = upstreams.reduce((sum, up) => sum + up.contributions.length, 0);
  const ossSummary = upstreams
    .map((up) => {
      const scope = up.id === 'twindesk' ? 'WebRTC, RTL' : up.id === 'vega' ? 'CarPlay/Auto, TV, downloads' : up.id === 'scimgateway' ? 'async' : '';
      return html`${up.repo} (${up.contributions.length}${scope ? `: ${scope}` : ''})`;
    })
    .flatMap((item, i) => (i === 0 ? [item] : [', ', item]));
  // Two deliberate contact lines; the PDF script adds the phone to the first one. Spaces keep the text readable for scrapers.
  const contactLine = (...items) => html`<p>${items.flatMap((item, i) => (i ? [' ', html`<span class="resume-sep" aria-hidden="true">·</span>`, ' ', item] : [item]))}</p>`;
  return {
    path: '/resume/',
    title: 'Resume',
    description: `Resume of Hardik Sethi, Senior Software Engineer: ${y}+ years in backend and distributed systems, enterprise identity, payments, and MCP and AI tooling.`,
    bodyClass: 'page-resume',
    body: html`<section class="page-head no-print">
      <div class="container">
        ${sectionHead({
          eyebrow: 'Resume · US Letter',
          title: 'Resume',
          lede: 'Text-first and ATS-readable. The downloadable PDF is the same résumé with a phone number added.',
          id: 'page-title',
          level: 1,
        })}
        <div class="cta-row">
          <a class="btn btn-primary" href="${site.resumePdf}" download>${icon('download')} Download resume</a>
          <button type="button" class="btn btn-outline" data-print>${icon('print')} Print this page</button>
          <a class="btn btn-outline" href="/contact/">Contact</a>
        </div>
      </div>
    </section>
    <section class="section section-flush">
      <div class="container">
        <article class="resume" aria-label="Resume of ${site.name}">
          <header class="resume-head">
            <div class="resume-id">
              <h2 class="resume-name">${site.name}</h2>
              <p class="resume-title">${site.title} · ${site.specialization}</p>
            </div>
            <div class="resume-contact">
              ${contactLine(html`<span>${site.location}</span>`, html`<a href="mailto:${site.email}">${site.email}</a>`)}
              ${contactLine(html`<a href="${site.url}">${site.url.replace('https://', '')}</a>`, html`<a href="${site.links.github}">github.com/hardiksethi22</a>`, html`<a href="${site.links.linkedin}">linkedin.com/in/hardiksethi22</a>`)}
            </div>
          </header>

          <section aria-labelledby="r-summary"><h3 id="r-summary">Summary</h3>
            <p>Senior Software Engineer with <strong class="metric">${yearsSpan()}</strong> years building distributed backend systems for enterprise identity, cybersecurity and real-time payments using Java, Spring Boot, Kafka and Temporal. Builds AI developer tooling on the Model Context Protocol (MCP), leads production-facing teams, designs durable workflows and ships open-source tools.</p>
          </section>

          <section aria-labelledby="r-exp"><h3 id="r-exp">Experience</h3>
            ${experience.map((job) => {
              const items = job.resumeBullets ?? [
                ...job.achievements.filter((a) => a.resume !== false).slice(0, 8).map((a) => a.resumeText ?? a.text),
                ...job.responsibilities.slice(0, job.resumeResponsibilities ?? 3),
              ];
              return html`<div class="resume-job">
                <div class="resume-job-head"><p><strong>${job.role}</strong>, ${job.company} <span class="resume-domain">· ${job.domain}</span></p> <p class="resume-dates">${job.start} – ${job.end}</p></div>
                ${bulletList(items)}
              </div>`;
            })}
          </section>

          <section aria-labelledby="r-proj"><h3 id="r-proj">Selected Projects &amp; Open Source</h3>
            <ul class="bullets">
              <li><strong>${pl.name}</strong> (${pl.repo.replace('https://', '')}): Agentless ops console (SSE, Docker, Tailscale ACL, read-only audits); benchmarked in demo mode (up to 25 synthetic hosts): <strong class="metric">p95 ≤ 7 ms</strong>, <strong class="metric">80–134 MB</strong> RSS.</li>
              <li><strong>${ml.name}</strong> (${ml.npm.replace('https://', '')}): Local-first static analyzer turning MCP server configs into permission and install-risk labels for CI and review.</li>
              <li><strong>${tm.name}</strong> (${tm.repo.replace('https://', '')}): Read-only Go CLI/UI for Tailscale topology, ACL/Grants &amp; PacketFilter drift verification, Serve/Funnel exposure checks and offline doctor; CI enforces zero SSH/exec/mutations.</li>
              <li><strong>${tl.name}</strong> (${tl.repo.replace('https://', '')}): Multi-namespace Go golink server on tailscale.com/tsnet and pure-Go SQLite (WAL) with server-side WhoIs read/edit policies, dynamic OAuth namespaces and SSRF-safe health probes.</li>
              <li><strong>Open source</strong>: <strong class="metric">${ossTotal}</strong> merged PRs — ${ossSummary}; +<strong class="metric">${adoptedContributions.length}</strong> TwinDesk 4 credited.</li>
            </ul>
          </section>

          <section aria-labelledby="r-skills"><h3 id="r-skills">Skills</h3>
            <dl class="resume-skills">
              ${production.map((g) => html`<div><dt>${g.title}</dt><dd>${g.items.join(', ')}</dd></div>`)}
              <div class="resume-skills-full"><dt>Systems, web and mobile (personal and open source)</dt><dd>${other.join(', ')}</dd></div>
            </dl>
          </section>

          <section aria-labelledby="r-edu"><h3 id="r-edu">Education &amp; Certifications</h3>
            <div class="resume-job-head"><p><strong>${education.school}</strong> · ${education.degree}</p> <p class="resume-dates">${education.period}</p></div>
            <p class="resume-certs"><strong>Certifications and selected courses:</strong> ${courses.map((c) => `${c.name}, ${c.issuer} (${c.date})`).join('; ')}; ${oca.name}, ${oca.issuer} (${oca.date}) · Full list: <a href="${site.url}/about/#credentials">${site.url.replace('https://', '')}/about/#credentials</a></p>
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
  const scale = ['identities', 'records', 'throughput']
    .map((id) => metrics.find((m) => m.id === id))
    .map((m) => `**${m.value}** ${m.label}`)
    .join(' · ');
  const rows = [
    { label: 'Role', value: site.title, note: site.specialization },
    { label: 'Experience', value: html`${yearsSpan()} years`, note: 'Backend engineering since July 2018' },
    { label: 'Leadership', value: fact('Leadership'), note: `Mentored about **${leadership.mentored}** engineers; self-reported` },
    { label: 'Location', value: `${site.location} · ${site.timezone}` },
    { label: 'Core stack', value: fact('Core stack') },
    { label: 'AI & MCP', value: fact('AI & MCP'), note: 'MCP Hub and an MCP server prototype; details on the work page' },
    { label: 'Applied in', value: fact('Applied in') },
    { label: 'Scale', value: scale, note: 'Self-reported; throughput is from load tests, not production' },
    { label: 'Open source', value: fact('Open source'), note: 'Merged upstream pull requests, linked from the ledger' },
    { label: 'Education', value: `${education.degree}, ${education.school}` },
  ];
  return html`<aside class="hero-facts snapshot" aria-labelledby="snapshot-title">
    <h2 class="facts-title" id="snapshot-title">Recruiter snapshot</h2>
    <dl>${rows.map((r) => html`<div class="fact"><dt>${r.label}</dt><dd>${rich(r.value)}${r.note ? html`<span class="fact-note">${rich(r.note)}</span>` : ''}</dd></div>`)}</dl>
    <p class="cta-row">
      <a class="btn btn-primary" href="${site.resumePdf}" download>${icon('download')} Download resume</a>
      <a class="btn btn-outline" href="/resume/">Web resume</a>
      <a class="btn btn-outline" href="/experience/">Experience</a>
    </p>
  </aside>`;
}

export function contactPage() {
  return {
    path: '/contact/',
    title: 'Contact',
    description: 'Contact Hardik Sethi about distributed systems, identity and security engineering, AI and MCP tooling, open-source collaboration or engineering work.',
    body: html`${pageHead({
      sheet: true,
      eyebrow: 'Contact',
      title: 'Let’s build reliable systems.',
      lede: 'Email is the best way to reach me. I read everything and reply when I can add something useful.',
      actions: html`<div class="contact-hero-actions">
        <div class="cta-row">
          <a class="btn btn-primary" href="mailto:${site.email}">${icon('mail')} ${site.email}</a>
          ${copyEmail(site.email)}
        </div>
        <div class="cta-row">
          ${ext(site.links.linkedin, [icon('linkedin'), 'LinkedIn'], { className: 'btn btn-outline' })}
          ${ext(site.links.github, [icon('github'), 'GitHub'], { className: 'btn btn-outline' })}
        </div>
      </div>`,
      aside: recruiterSnapshot(),
    })}
    <section class="section section-band">
      <div class="container">
        <div class="section-rail">
          <h2 class="ref-tag ref-heading">Before you write</h2>
        </div>
        <div class="stepped-grid stepped-2">
          <div class="stepped-cell">
            <h3>A useful first message</h3>
            ${bulletList([
              'The team, product area and the problem the role works on.',
              'Level and scope of the role, and the location or remote arrangement.',
              'Interview process and timeline, if you already know them.',
              'Anything you need from me, such as a resume, links or a call.',
            ])}
          </div>
          <div class="stepped-cell">
            <h3>Other good reasons to write</h3>
            ${bulletList([
              'Backend, distributed systems or platform engineering, in any domain.',
              'AI and MCP developer tooling: MCP servers, agent tool integration and governed AI access to real systems.',
              'Open-source collaboration, including TwinDesk, Vega, SCIM Gateway, Porchlight, MCP Label, tailmesh and tslinks.',
              'Questions about a project, a case study or an article.',
              'Engineering collaboration with teams anywhere in the world.',
            ])}
          </div>
        </div>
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
          <li><a href="/resume/">Resume</a></li>
        </ul>
      </div>
    </section>`,
  };
}

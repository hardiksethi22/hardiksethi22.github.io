// Central site facts. Every page reads from here so a fact is edited once.

export const site = {
  url: 'https://hardiksethi22.github.io',
  name: 'Hardik Sethi',
  title: 'Senior Software Engineer',
  specialization: 'Backend, Distributed Systems & Infrastructure',
  location: 'India',
  timezone: 'IST (UTC+5:30)',
  resumePdf: '/assets/resume/Hardik-Sethi-Resume.pdf',
  careerStart: { year: 2018, month: 7 }, // Used to compute completed years dynamically.
  email: 'hardiksethi893@gmail.com',
  links: {
    github: 'https://github.com/hardiksethi22',
    linkedin: 'https://www.linkedin.com/in/hardiksethi22/',
    npmMcpLabel: 'https://www.npmjs.com/package/@mcp-label/cli',
  },
  tagline: 'Backend systems built to stay correct under failure.',
  description:
    'Senior Software Engineer with 8+ years building reliable backend and distributed systems, applied to enterprise identity, cybersecurity and real-time payments. Targeting Senior/Staff Backend & Platform roles.',
};

// Whole years completed since career start; never rounds up.
export function yearsOfExperience(now = new Date()) {
  const { year, month } = site.careerStart;
  let years = now.getFullYear() - year;
  if (now.getMonth() + 1 < month) years -= 1;
  return Math.max(years, 0);
}

export const nav = [
  { label: 'Experience', href: '/experience/' },
  { label: 'Work', href: '/work/' },
  { label: 'Open Source', href: '/open-source/' },
  { label: 'Writing', href: '/writing/' },
  { label: 'About', href: '/about/' },
];

export const footerNav = [
  { label: 'Engineering Lab', href: '/lab/' },
  { label: 'Resume', href: '/resume/' },
  { label: 'Contact', href: '/contact/' },
];

// Self-reported team scope; used by the hero, the recruiter snapshot and the experience data.
export const leadership = { teamSize: '3–5', mentored: '10–15' };

export const heroFacts = [
  { label: 'Now', value: 'Senior Software Engineer, Target Corporation', note: 'Jul 2022 – present' },
  { label: 'Leadership', value: `Leads a team of ${leadership.teamSize} engineers`, note: `Mentored about ${leadership.mentored} engineers` },
  { label: 'Before', value: 'Software Engineer II, ACI Worldwide', note: 'Jul 2018 – Jul 2022' },
  { label: 'Focus', value: 'Backend · Distributed systems · Reliability' },
  { label: 'Applied in', value: 'Identity & access · Cybersecurity · Real-time payments' },
  { label: 'Core stack', value: 'Java · Spring Boot · Kafka · Temporal' },
  { label: 'Independent', value: 'Porchlight · MCP Label' },
  { label: 'Open source', value: 'Vega · SCIM Gateway' },
];

// Metrics are self-reported from the résumé and describe team-operated platforms.
export const metrics = [
  {
    id: 'experience',
    value: '{years}+',
    label: 'years of engineering',
    context: 'Backend engineering since July 2018, first in payments at ACI Worldwide and now in enterprise identity at Target.',
  },
  {
    id: 'identities',
    value: '300K+',
    label: 'enterprise identities',
    context: 'Scale of the identity provisioning platform I led work on, spanning 8+ downstream systems.',
  },
  {
    id: 'events',
    value: '100K+',
    label: 'security events a day',
    context: 'Processed by the Java and Spring Boot rogue-access detection and remediation service I built.',
  },
  {
    id: 'throughput',
    value: '~100/s',
    label: 'peak provisioning operations',
    context: 'Approximate peak throughput the provisioning engine supports.',
  },
];

export const metricsNote =
  'Self-reported platform metrics from my résumé (team-operated enterprise platforms, not independently audited). Open-source pull requests link directly to GitHub.';

// Compact unbroken strip rendered directly under the opening hero thesis.
export const telemetry = [
  { value: '{years}+', label: 'years engineering', note: 'since Jul 2018' },
  { value: '300K+', label: 'enterprise identities', note: '8+ downstream systems' },
  { value: '~100/s', label: 'peak provisioning ops', note: 'Temporal · Kafka' },
  { value: '100K+', label: 'security events / day', note: 'detection & remediation' },
  { value: '99.9%', label: 'uptime (BMO)', note: 'ISO 20022 production' },
  { value: '{prs}', label: 'merged OSS PRs', note: 'Vega · SCIM Gateway' },
];

export const pillars = [
  {
    title: 'Durable workflow orchestration',
    text: 'Temporal workflows, Kafka pipelines and idempotent retries designed so partial failure never leaves distributed state unknown.',
    href: '/experience/#target',
    cta: 'Provisioning case study',
  },
  {
    title: 'High-stakes production ownership',
    text: 'Enterprise identity, security remediation and ISO 20022 payment gateways with traceable audits, schema discipline and root-cause triage.',
    href: '/experience/',
    cta: 'Experience',
  },
  {
    title: 'Platform & developer tooling',
    text: 'Shipped open-source tools — Porchlight and @mcp-label/cli — that make infrastructure posture and AI tool permissions inspectable.',
    href: '/work/',
    cta: 'Selected work',
  },
];

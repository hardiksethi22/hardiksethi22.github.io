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
  tagline: 'Building backend systems that stay correct when things go wrong.',
  description:
    'Senior Software Engineer with 8+ years building reliable backend and distributed systems, applied to enterprise identity, cybersecurity and real-time payments. Open-source developer tools and technical writing.',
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
  { label: 'Independent', value: 'The House Tour · MCP Label' },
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
  'Self-reported from my résumé. These describe team-operated enterprise platforms I contributed to and are not independently audited.';

export const pillars = [
  {
    title: 'Durable, event-driven backends',
    text: 'Workflow engines, Kafka pipelines and idempotent retries, built so a partial failure never leaves the system in an unknown state.',
    href: '/experience/#target',
    cta: 'Provisioning case study',
  },
  {
    title: 'Reliability in high-stakes domains',
    text: 'Enterprise identity, security remediation and ISO 20022 payment gateways, where correctness, auditability and production ownership are non-negotiable.',
    href: '/experience/',
    cta: 'Experience',
  },
  {
    title: 'Platform and developer tooling',
    text: 'Independent and open-source tools that make infrastructure and AI tool permissions easier to see and reason about.',
    href: '/work/',
    cta: 'Selected work',
  },
];

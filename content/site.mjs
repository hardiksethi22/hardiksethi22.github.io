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
    'Senior Software Engineer with 8+ years building reliable backend and distributed systems, applied to enterprise identity, cybersecurity and real-time payments, with a current focus on MCP and AI developer tooling. Targeting Senior/Staff Backend & Platform roles.',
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
  { label: 'Leadership', value: `Leads a team of **${leadership.teamSize}** engineers`, note: `Mentored about **${leadership.mentored}** engineers` },
  { label: 'Before', value: 'Software Engineer II, ACI Worldwide', note: 'Jul 2018 – Jul 2022' },
  { label: 'Focus', value: 'Backend · Distributed systems · Reliability' },
  { label: 'Applied in', value: 'Identity & access · Cybersecurity · Real-time payments' },
  { label: 'Core stack', value: 'Java · Spring Boot · Kafka · Temporal' },
  { label: 'AI & MCP', value: 'MCP Hub · MCP servers · Spring AI', note: 'Internal AI developer tooling at Target' },
  { label: 'Independent', value: 'Porchlight · MCP Label · tailmesh · tslinks' },
  { label: 'Open source', value: 'TwinDesk · Vega · SCIM Gateway' },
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
    label: 'employees and store team members',
    context: 'People covered by the identity provisioning platform I led work on. It replaced legacy CA identity software for all employees and store team members and spans 8+ downstream systems.',
  },
  {
    id: 'records',
    value: '100K',
    label: 'access records per detection run',
    context: 'Design capacity of the Java and Spring Boot rogue-access detection and remediation service I built.',
  },
  {
    id: 'throughput',
    value: '30–45/s',
    label: 'provisioning workflows in load tests',
    context: 'Workflow completion rate measured in load tests of the provisioning engine.',
  },
];

export const metricsNote =
  'Self-reported platform metrics from my resume (team-operated enterprise platforms, not independently audited); the throughput figure comes from load tests, not production. Every open-source pull request is linked on the Open source page.';

// Compact unbroken strip rendered directly under the opening hero thesis.
export const telemetry = [
  { value: '{years}+', label: 'years engineering', note: 'since Jul 2018' },
  { value: '300K+', label: 'employees & store team', note: '8+ downstream systems' },
  { value: '30–45/s', label: 'provisioning workflows', note: 'load-tested · Temporal · Kafka' },
  { value: '99.9%', label: 'uptime (BMO)', note: 'ISO 20022 production' },
  { value: '{mcp}', label: 'MCP projects built', note: 'Hub · server · CLI' },
  { value: '{prs}', label: 'merged OSS PRs', note: 'TwinDesk · Vega · SCIM Gateway' },
];

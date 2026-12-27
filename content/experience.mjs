// Experience content. Employer-specific wording is deliberately public-safe:
// no internal service names, topology, access patterns or security controls.

import { leadership } from './site.mjs';

export const experience = [
  {
    id: 'target',
    company: 'Target Corporation',
    role: 'Senior Software Engineer',
    start: 'Jul 2022',
    end: 'Present',
    location: 'India',
    domain: 'Enterprise identity, access governance and cybersecurity',
    resumeResponsibilities: 0,
    summary:
      'I work on the identity lifecycle platform that provisions and removes access across a large enterprise, and on the services that detect and remediate risky access.',
    responsibilities: [
      'Own architecture and code reviews for the identity management engine.',
      'Design durable provisioning workflows with Temporal and Kafka, including retry handling, failure visibility and auditable outcomes.',
      'Build Java and Spring Boot services that detect and remediate rogue access.',
      'Automate access provisioning for managed-device (Chromebook) workflows.',
      'Contribute to internal MCP discovery and developer tooling.',
    ],
    challenges: [
      'Provisioning across many downstream systems makes partial failure the normal case rather than the exception.',
      'Long-running lifecycle operations have to survive restarts and be safe to retry.',
      'Security remediation needs trustworthy detection and a clear record of what was done and why.',
    ],
    achievements: [
      {
        text: 'Led provisioning work for a platform covering 300K+ enterprise identities across 8+ downstream systems, at a peak of roughly 100 operations per second.',
        resumeText: 'Led provisioning architecture and durable Temporal and Kafka workflows for an identity platform covering 300K+ enterprise identities across 8+ downstream systems, at a peak of roughly 100 operations per second, with retry handling, failure visibility and auditable outcomes.',
        basis: 'self-reported',
      },
      {
        text: `Lead a team of ${leadership.teamSize} engineers and have mentored about ${leadership.mentored} engineers.`,
        resumeText: `Lead a team of ${leadership.teamSize} engineers and have mentored about ${leadership.mentored} engineers, owning architecture and code reviews for the identity management engine.`,
        basis: 'self-reported',
      },
      {
        text: 'Built a rogue-access detection and remediation service processing 100K+ events a day.',
        resumeText: 'Built Java and Spring Boot rogue-access detection and remediation services processing 100K+ security events/day with traceable remediation records.',
        basis: 'self-reported',
      },
      {
        text: 'Built daily reporting for segregation-of-duties and sensitive-access risk to support audit readiness.',
        resumeText: 'Built daily SoD and sensitive-access risk reporting delivering recurring, reviewable evidence for audit readiness.',
        basis: 'self-reported',
      },
      { text: 'Security Ninja: embedded product-security champion on my team (internal program), taking part in STRIDE threat modelling for the team’s services.', resumeText: 'Security Ninja: embedded product-security champion on my team (internal program), participating in STRIDE threat modelling.', basis: 'self-reported' },
    ],
    stack: ['Java', 'Spring Boot', 'Temporal', 'Kafka', 'PostgreSQL', 'Oracle', 'REST', 'Docker', 'Kubernetes'],
  },
  {
    id: 'aci',
    company: 'ACI Worldwide',
    role: 'Software Engineer II',
    start: 'Jul 2018',
    end: 'Jul 2022',
    location: 'India',
    domain: 'Real-time payments and payment gateways',
    summary:
      'I built and operated Java payment gateways that translate between channel messages and payment-scheme formats, and I owned production support for a major banking customer.',
    resumeResponsibilities: 0,
    resumeBullets: [
      'Supported 99.9% uptime in the Bank of Montreal production context.',
      'Owned production incident triage and root-cause analysis for Bank of Montreal.',
      'Developed Java ISO 20022 payment gateways for Zelle, NPP, STET, Nedbank and PayNet; delivered custom Zelle and TCH integrations.',
      'Maintained scheme compliance through XSD schema updates, integration testing and production change management.',
    ],
    responsibilities: [
      'Developed Java ISO 20022 payment gateways for rails including Zelle, NPP, STET, Nedbank and PayNet.',
      'Owned production incident triage and root-cause analysis for Bank of Montreal.',
      'Delivered custom integrations for Zelle and TCH.',
      'Kept message handling compliant with scheme schemas through XSD updates and change management.',
      'Took part in production deployment and integration testing.',
    ],
    challenges: [
      'Scheme specifications change on the scheme’s schedule, so gateways need safe, testable schema upgrades.',
      'A payment message has to be transformed without changing its meaning, and every failure needs an explanation.',
      'Production incidents need fast triage that still ends in a real root cause.',
    ],
    achievements: [
      { text: 'Supported 99.9% uptime in the Bank of Montreal production context. This figure applies to that customer context only, not to every rail or system.', resumeText: 'Supported 99.9% uptime in the Bank of Montreal production context.', basis: 'self-reported' },
      { text: 'Think-a-thon winner: internal innovation recognition.', basis: 'self-reported', resume: false },
      { text: 'Best Team at Ideas in Action: prototyped reusable extensions to core payment frameworks (internal recognition).', basis: 'self-reported', resume: false },
    ],
    stack: ['Java', 'ISO 20022', 'XSD', 'Payment gateways', 'Integration testing', 'Production support'],
  },
];

export const education = {
  school: 'Vellore Institute of Technology',
  degree: 'Bachelor of Technology, Information Technology',
  period: '2014 – 2018',
  detail: 'CGPA 8.55 out of 10',
};

export const recognition = [
  {
    title: 'Security Ninja',
    org: 'Target Corporation',
    text: 'An embedded product-security champion role within an internal program, including threat modelling for my team’s services. It is a responsibility, not an industry award.',
    basis: 'self-reported',
  },
  {
    title: 'SPOT and Team Awards',
    org: 'Target Corporation',
    text: 'Internal peer and team recognition.',
    basis: 'self-reported',
  },
  {
    title: 'Think-a-thon winner',
    org: 'ACI Worldwide',
    text: 'Internal innovation event.',
    basis: 'self-reported',
  },
  {
    title: 'Best Team, Ideas in Action',
    org: 'ACI Worldwide',
    text: 'Internal innovation event.',
    basis: 'self-reported',
  },
];

export const community = [
  {
    title: 'Target CSR school revitalization',
    text: 'Led a volunteer effort to repaint classrooms and shared spaces, benefiting 300+ students.',
  },
  {
    title: 'DSCI peer learning',
    text: 'Ongoing learning and peer exchange on cybersecurity frameworks, since December 2022.',
  },
];

export const caseStudies = {
  target: {
    title: 'Engineering reliable identity lifecycle systems at enterprise scale',
    intro:
      'Identity lifecycle work looks simple from the outside: someone joins, changes role or leaves, and their access should follow. In practice each of those events fans out into many systems that fail independently. This is how I think about that problem, at a level of abstraction that is safe to publish.',
    sections: [
      {
        heading: 'The shape of the problem',
        body: 'A single lifecycle event can touch eight or more downstream systems, each with its own latency, rate limits and failure modes. The platform has to be correct when systems are slow, partially available or briefly wrong, and it has to be able to explain afterwards what happened.',
      },
      {
        heading: 'Patterns I rely on',
        items: [
          'Durable execution for long-running provisioning, so a restart resumes work rather than losing it (Temporal).',
          'Event-driven decoupling between the sources of lifecycle events and the workflows that act on them (Kafka).',
          'Explicit retry and backoff policies, with failures surfaced to operators instead of retried silently forever.',
          'An auditable record for every provisioning action, so outcomes can be reviewed after the fact.',
          'A detect-and-remediate loop for rogue access, where detection quality matters as much as the fix.',
        ],
      },
      {
        heading: 'Ownership',
        body: 'Beyond building features, I own architecture decisions for the identity management engine, review code, and mentor engineers on the team. Operating the platform shapes how I design it: failure visibility and runbook-friendly behaviour are design requirements, not afterthoughts.',
      },
      {
        heading: 'What I do not publish',
        body: 'Internal service names, topology, access patterns, source code and security controls are intentionally omitted. The diagram below is a generic pattern, not an architecture diagram of any employer’s system.',
      },
    ],
    diagram: {
      id: 'diagram-identity',
      title: 'Illustrative pattern: durable lifecycle workflow',
      alt: 'Illustrative flow: a lifecycle event enters an event stream, a durable workflow orchestrates provisioning steps with retries against multiple downstream systems, and every step writes to an audit trail that operators can inspect.',
      nodes: ['Lifecycle event', 'Event stream', 'Durable workflow', 'Downstream systems', 'Audit trail and failure visibility'],
    },
  },
  aci: {
    title: 'Building and operating real-time payment infrastructure',
    intro:
      'Payment gateways sit between channels and payment schemes. Their job is to translate faithfully, reject bad input early and leave a trail that explains every outcome. This is a generic account of that work, not a description of any customer or employer architecture.',
    sections: [
      {
        heading: 'What a gateway has to get right',
        items: [
          'ISO 20022 message transformation between channel formats and scheme formats, preserving meaning.',
          'Schema validation against scheme XSDs, so malformed messages fail early with a useful reason.',
          'Rail-specific behaviour for rails such as Zelle, TCH, NPP, STET, Nedbank and PayNet.',
          'Transaction correctness: a message is processed once, acknowledged accurately and reconcilable later.',
        ],
      },
      {
        heading: 'Operating it',
        body: 'Scheme specifications change on the scheme’s schedule, so schema compliance updates and change management were routine work. I took part in production deployments and integration testing, and I owned production incident triage and root-cause analysis for Bank of Montreal, where the documented production context sustained 99.9% uptime.',
      },
      {
        heading: 'What it taught me',
        body: 'Payment systems make correctness concrete. Idempotent handling, precise error reporting and disciplined root-cause analysis are habits I carried into identity engineering, where the same questions (did it happen, did it happen once, can we prove it) apply.',
      },
    ],
    diagram: {
      id: 'diagram-payments',
      title: 'Illustrative pattern: payment gateway message flow',
      alt: 'Illustrative flow: a channel message is validated against a schema, transformed to the scheme format, sent to the payment rail, and the response is mapped back and recorded for reconciliation and audit.',
      nodes: ['Channel message', 'Schema validation', 'Transformation', 'Payment rail', 'Response mapping and audit'],
    },
  },
};

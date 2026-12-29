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
      'I work on the identity lifecycle platform that provisions and removes access across a large enterprise, on the services that detect and remediate risky access, and on internal MCP developer tooling for AI-assisted engineering.',
    // The achievements below carry the MCP and rogue-access work, so it is not repeated here.
    responsibilities: [
      'Own architecture and code reviews for the identity management engine.',
      'Design durable provisioning workflows with Temporal and Kafka, including retry handling, failure visibility and auditable outcomes.',
      'Automate access provisioning for managed-device (Chromebook) workflows.',
    ],
    // Bold markers (**…**) are limited to key figures; see rich() in scripts/lib/html.mjs.
    achievements: [
      {
        text: 'Led provisioning work for the identity platform that replaced legacy CA identity software for **300K+** employees and store team members, across **8+** downstream systems, completing **30–45** provisioning workflows per second in load tests.',
        resumeText: 'Led provisioning architecture for the identity platform that replaced legacy CA identity software for **300K+** employees and store team members: durable Temporal and Kafka workflows with retries, failure visibility and audit trails across **8+** downstream systems, load-tested at **30–45** workflows per second.',
        basis: 'self-reported',
      },
      {
        text: 'Primary author of MCP Hub, an internal developer portal where engineers discover, try and register MCP servers, built with a small team: a searchable catalog, a live tool playground, registration through pull requests and latency and error analytics. It began as a hackathon project and kept earning positive feedback from many teams afterwards.',
        resumeText: 'Primary author of MCP Hub, an internal Next.js and TypeScript portal that makes MCP servers discoverable and testable: Git-backed catalog, live tool playground, registration through pull requests so changes get code review, and latency and error analytics. Began as a hackathon project and kept earning positive feedback from many teams afterwards.',
        basis: 'self-reported',
      },
      {
        text: 'Designed and built a prototype MCP server in Kotlin and Spring AI that lets AI assistants work with identity-platform operations through bounded, auditable tools. It started at an internal hackathon and was hardened afterwards.',
        resumeText: 'Designed and built a prototype Kotlin and Spring AI MCP server that exposes identity-platform operations to AI assistants as bounded, auditable tools.',
        basis: 'self-reported',
      },
      {
        text: 'Authored the architecture and implementation plan for a configuration-driven SCIM 2.0 connector framework, designed so that onboarding a new SaaS provider is a configuration change rather than a code change or deployment.',
        basis: 'self-reported',
        resume: false,
      },
      {
        text: `Lead a team of **${leadership.teamSize}** engineers and have mentored about **${leadership.mentored}** engineers.`,
        resumeText: `Lead **${leadership.teamSize}** engineers, have mentored about **${leadership.mentored}**, and own architecture and code reviews for the identity management engine.`,
        basis: 'self-reported',
      },
      {
        text: 'Built a rogue-access detection and remediation service designed to evaluate up to **100K** access records per run.',
        resumeText: 'Built Java and Spring Boot services that detect and remediate rogue access, designed for up to **100K** access records per run with traceable remediation records, plus daily SoD and sensitive-access risk reporting for audit readiness.',
        basis: 'self-reported',
      },
      {
        text: 'Built daily reporting for segregation-of-duties and sensitive-access risk to support audit readiness.',
        basis: 'self-reported',
        resume: false,
      },
      { text: 'Security Ninja: embedded product-security champion on my team (internal program), taking part in STRIDE threat modeling for the team’s services.', resumeText: 'Security Ninja: embedded product-security champion on my team (internal program), participating in STRIDE threat modeling.', basis: 'self-reported' },
    ],
    stack: ['Java', 'Spring Boot', 'Temporal', 'Kafka', 'Spring AI', 'MCP', 'Kotlin', 'Next.js', 'PostgreSQL', 'Oracle', 'REST', 'Docker', 'Kubernetes'],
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
      'Owned production incident triage and root-cause analysis for Bank of Montreal, supporting **99.9%** uptime in that production context.',
      'Developed Java ISO 20022 payment gateways for Zelle (US), NPP (Australia), STET (France), Nedbank (South Africa) and PayNet (Malaysia); delivered custom Zelle and TCH integrations.',
      'Maintained scheme compliance through XSD schema updates, integration testing and production change management.',
    ],
    responsibilities: [
      'Developed Java ISO 20022 payment gateways for rails including Zelle, NPP, STET, Nedbank and PayNet.',
      'Owned production incident triage and root-cause analysis for Bank of Montreal.',
      'Delivered custom integrations for Zelle and TCH.',
      'Kept message handling compliant with scheme schemas through XSD updates and change management.',
      'Took part in production deployment and integration testing.',
    ],
    achievements: [
      { text: 'Supported **99.9%** uptime in the Bank of Montreal production context. This figure applies to that customer context only, not to every rail or system.', resumeText: 'Supported **99.9%** uptime in the Bank of Montreal production context.', basis: 'self-reported' },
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
    text: 'An embedded product-security champion role within an internal program, including threat modeling for my team’s services. It is a responsibility, not an industry award.',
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
    text: 'Led a volunteer effort to repaint classrooms and shared spaces, benefiting **300+** students.',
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
      'Identity lifecycle work looks simple from the outside: someone joins, changes role or leaves, and their access should follow. In practice each of those events fans out into many systems that fail independently.',
    sections: [
      {
        heading: 'The shape of the problem',
        body: 'A single lifecycle event can touch **eight or more** downstream systems, each with its own latency, rate limits and failure modes. The platform has to be correct when systems are slow, partially available or briefly wrong, and it has to be able to explain afterwards what happened.',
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
      'Payment gateways sit between channels and payment schemes. Their job is to translate faithfully, reject bad input early and leave a trail that explains every outcome.',
    sections: [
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

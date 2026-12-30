// Capabilities are organized by the outcome they support and by how I have
// used them. There are no proficiency scores: the class of experience is the
// signal. Classes: production, opensource, personal, exploring.

export const experienceClasses = {
  production: 'Professional production',
  opensource: 'Open source',
  personal: 'Personal projects',
  exploring: 'Currently exploring',
};

export const skillGroups = [
  {
    id: 'backend',
    title: 'Backend and distributed systems',
    outcome: 'Services and workflows that keep working when dependencies are slow or failing.',
    proof: [
      { label: 'Identity platform', href: '/experience/#target' },
      { label: 'Payment gateways', href: '/experience/#aci' },
    ],
    items: {
      production: ['Java 8, 11, 17 and 21', 'Spring Boot', 'Hibernate/JPA', 'REST APIs', 'GraphQL', 'Microservices', 'Temporal', 'Kafka', 'Event-driven architecture', 'Redis'],
      personal: ['Go (tailmesh, tslinks)', 'TypeScript and Node.js (Porchlight, MCP Label)'],
    },
  },
  {
    id: 'ai',
    title: 'AI and agentic tooling',
    outcome: 'Giving AI assistants safe, inspectable access to real systems, and making AI tool permissions understandable.',
    proof: [
      { label: 'MCP Hub', href: '/work/mcp-hub/' },
      { label: 'MCP Label', href: '/work/mcp-label/' },
      { label: 'Writing', href: '/writing/' },
    ],
    items: {
      production: ['Model Context Protocol (MCP)', 'MCP Hub (Next.js, React, TypeScript)', 'MCP server prototype (Kotlin, Spring AI)', 'AI-assistant tool integration'],
      personal: ['MCP security analysis (MCP Label)', 'Gemini API (AI Photo Selector)'],
      exploring: ['Google Agent Development Kit'],
    },
  },
  {
    id: 'data',
    title: 'Data and persistence',
    outcome: 'Choosing storage that matches the access pattern and the failure model.',
    proof: [{ label: 'Experience', href: '/experience/' }],
    items: {
      production: ['PostgreSQL', 'Oracle', 'MongoDB', 'SQL'],
      personal: ['SQLite (tslinks, TagTrail, Storage Compass)'],
    },
  },
  {
    id: 'infrastructure',
    title: 'Infrastructure and platform',
    outcome: 'Reproducible deployment and an environment that is safe to experiment in.',
    proof: [
      { label: 'Engineering lab', href: '/lab/' },
      { label: 'Porchlight', href: '/work/porchlight/' },
      { label: 'tailmesh', href: '/work/#tailmesh' },
      { label: 'tslinks', href: '/work/#tslinks' },
    ],
    items: {
      production: ['Docker', 'Kubernetes', 'GCP and GKE', 'CI/CD', 'Git'],
      personal: ['Linux', 'Docker Compose', 'Tailscale (tsnet, ACL/Grants) and WireGuard', 'Infrastructure automation', 'Oracle Cloud ARM'],
    },
  },
  {
    id: 'security',
    title: 'Security and identity',
    outcome: 'Access that is granted correctly, removed reliably and explainable afterwards.',
    proof: [
      { label: 'Identity case study', href: '/experience/#target' },
      { label: 'SCIM Gateway', href: '/open-source/#scimgateway' },
      { label: 'MCP Label', href: '/work/mcp-label/' },
      { label: 'tailmesh', href: '/work/#tailmesh' },
    ],
    items: {
      production: ['IAM', 'Identity provisioning', 'Access governance', 'Cybersecurity engineering', 'Security remediation'],
      opensource: ['SCIM'],
      personal: ['MCP security', 'Tailscale ACL/Grants verification and SSRF guards'],
    },
  },
  {
    id: 'reliability',
    title: 'Observability and reliability',
    outcome: 'Systems that show what they are doing and fail in ways operators can understand.',
    proof: [
      { label: 'Identity case study', href: '/experience/#target' },
      { label: 'Porchlight', href: '/work/porchlight/' },
    ],
    items: {
      production: ['Grafana', 'Micrometer', 'Prometheus', 'JUnit', 'WireMock', 'Production troubleshooting'],
      personal: ['Real-time telemetry and failure isolation'],
    },
  },
  {
    id: 'tooling',
    title: 'Product and developer tooling',
    outcome: 'Tools that make complex systems easier to understand.',
    proof: [
      { label: 'TwinDesk contributions', href: '/open-source/#twindesk' },
      { label: 'Vega contributions', href: '/open-source/#vega' },
      { label: 'MCP Label', href: '/work/mcp-label/' },
      { label: 'TagTrail', href: '/work/#tagtrail' },
    ],
    items: {
      opensource: ['TypeScript', 'React Native'],
      personal: ['React', 'Swift and SwiftUI'],
    },
  },
];

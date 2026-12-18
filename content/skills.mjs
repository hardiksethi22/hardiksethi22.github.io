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
      personal: ['TypeScript and Node.js (The House Tour, MCP Label)'],
      exploring: ['Spring AI', 'Kotlin'],
    },
  },
  {
    id: 'data',
    title: 'Data and persistence',
    outcome: 'Choosing storage that matches the access pattern and the failure model.',
    proof: [{ label: 'Experience', href: '/experience/' }],
    items: {
      production: ['PostgreSQL', 'Oracle', 'MongoDB', 'SQL'],
      personal: ['SQLite (TagTrail, Storage Compass)'],
    },
  },
  {
    id: 'infrastructure',
    title: 'Infrastructure and platform',
    outcome: 'Reproducible deployment and an environment that is safe to experiment in.',
    proof: [
      { label: 'Engineering lab', href: '/lab/' },
      { label: 'The House Tour', href: '/work/the-house-tour/' },
    ],
    items: {
      production: ['Docker', 'Kubernetes', 'GCP and GKE', 'CI/CD', 'Git'],
      personal: ['Linux', 'Docker Compose', 'Tailscale and WireGuard', 'Infrastructure automation', 'Oracle Cloud ARM'],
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
    ],
    items: {
      production: ['IAM', 'Identity provisioning', 'Access governance', 'Cybersecurity engineering', 'Security remediation'],
      opensource: ['SCIM'],
      personal: ['MCP security'],
    },
  },
  {
    id: 'reliability',
    title: 'Observability and reliability',
    outcome: 'Systems that show what they are doing and fail in ways operators can understand.',
    proof: [
      { label: 'Identity case study', href: '/experience/#target' },
      { label: 'The House Tour', href: '/work/the-house-tour/' },
    ],
    items: {
      production: ['Grafana', 'Micrometer', 'Prometheus', 'JUnit', 'WireMock', 'Production troubleshooting', 'Workflow resilience'],
      personal: ['Real-time telemetry and failure isolation'],
    },
  },
  {
    id: 'tooling',
    title: 'Product and developer tooling',
    outcome: 'Tools that make complex systems easier to understand.',
    proof: [
      { label: 'Vega contributions', href: '/open-source/#vega' },
      { label: 'MCP Label', href: '/work/mcp-label/' },
      { label: 'TagTrail', href: '/work/#tagtrail' },
    ],
    items: {
      production: ['Model Context Protocol (internal developer tooling)'],
      opensource: ['TypeScript', 'React Native'],
      personal: ['React', 'Swift and SwiftUI', 'Developer automation'],
      exploring: ['AI agent frameworks (Spring AI, Google ADK)'],
    },
  },
];

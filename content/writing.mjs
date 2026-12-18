// External articles are listed with metadata only. A `url` is added only once
// the original publication link has been retrieved and verified; until then
// the site links to the LinkedIn profile instead of guessing a URL.

export const externalArticles = [
  {
    slug: 'mcp-server-spring-ai-kotlin',
    title: 'Building an MCP server with Spring AI and Kotlin',
    date: '2026-03-22',
    venue: 'LinkedIn',
    url: null,
    tags: ['MCP', 'Spring AI', 'Kotlin', 'AI governance'],
    summary:
      'How to expose application capabilities to AI agents through a Model Context Protocol server while keeping the interface governed: read-only tools, explicit access boundaries, authorization, observability and the checks that matter before calling it production-ready.',
  },
  {
    slug: 'local-and-server-side-caching',
    title: 'Local and server-side caching',
    date: '2025-02-01',
    venue: 'LinkedIn',
    url: null,
    tags: ['Caching', 'Performance', 'Scalability', 'Architecture'],
    summary:
      'A comparison of caching in the application process and in a shared server-side cache, focusing on performance, scalability and the trade-offs that decide which layer fits a workload.',
  },
  {
    slug: 'kafka-vs-message-queues',
    title: 'Kafka vs. traditional message queues',
    date: '2025-01-27',
    venue: 'LinkedIn',
    url: null,
    tags: ['Kafka', 'Messaging', 'Event streaming', 'Architecture'],
    summary:
      'How event streaming differs from traditional message queues, which workloads suit each model, and the engineering trade-offs involved in choosing between them.',
  },
];

export const writingNote =
  'Original links are being verified. Until each one is confirmed, articles point to my LinkedIn profile rather than a guessed address.';

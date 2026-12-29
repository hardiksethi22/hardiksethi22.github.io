// AI and MCP engineering work for the home page. Descriptions are deliberately
// conceptual and short: no internal figures, URLs, hostnames or controls.
// Every entry is counted in the home page telemetry.

export const aiWork = [
  {
    id: 'mcp-hub',
    name: 'MCP Hub',
    kind: 'Internal developer portal · Target',
    text: 'I am the primary author of a portal where engineers discover, test and register MCP servers. It began as a hackathon project and kept earning positive feedback from many teams afterwards.',
    href: '/work/mcp-hub/',
    cta: 'Read the case study',
  },
  {
    id: 'identity-mcp',
    name: 'Identity-operations MCP server',
    kind: 'Prototype · Target',
    text: 'I designed and built a prototype that lets AI assistants work with identity-platform operations through bounded, auditable tools. It started at an internal hackathon.',
    href: '/work/mcp-hub/#identity-operations-mcp-server',
    cta: 'Read about the MCP server',
  },
  {
    id: 'mcp-label',
    name: 'MCP Label',
    kind: 'Open source · published on npm',
    text: 'A local-first CLI that explains the likely permissions and install risks of MCP servers.',
    href: '/work/mcp-label/',
    cta: 'Read the case study',
  },
];

export const aiProjectCount = aiWork.length;

export const aiIntro =
  'Developer tooling for the Model Context Protocol (MCP), the open standard that connects AI assistants to external tools and data. The Target projects are internal, so they are described without internal detail.';

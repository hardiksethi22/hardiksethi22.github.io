// Project content. Every capability listed here was checked against the
// repository or package at the time of writing; see README for the process.
// `internal: true` marks work done at an employer: it has no public repository,
// demo or screenshots, and is described conceptually with no internal figures.

export const projects = {
  'mcp-hub': {
    tier: 1,
    slug: 'mcp-hub',
    name: 'MCP Hub',
    headline: 'A developer portal for discovering, testing and registering MCP servers',
    metaTitle: 'MCP Hub: internal MCP developer portal',
    metaDescription:
      'Case study of MCP Hub, an internal portal for discovering, testing and registering Model Context Protocol servers, and of a Kotlin MCP server prototype.',
    summary:
      'An internal developer portal where engineers find, try and register Model Context Protocol (MCP) servers: a searchable catalog, a live tool playground, registration through pull requests and latency and error analytics.',
    status: 'Internal at Target · primary author · Next.js and TypeScript',
    internal: true,
    stack: ['Next.js', 'React', 'TypeScript', 'Model Context Protocol', 'Kotlin', 'Spring AI'],
    highlights: [
      'Searchable catalog of MCP servers, with Git as the source of truth and a crawler that finds servers automatically.',
      'Server pages with tools, health, ownership and quick-connect snippets.',
      'Live playground: forms generated from each tool’s schema, request history and cURL export.',
      'Registration through pull requests, so adding a server is reviewed like code.',
      'Latency and error analytics, and search across the tools of every server.',
    ],
    caseStudy: {
      lead: 'An internal developer portal that makes MCP servers discoverable, inspectable and testable, and a prototype MCP server that gives AI assistants bounded access to identity-platform operations.',
      sections: [
        {
          heading: 'The engineering problem',
          body: 'As teams expose internal systems to AI assistants through Model Context Protocol (MCP) servers, the servers multiply quickly. Engineers need to know which servers exist, what tools each one offers, who owns it, whether it is healthy and how to connect a client to it. Without one place to look, that knowledge lives in people’s heads and AI integrations are hard to review.',
        },
        {
          heading: 'What MCP Hub does',
          items: [
            'A searchable catalog of MCP servers, using Git as the source of truth and a repository crawler to find servers automatically.',
            'Server pages that show each server’s tools, health and ownership, with quick-connect snippets for common clients.',
            'A playground that builds a form from each tool’s schema and calls the live server, with request history and cURL export.',
            'A registration wizard that opens a pull request, so adding or changing a server goes through review.',
            'Latency and error analytics per server, and search across the tools of every server.',
          ],
        },
        {
          heading: 'Design decisions',
          items: [
            'Git is the source of truth for the catalog, so every change to it is reviewable, attributable and reversible.',
            'Registration is a pull request rather than a form that writes directly, so governance reuses the review process engineers already trust.',
            'Forms are generated from tool schemas, so the playground works with any MCP server without hand-built screens.',
            'Crawling and explicit registration work together: the crawler finds servers nobody registered, and registration adds the ownership and context a crawler cannot infer.',
          ],
        },
        {
          heading: 'Origin and reception',
          body: 'MCP Hub began as a hackathon project and kept earning positive feedback from many teams after the hackathon. That feedback is qualitative and self-reported, and I do not publish usage numbers.',
        },
        {
          heading: 'Identity-operations MCP server',
          body: 'Alongside the portal I designed and built a prototype MCP server, in Kotlin and Spring AI, that lets AI assistants work with identity-platform operations. It began at an internal hackathon and was hardened afterwards for operational use, with caching, metrics and audit logging. It is a prototype and has not been rolled out as a deployed production service.',
          items: [
            'Tools are grouped by domain (provisioning, connector health, audit and compliance, reconciliation and user identity), so each tool has a narrow, explainable purpose.',
            'A triage tool chains individual checks into a single root-cause diagnosis.',
          ],
        },
        {
          heading: 'My role',
          body: 'I am the primary author of MCP Hub and built it with a small team. I designed and built the identity-operations MCP server myself. Both are internal to Target.',
        },
        {
          heading: 'Limits and what I do not publish',
          items: [
            'Both projects are internal, so there is no public repository, demo or screenshot.',
            'Internal names, endpoints, counts, adoption figures and security controls are omitted. I do not claim usage numbers for either project.',
          ],
        },
      ],
    },
    diagram: {
      id: 'diagram-mcp-hub',
      title: 'Illustrative pattern: from discovery to a working connection',
      alt: 'Illustrative flow: an engineer finds an MCP server in the catalog, inspects its tools and owner, tries a tool in the playground, connects a client and registers or updates the server through a reviewed pull request.',
      nodes: ['Discover in the catalog', 'Inspect tools and ownership', 'Try a tool in the playground', 'Connect a client', 'Register or update by pull request'],
      note: 'A generic pattern for illustration. It is not an architecture diagram of any Target system.',
    },
  },
  'porchlight': {
    tier: 1,
    slug: 'porchlight',
    name: 'Porchlight',
    headline: 'One command center for distributed infrastructure',
    metaTitle: 'Porchlight: infrastructure command center',
    metaDescription:
      'Case study of Porchlight, a self-hosted operations platform for infrastructure observability, network topology and security auditing.',
    summary:
      'Agentless, YAML-configured ops console (single Node.js process, no database) that streams SSH and Docker telemetry over SSE with per-host failure isolation, builds a Tailscale ACL reachability graph, and runs read-only security audits with Privacy Mode redaction.',
    status: 'Pre-1.0 · single maintainer · MIT',
    stack: ['TypeScript', 'Node.js', 'React', 'React Flow', 'xterm.js', 'Docker', 'Tailscale', 'SSE', 'WebSocket'],
    repo: 'https://github.com/hardiksethi22/porchlight',
    demo: 'https://hardiksethi22.github.io/porchlight/',
    docs: {
      readme: 'https://github.com/hardiksethi22/porchlight#readme',
      architecture: 'https://github.com/hardiksethi22/porchlight/blob/main/ARCHITECTURE.md',
      threatModel: 'https://github.com/hardiksethi22/porchlight/blob/main/docs/threat-model.md',
      performance: 'https://github.com/hardiksethi22/porchlight/blob/main/docs/performance.md',
    },
    highlights: [
      'Multi-host telemetry streamed to the browser over Server-Sent Events.',
      'Tailmesh: a live Tailscale graph with a reachability matrix derived from your ACL policy.',
      'Read-only security audit with evidence and copyable remediation commands.',
      'Privacy Mode masks addresses, hostnames and paths so every view is safe to screenshot.',
      'Per-host failure isolation: an unreachable host degrades only the cards that depend on it.',
    ],
    caseStudy: {
      lead: 'My flagship independent project: a config-driven dashboard I built for a real multi-node homelab and then hardened as a reusable open-source tool.',
      sections: [
        {
          heading: 'The problem',
          body: 'A multi-host environment spreads its state across many tools: container UIs, host monitors, log viewers, VPN consoles and SSH sessions. Questions that cross those layers, such as whether a service is down because its host is down or because the network path changed, mean switching between tools and correlating by hand.',
        },
        {
          heading: 'Why existing tools were not enough',
          body: 'Homelab tools tend to cover one layer each: launchers, container managers, host monitors, log viewers. The project’s own README is explicit that it does not replace them. What it adds is the connection between the layers.',
          items: [
            'Network-aware: Tailscale is a first-class data source, so you see direct versus relayed connections and what your ACL policy says should be reachable.',
            'Security posture next to health: findings link to the host and service they affect.',
            'Administration in context: logs, terminals, files and findings are one click from where a problem shows up.',
            'One YAML file, no agents and no telemetry: it uses the SSH, Docker API and Tailscale CLI that already exist.',
          ],
        },
        {
          heading: 'Architecture',
          body: 'One Node.js process serves a React single-page app and a JSON and streaming API. There is no database, message broker or worker process, and the server has eight runtime dependencies. That keeps it small enough to run beside the services it watches.',
        },
        {
          heading: 'Real-time communication',
          body: 'Telemetry reaches the browser over Server-Sent Events, which fits one-way streams and reconnects cleanly. WebSockets are used only where the traffic is genuinely bidirectional or high-volume: interactive terminals and log streaming. Sequence numbers stop a slow poll from overwriting a newer snapshot, and if the stream drops the UI keeps the last data, shows its age and reconnects with backoff.',
        },
        {
          heading: 'Failure isolation',
          body: 'Each host is collected with its own deadline, so one slow or unreachable machine cannot stall the rest.',
          items: [
            'An offline or slow host is marked unavailable with the reason and last-seen time; other hosts are collected normally.',
            'A failed Docker endpoint falls back to Docker over SSH where configured.',
            'If the Tailscale CLI or API fails, the policy becomes unknown and the UI says so.',
            'A failing audit check reports its own error and the run completes.',
          ],
        },
        {
          heading: 'Security boundaries',
          body: 'It is an administration tool: anyone who can use it can open SSH sessions as the configured users, so access is treated like SSH access.',
          items: [
            'Binds to loopback (127.0.0.1 and ::1) and runs read-only by default (READ_ONLY=true), refusing to run in live mode on another address unless authentication is configured.',
            'Host and Origin checks, rate-limited logins, strict SSH host-key verification and a strict Content Security Policy.',
            'File access is confined, with sensitive files refused by default.',
            'The container is a two-stage build on a digest-pinned base and runs as non-root on a read-only filesystem, and Docker access goes through a read-only socket proxy.',
            'Privacy Mode is visual redaction for sharing screenshots; it is not an access control.',
          ],
        },
        {
          heading: 'Trade-offs I made',
          items: [
            'SSH-based collection means nothing to install on monitored hosts, at the cost of depending on SSH reachability and per-host timeouts.',
            'A single process with no database keeps operations simple, but it is a single point of failure by design.',
            'A single admin role keeps the model simple, at the cost of per-user authorization.',
            'The audit is read-only. Remediation is a copyable command, not an automated change.',
          ],
        },
        {
          heading: 'Engineering lessons',
          body: 'The project’s own invariants capture what building it reinforced.',
          items: [
            'Unknown stays unknown: a missing metric is never shown as 0, and an unknown policy result is never shown as allowed or denied.',
            'Data from monitored hosts is data, never interpolated into shell commands.',
            'Document the residual risks, in the threat model and in the open items below.',
            'Measure before claiming. In demo mode with up to 25 synthetic hosts, the repository’s benchmarks recorded 80–134 MB server RSS and a p95 of 7 ms or less for the overview endpoint; the cost of real SSH and Docker collection has not been measured.',
          ],
        },
        {
          heading: 'Documented open items',
          body: 'These come from the project’s threat model and status notes. They are not implemented.',
          items: [
            'Per-user authorization instead of a single admin role.',
            'Closing the time-of-check/time-of-use gap in remote file reads.',
            'An independent security review.',
            'More feedback from real deployments: automated tests use mocks, fixtures and synthetic data.',
          ],
        },
      ],
    },
    architecture: {
      id: 'diagram-porchlight',
      title: 'High-level architecture (from the repository’s ARCHITECTURE.md)',
      lanes: [
        {
          label: 'Browser',
          boxes: [
            { title: 'React single-page app', sub: 'React Flow graphs · xterm.js terminals' },
            { title: 'Privacy Mode', sub: 'client-side masking' },
          ],
        },
        {
          label: 'Application server',
          sub: 'one Node.js process',
          boxes: [
            { title: 'Config boundary', sub: 'YAML validated by zod · sanitized before it reaches the browser' },
            { title: 'Collectors', sub: 'poll only while a client is subscribed' },
            { title: 'Guards', sub: 'auth · Host and Origin checks · rate limits' },
            { title: 'Infrastructure adapters', sub: 'SSH · Docker · Tailscale · HTTP probes' },
          ],
        },
        {
          label: 'Your infrastructure',
          boxes: [
            { title: 'Hosts', sub: 'over SSH' },
            { title: 'Containers', sub: 'Docker API via read-only socket proxy' },
            { title: 'Tailnet', sub: 'Tailscale CLI or API' },
            { title: 'Services', sub: 'health endpoints' },
          ],
        },
      ],
      links: ['JSON API · SSE telemetry · WebSocket terminals and logs', 'SSH · Docker API · Tailscale · HTTP'],
    },
    // The overview screenshot is the page hero, so it is not repeated here.
    screenshots: [
      { file: 'tailmesh', title: 'Tailmesh', caption: 'A Tailscale graph with direct and relayed paths, subnet routers and ACL-derived reachability.' },
      { file: 'audit', title: 'Security Audit', caption: 'Read-only posture checks with evidence, severity and remediation guidance.' },
      { file: 'host-details', title: 'Host details', caption: 'A slide-over with status, load, memory, thermals, health checks and mounted storage.' },
      { file: 'privacy', title: 'Privacy Mode', caption: 'The overview with identifying names and addresses masked, ready to share.' },
      { file: 'apps', title: 'Apps', caption: 'Services by category with five-state health checks and update tracking.' },
      { file: 'flows', title: 'Flows', caption: 'Interactive diagrams of how stacks fit together.' },
    ],
    screenshotNote: 'All screenshots come from the built-in demo mode and use synthetic data.',
  },

  'mcp-label': {
    tier: 1,
    slug: 'mcp-label',
    name: 'MCP Label',
    headline: 'Making AI tool permissions understandable',
    metaDescription:
      'Case study of MCP Label, a local-first CLI that statically analyzes Model Context Protocol configs and explains likely permissions and install risks.',
    summary:
      'A local-first tool that analyzes Model Context Protocol server configurations and communicates likely permissions, installation risks and security considerations in a readable format.',
    status: 'Early (0.x) · MIT · published on npm',
    stack: ['TypeScript', 'Node.js', 'npm', 'Model Context Protocol', 'Policy as code', 'GitHub Actions'],
    repo: 'https://github.com/hardiksethi22/mcp-label',
    npm: 'https://www.npmjs.com/package/@mcp-label/cli',
    highlights: [
      'Static analysis of MCP configs for filesystem, shell, credential, cloud and browser-style capabilities.',
      'Install-risk checks such as unpinned packages, mutable Docker tags and privileged containers.',
      'Policy as code, with exit codes for use in CI.',
      'Terminal, JSON, Markdown and SVG exports.',
      'Local-first: configs are not sent anywhere, there is no telemetry and secret values are not printed.',
    ],
    caseStudy: {
      lead: 'A developer security tool for AI governance: it makes the access boundaries of AI tool integrations readable before you install them.',
      sections: [
        {
          heading: 'The engineering problem',
          body: 'AI integrations can connect models to files, repositories, databases, browsers, SaaS tools and cloud accounts. That power is useful, but the access boundaries and installation risks are not always obvious. Looking at an MCP config, it is hard to tell which files a server can touch, whether it can write or delete, whether it receives credentials, whether it can run shell commands, or whether an image or package is unpinned.',
        },
        {
          heading: 'How the tool helps',
          body: 'MCP Label reads the configuration and turns it into a label: a capability and risk summary, per-server findings, and concrete recommendations such as pinning versions, narrowing filesystem scope or using read-only credentials. The framing is a nutrition label for AI tools.',
        },
        {
          heading: 'Capabilities',
          items: [
            'Static analysis of configuration, with a permission ontology and scoring.',
            'Install-risk detection: unpinned npx packages, mutable Docker tags, privileged containers, host networking, broad mounts and secrets passed through environment variables.',
            'Policy as code: deny rules and requirements in YAML, checked with a policy command that sets the exit code.',
            'Hardening suggestions, config diffs and an init command to scaffold a policy.',
            'Exports to JSON, Markdown, SVG and terminal output.',
            'A GitHub Action package for CI use.',
            'Opt-in runtime inspection, kept separate from the default static path.',
          ],
        },
        {
          heading: 'Design decisions',
          items: [
            'Local-first by default: it does not execute MCP servers, send configs anywhere or collect telemetry.',
            'Environment values are redacted; only variable names are reported.',
            'The label separates capability impact from effective risk and publisher trust, so “can do a lot” is not conflated with “is malicious”.',
            'Runtime inspection is opt-in because it can start servers.',
          ],
        },
        {
          heading: 'Limitations',
          items: [
            'Static analysis does not prove that an MCP server is safe or unsafe. It is a heuristic review aid.',
            'A high-impact result is not evidence of malice, and a clean result is not evidence of safety.',
            'Static analysis cannot verify the contents of a local script a server launches.',
            'The web viewer and VS Code extension are listed as future work in the repository. There is no IDE integration today.',
            'There is no adoption data to report. I do not claim downloads, users or enterprise deployments.',
          ],
        },
      ],
    },
    architecture: {
      id: 'diagram-mcp-label',
      title: 'Architecture overview (packages in the repository)',
      lanes: [
        {
          label: 'Inputs',
          boxes: [
            { title: 'MCP config', sub: 'JSON from your client or a path you give' },
            { title: 'Policy file', sub: 'optional YAML' },
          ],
        },
        {
          label: 'Analysis',
          sub: '@mcp-label/core · @mcp-label/rules',
          boxes: [
            { title: 'Parse and normalize', sub: 'servers, commands, args, env names' },
            { title: 'Infer capabilities', sub: 'permission ontology' },
            { title: 'Apply rule packs', sub: 'base · OWASP · enterprise' },
            { title: 'Score', sub: 'impact · risk · hardening · trust' },
          ],
        },
        {
          label: 'Outputs',
          sub: '@mcp-label/cli',
          boxes: [
            { title: 'Terminal label', sub: 'human-readable' },
            { title: 'JSON · Markdown · SVG', sub: 'machine-readable and shareable' },
            { title: 'Policy exit code', sub: 'fail a CI job on deny' },
          ],
        },
      ],
      links: ['read locally', 'render and export'],
      note: 'An opt-in inspector package can start servers to observe them at runtime. It is separate from this default static path.',
    },
    command: 'npx @mcp-label/cli scan --no-discover --config ./risky.mcp.json',
    commandNote:
      'Run against examples/risky.mcp.json from the repository, a deliberately risky synthetic config with four servers. It exited with status 0 on 4 servers. The output below is an excerpt of the real output, with the middle trimmed.',
    output: `MCP Safety Label
Config: ./risky.mcp.json
Servers: 4

  Capability impact:  Critical
  Effective risk:     Critical
  Hardening grade:    D
  Publisher trust:    Unknown
  Install hygiene:    F
  Config hardening:   C
  Static confidence:  Medium
  Static analysis only: yes

shell-runner
  Capability: Critical  Risk: Critical  Hardening: A  Trust: Unknown

  Permissions:
    CRITICAL  shell.execute               Shell command detected: bash

  Install risks:
    MEDIUM    local-script              The MCP server runs a local script. Static config analysis cannot verify the script contents.

risky-docker
  Capability: High  Risk: Critical  Hardening: D  Trust: Unknown
  Install risks:
    CRITICAL  docker-privileged         The Docker container runs in privileged mode with full host access.
    HIGH      docker-host-network       The Docker container shares the host network stack.
    HIGH      docker-broad-mount        A broad host path is mounted into the container.
  ...

mcp-label is a heuristic analyzer. It does not prove safety. High impact ≠ malicious. Use it as a review aid.`,
    report: `| Server | Impact | Risk | Hardening | Trust | Main concerns |
|---|:---:|:---:|:---:|:---:|---|
| github | High | High | C | High | secrets.env, repo.write, docker-secret-env, repo.read |
| filesystem | High | High | C | High | filesystem.read, filesystem.write, npx-unpinned |
| shell-runner | Critical | Critical | A | Unknown | shell.execute, local-script |
| risky-docker | High | Critical | D | Unknown | docker-privileged, secrets.env, filesystem.write, cloud.write |`,
    reportNote: 'Summary table from the Markdown export of the same scan, generated with the export command.',
  },

  tailmesh: {
    tier: 3,
    slug: 'tailmesh',
    name: 'tailmesh',
    headline: 'Read-only Tailscale topology, ACL/Grants verifier and local doctor CLI',
    summary:
      'A single-binary, strictly read-only Go tool that visualizes Tailscale peer topology (direct vs. DERP), cross-checks HuJSON ACL/Grants against PacketFilter and /acl/preview with expectedIsolation assertions, inspects Serve/Funnel exposure, and runs offline-first diagnostics with redaction and CI exit codes.',
    status: 'v0.1.1 · single maintainer · MIT',
    stack: ['Go', 'Tailscale', 'HuJSON', 'React', 'TypeScript', 'Docker'],
    repo: 'https://github.com/hardiksethi22/tailmesh',
    demo: 'https://hardiksethi22.github.io/tailmesh/',
    release: 'https://github.com/hardiksethi22/tailmesh/releases/tag/v0.1.1',
    note: 'Independent project, not affiliated with Tailscale Inc. Static CGO_ENABLED=0 binaries and non-root read-only multi-arch containers with SBOM; CI enforces zero SSH, Docker socket, os/exec or Tailscale mutation calls. Demo runs on synthetic tailnet data.',
    category: 'Go · Networking',
  },

  tslinks: {
    tier: 3,
    slug: 'tslinks',
    name: 'tslinks',
    headline: 'Multi-namespace golink server on tsnet and pure-Go SQLite',
    summary:
      'A single-binary Go shortlink server built on tailscale.com/tsnet and pure-Go SQLite (WAL mode) for isolated single-label MagicDNS namespaces. Enforces server-side WhoIs read/edit policies, supports dynamic OAuth namespaces, golink JSON import/export, strict CSP/CSRF checks, and opt-in health probes.',
    status: 'v0.1.3 · single maintainer · MIT',
    stack: ['Go', 'tsnet', 'SQLite', 'Tailscale', 'Docker'],
    repo: 'https://github.com/hardiksethi22/tslinks',
    demo: 'https://hardiksethi22.github.io/tslinks/',
    release: 'https://github.com/hardiksethi22/tslinks/releases/tag/v0.1.3',
    note: 'Independent project, not affiliated with Tailscale Inc. Static CGO_ENABLED=0 binaries and non-root read-only container; health probes block loopback, link-local metadata and disallowed redirect hops. Demo runs locally in the browser.',
    category: 'Go · Networking',
  },

  tagtrail: {
    tier: 3,
    slug: 'tagtrail',
    name: 'TagTrail',
    headline: 'A privacy-conscious macOS app for a personal sighting timeline',
    summary:
      'A native macOS 14+ app that records sightings reported for your own authorized trackers into a local timeline, built to explore native application development, local persistence and privacy-conscious data handling.',
    stack: ['Swift', 'SwiftUI', 'MapKit', 'SQLite', 'Keychain', 'Python worker'],
    repo: 'https://github.com/hardiksethi22/tagtrail',
    site: 'https://hardiksethi22.github.io/tagtrail/',
    note: 'Public releases are ad-hoc signed, not notarized. The repository currently has no license file and vendors GPLv3 upstream code. No tracker identifiers or location history are shown here.',
    category: 'macOS',
  },

  'storage-compass': {
    tier: 3,
    slug: 'storage-compass',
    name: 'Storage Compass',
    headline: 'A local-first, read-only macOS storage analyzer',
    summary:
      'A private macOS storage diagnostics app focused on read-only analysis, storage growth insights and a native experience.',
    stack: ['Swift 6', 'SwiftUI', 'Swift Package Manager', 'SQLite'],
    private: true,
    note: 'The source code is private and there is no public link. Details are self-reported, including an automated suite of roughly 80 tests.',
    category: 'macOS',
  },

  'ai-photo-selector': {
    tier: 3,
    slug: 'ai-photo-selector',
    name: 'AI Photo Selector',
    headline: 'Resumable AI-assisted photo selection',
    summary:
      'A practical automation project that scores large photo collections with Gemini and picks the best images per category, entirely inside Google Workspace.',
    stack: ['Google Apps Script', 'Google Drive', 'Google Sheets', 'Gemini', 'JavaScript'],
    repo: 'https://github.com/hardiksethi22/ai-photo-selector',
    note: 'Public demonstrations should use synthetic or approved photographs.',
    category: 'Automation',
  },
};

export const tierLabels = {
  1: 'Flagship engineering work',
  2: 'Open-source collaboration',
  3: 'Independent engineering experiments',
  4: 'Engineering lab',
};

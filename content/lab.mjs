// Engineering lab content. The topology is deliberately abstract: logical
// roles, no hostnames, addresses, ports, domains, access rules or locations.

export const lab = {
  headline: 'My engineering lab: where infrastructure ideas become working systems',
  intro:
    'My homelab is a practical environment for experimenting with distributed infrastructure, secure networking, observability, storage and operational reliability. I run real workloads on it, which keeps the experiments honest, and it is where ideas like Porchlight started.',
  topics: [
    'Distributed infrastructure across a cloud node and a home node',
    'Container deployment with Docker Compose',
    'Private overlay networking with Tailscale and WireGuard',
    'Observability and update tracking',
    'Network-attached storage over NFSv4',
    'Encrypted secrets management and automation',
    'Self-hosted applications',
  ],
  privacy:
    'This diagram is abstracted on purpose. It shows roles and design decisions, not real hostnames, addresses, ports, domains, access rules or locations.',
  disclaimer:
    'A homelab is not production. It has one operator, no formal security review and no availability commitments. Using a private overlay network reduces exposure, but I do not describe the setup as zero-trust.',
};

export const topology = {
  nodes: [
    {
      id: 'internet',
      kind: 'external',
      title: 'Public internet',
      tag: 'Untrusted',
      meta: 'Anything outside my own devices.',
      description: 'The only way in from the public internet is through the edge node’s reverse proxy, and only for services I intend to publish.',
      decisions: ['Publish as little as possible; the aim is for most services to be reachable only over the private overlay.'],
      tradeoffs: ['A published service is exposed to scanning and abuse, so it needs patching and rate limiting like any internet-facing system.'],
    },
    {
      id: 'cloud',
      kind: 'node',
      title: 'Cloud edge node',
      tag: 'Always on',
      meta: 'ARM64 cloud virtual machine on Oracle Cloud · Linux · Docker Compose',
      description: 'A small always-on server that fronts anything public, hosts the observability hub and runs Porchlight.',
      decisions: [
        'A reverse proxy fronts the few published services.',
        'Docker access for dashboards goes through a read-only socket proxy instead of mounting the socket directly.',
        'Deployment is declarative: one Compose project per concern.',
      ],
      tradeoffs: ['A single edge node is a single point of failure. I accept that for a personal environment.'],
    },
    {
      id: 'home',
      kind: 'node',
      title: 'Home compute and storage node',
      tag: 'Bulk storage',
      meta: 'Linux server · Docker Compose · network-attached storage',
      description: 'Holds the large datasets and runs compute- and storage-heavy workloads that are not worth paying cloud prices for.',
      decisions: [
        'Storage is exported over NFSv4 and consumed by the edge node across the overlay, so data stays on hardware I control.',
        'Workloads run as separate Compose projects, so one can be changed or removed without touching the rest.',
      ],
      tradeoffs: ['Home bandwidth and a consumer power supply set the availability ceiling.'],
    },
    {
      id: 'client',
      kind: 'external',
      title: 'Admin workstation',
      tag: 'Operator',
      meta: 'My laptop',
      description: 'Where I operate from. It joins the overlay like any other peer and uses SSH and HTTPS to reach nodes.',
      decisions: ['The workstation is just another peer on the overlay, subject to the same access policy.'],
      tradeoffs: ['A lost or compromised device has to be removed from the overlay promptly.'],
    },
  ],
  links: [
    {
      id: 'ingress',
      from: 'internet',
      to: 'cloud',
      title: 'Public ingress',
      meta: 'Reverse proxy · TLS',
      description: 'The narrow, intentional path from the internet to a handful of published services.',
      decisions: ['Services that do not need to be public are not published.'],
      tradeoffs: ['Every published service widens the attack surface.'],
    },
    {
      id: 'overlay',
      from: 'cloud',
      to: 'home',
      title: 'Private overlay',
      meta: 'WireGuard-based mesh · access policy · NFSv4',
      description: 'An encrypted mesh between my devices. It carries administration traffic and the storage mounts between the nodes.',
      decisions: [
        'Access policy is written as code in a policy file rather than configured by hand in a console.',
        'Storage and administration traffic travel over the overlay, not the open internet.',
      ],
      tradeoffs: [
        'The mesh depends on a coordination service, so I treat it as a dependency, not magic.',
        'An overlay network is not zero-trust by itself. Device compromise and over-broad policy are still risks.',
      ],
    },
    {
      id: 'admin',
      from: 'client',
      to: 'overlay',
      title: 'Operator access',
      meta: 'SSH · HTTPS over the overlay',
      description: 'How I administer the nodes: SSH and HTTPS dashboards reached through the overlay.',
      decisions: ['Administration goes through the overlay rather than being exposed publicly.'],
      tradeoffs: ['Convenient remote administration is also a high-value target, so it gets the strictest controls.'],
    },
  ],
  planes: [
    {
      id: 'observability',
      title: 'Observability and operations plane',
      meta: 'Metrics · uptime checks · container logs · update tracking · notifications',
      description: 'Metrics agents, uptime checks, log viewing, image update tracking and push notifications span both nodes, so I find out about problems before I notice them.',
      decisions: ['Update-and-verify automation checks container health after an upgrade instead of assuming success.'],
      tradeoffs: ['Monitoring that runs on the same infrastructure can fail along with it.'],
    },
    {
      id: 'secrets',
      title: 'Secrets and automation plane',
      meta: 'Encrypted secrets · automation scripts · audit and verify scripts',
      description: 'Secrets are stored encrypted and decrypted at deploy time. Shell automation covers updates, verification and routine audits.',
      decisions: ['Secrets are never committed in plain text.', 'Audit scripts are read-only: they report drift rather than change it.'],
      tradeoffs: ['Automation scripts are code too and need the same review as the services they manage.'],
    },
  ],
};

export const labExperiments = [
  {
    title: 'Infrastructure observability',
    text: 'Porchlight grew out of wanting one place to see hosts, containers, the network and security findings together.',
    href: '/work/porchlight/',
    cta: 'Read the case study',
  },
  {
    title: 'AI tool permissions',
    text: 'MCP Label came from asking what an AI tool can actually do on a machine before you install it.',
    href: '/work/mcp-label/',
    cta: 'Read the case study',
  },
  {
    title: 'Agents and MCP servers',
    text: 'At work I built MCP Hub and a prototype identity-operations MCP server around one question: how do AI assistants get safe, inspectable access to real systems? Alongside that I am exploring Google’s Agent Development Kit and writing about governed MCP servers.',
    href: '/work/mcp-hub/',
    cta: 'Read the MCP Hub case study',
  },
];

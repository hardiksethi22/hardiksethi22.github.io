'use strict';

(() => {
  const EMAIL = 'hardiksethi893@gmail.com';

  // Verified architecture case study metadata (zero PII)
  const PROJECTS = {
    'the-house-tour': {
      title: 'The House Tour — Homelab Command Center',
      badges: [
        { text: 'Public · MIT', tone: 'cyan' },
        { text: 'Live Interactive Demo', tone: 'emerald' },
        { text: 'Multi-Arch Docker', tone: 'neutral' }
      ],
      problem:
        'Self-hosted clusters fragment telemetry across Beszel, Dozzle, Portainer, Uptime Kuma, Tailscale, and SSH sessions — making health verification, security auditing, and safe sharing painful.',
      architecture:
        'React 19 + TypeScript client paired with an Express 5 / Node 22 backend reading declarative YAML config (nodes, services, flows, Tailscale policy). Uses WebSockets for live terminal/log streaming, Dockerode / socket-proxy for container telemetry, and dual-mode runtime (live backend or zero-backend ?demo=1 static fallback).',
      highlights: [
        'Five-state health probe model (healthy, basic, degraded, unreachable, offline) combining HTTP/TCP reachability with inner API telemetry across 15+ self-hosted integrations.',
        'Declarative @xyflow/react service topology where nodes bind directly to live containers (boundContainerId) for real-time CPU/RAM badges and one-click log tailing.',
        'Tailmesh overlay view computing HuJSON ACL + grants reachability matrices and on-demand WireGuard peer RTT latency probes.',
        'Strictly read-only multi-node security audit checking UFW/IPv6 rules, OpenSSH sshd_config.d first-match-wins precedence, wildcard listeners, Docker socket exposure, and config drift.',
        'One-click Privacy Mode (⌘⇧P) deterministically redacting IPv4/IPv6 addresses, hostnames, private registries, and SSH ANSI prompts, plus READ_ONLY and sops/age tmpfs secret support.'
      ],
      stack: ['TypeScript', 'React 19', 'Express 5', 'Tailwind CSS v4', '@xyflow/react', 'xterm.js', 'Dockerode', 'Zod', 'Vitest'],
      links: [
        { label: 'Launch Live Demo ↗', href: 'https://hardiksethi22.github.io/the-house-tour/', primary: true },
        { label: 'View GitHub Repo ↗', href: 'https://github.com/hardiksethi22/the-house-tour' }
      ]
    },

    'mcp-label': {
      title: 'MCP Label (@mcp-label/cli)',
      badges: [
        { text: 'Public · MIT', tone: 'cyan' },
        { text: 'Published on npm', tone: 'amber' },
        { text: 'pnpm Monorepo', tone: 'neutral' }
      ],
      problem:
        'Model Context Protocol (MCP) servers give AI clients access to filesystems, shells, browsers, and API tokens — yet developers lack a clear summary of what permissions a server demands before installing it.',
      architecture:
        'Modular TypeScript pnpm monorepo separating analysis engine (@mcp-label/core), OWASP/enterprise rule packs (@mcp-label/rules), CLI scanner (@mcp-label/cli), runtime inspector, GitHub Action, VS Code extension, and web viewer.',
      highlights: [
        'Static heuristic scanner auditing MCP configs (e.g., .cursor/mcp.json), package metadata, Docker image pinning, and optional runtime inspection.',
        'Grades servers (A–F / risk levels) and surfaces actionable flags such as secrets.env exposure, repo.write, shell execution, browser session control, and docker-unpinned.',
        'Supports JSON report generation for CI/CD policy gates via GitHub Actions and IDE feedback via VS Code extension.',
        'Published as versioned packages on npm (@mcp-label/cli, @mcp-label/core, @mcp-label/rules).'
      ],
      stack: ['TypeScript', 'Node.js 20+', 'pnpm Workspaces', 'Vitest', 'ESLint', 'Prettier', 'GitHub Actions', 'VS Code API'],
      links: [
        { label: 'View on npm ↗', href: 'https://www.npmjs.com/package/@mcp-label/cli', primary: true },
        { label: 'View GitHub Repo ↗', href: 'https://github.com/hardiksethi22/mcp-label' }
      ]
    },

    tagtrail: {
      title: 'TagTrail — Native macOS Tracker Sighting Recorder',
      badges: [
        { text: 'Public · macOS 14+', tone: 'cyan' },
        { text: 'Swift + Python IPC', tone: 'neutral' }
      ],
      problem:
        'Monitoring sightings from authorized Google Find Hub trackers on macOS lacked a privacy-preserving, local-first desktop app with reliable history retention and clean Keychain credential isolation.',
      architecture:
        'SwiftUI / AppKit menu bar application owning all persistence via a single Swift Database actor over SQLite WAL (0700 dir / 0600 db), paired with a sandboxed, pinned Python integration worker communicating strictly over private stdin/stdout pipes.',
      highlights: [
        'Credentials never touch SQLite — stored exclusively in macOS Keychain; Python worker never accesses the history database directly.',
        'Deterministic SHA-256 observation identity hashing normalizes numbers and omits null fields to ensure idempotent ingestion without overwriting raw historical records.',
        'Displays raw vs. Haversine-simplified MapKit trails (breaking polylines on >60 min gaps or semantic events) while exporting raw observations cleanly to CSV.',
        'Includes clock-relative synthetic Try Demo mode strictly isolated in separate database and credential namespaces.'
      ],
      stack: ['Swift', 'SwiftUI', 'AppKit', 'MapKit', 'SQLite (WAL)', 'macOS Keychain', 'Python Worker', 'SwiftPM'],
      links: [
        { label: 'View GitHub Repo ↗', href: 'https://github.com/hardiksethi22/tagtrail', primary: true }
      ]
    },

    'storage-compass': {
      title: 'Storage Compass — Read-Only macOS Storage Diagnostics',
      badges: [
        { text: 'Private Repo · Case Study', tone: 'neutral' },
        { text: 'Swift 6 / SwiftPM', tone: 'cyan' },
        { text: '80 Core Tests', tone: 'emerald' }
      ],
      problem:
        'Disk cleaners often mix opaque heuristics with risky deletion actions. Power users need a strictly read-only macOS diagnostic app that explains what consumes space and what changed over time.',
      architecture:
        'Single SwiftPM package without Xcode dependency containing StorageCompassCore (pure domain, scanner, accounting, catalog, SQLite history), StorageCompass (SwiftUI + AppKit with macOS 26 Liquid Glass & macOS 14+ fallbacks), and sc-bench fixture benchmarking CLI.',
      highlights: [
        'Verified strictly read-only via static audit script (audit-readonly.sh): streams 2,000-file metadata batches using FileManager/lstat with zero writable handles to user roots.',
        'Partial-scope baseline diffing intersects accessible paths so access-denied directory changes do not distort root size deltas.',
        '15-minute capacity sampling + 30-day growth trend tracking with opt-in background scheduling (NSBackgroundActivityScheduler) and threshold notifications.',
        'Catalog signatures identify opaque cache/build artifacts and surface source-reviewed guidance pointing back to owning apps.'
      ],
      stack: ['Swift 6', 'SwiftPM', 'SwiftUI', 'AppKit', 'Liquid Glass', 'SQLite Actor', 'swift-testing', 'sc-bench'],
      links: []
    },

    'ai-photo-selector': {
      title: 'AI Photo Selector — Zero-Infrastructure Gemini Curation',
      badges: [
        { text: 'Public · MIT', tone: 'cyan' },
        { text: '2 GitHub Stars', tone: 'amber' }
      ],
      problem:
        'Curating hundreds or thousands of photos from events across Google Drive folders is slow and inconsistent, yet uploading private media to third-party web servers raises privacy and hosting concerns.',
      architecture:
        '100% Google Workspace native pipeline written in JavaScript for Google Apps Script. Orchestrates Google Drive folder traversal, Gemini AI multimodal quality scoring (1–100), Google Sheets state checkpointing, and automated winner folder assembly.',
      highlights: [
        'Privacy-first design: photos never leave Google infrastructure and require zero external servers, Docker, or local setup.',
        'Fully resumable execution — writes every image score and clickable Drive link to Google Sheets immediately to survive Apps Script runtime limits.',
        'Rate-limit aware throttling with exponential backoff retry handling for transient API errors.',
        'Supports multi-category folders with configurable per-category top-N selection quotas.'
      ],
      stack: ['JavaScript', 'Google Apps Script', 'Gemini AI', 'Google Drive API', 'Google Sheets'],
      links: [
        { label: 'View GitHub Repo ↗', href: 'https://github.com/hardiksethi22/ai-photo-selector', primary: true }
      ]
    },

    sethihomelab: {
      title: 'Dual-Node Hybrid Homelab Mesh',
      badges: [
        { text: 'Private Infra · Anonymized', tone: 'neutral' },
        { text: 'Tailscale + NFSv4', tone: 'cyan' }
      ],
      problem:
        'Balancing always-on personal cloud availability (photos, passwords, automations, uptime monitoring) with local bulk storage and compute without exposing public ports or managing brittle manual configs.',
      architecture:
        'Dual-node hybrid topology connecting an Oracle Cloud ARM instance and a local Ubuntu home server over a private Tailscale WireGuard mesh and NFSv4 mounts, managed via declarative Compose stacks and hardened shell automation.',
      highlights: [
        'Cloud ARM node runs public-edge/always-on workloads: The House Tour, Immich ML photo cloud, Nextcloud, Vaultwarden, n8n, Beszel Hub, Uptime Kuma, Portainer, Dozzle, WUD, and ntfy.',
        'Home Ubuntu node runs media/storage workloads (Jellyfin, Sonarr, Radarr, Prowlarr, Seerr, qBittorrent routed via VPN egress) plus monitoring agents and read-only socket proxies.',
        'NFSv4 over Tailscale bridges local NAS storage cleanly to cloud compute services with explicit timeout and healthcheck handling.',
        'Backed by automated update-and-verify scripts, macOS Keychain secret helpers, healthcheck installers, and security audit scripts.'
      ],
      stack: ['Oracle Cloud ARM', 'Ubuntu Server', 'Tailscale WireGuard', 'NFSv4', 'Docker Compose', 'Bash / Zsh', 'Observability'],
      links: []
    }
  };

  const PREVIEW_MEDIA = {
    overview: {
      src: './assets/images/house-tour-overview.png',
      alt: 'The House Tour Cluster Overview captured in Masked Privacy Mode',
      caption: 'Cluster Overview — multi-node compute gauges, live host telemetry, and slide-over node inspection.'
    },
    flows: {
      src: './assets/images/house-tour-flows.png',
      alt: 'The House Tour Interactive Stack and Data Flows graph in Masked Privacy Mode',
      caption: 'Interactive Stack & Data Flows — React Flow topology nodes bound to live container stats and VPN egress links.'
    },
    tailmesh: {
      src: './assets/images/house-tour-tailmesh.png',
      alt: 'The House Tour Tailmesh WireGuard Topology and ACL graph in Masked Privacy Mode',
      caption: 'Tailmesh Topology & ACLs — zone-grouped WireGuard peer graph, Direct vs. DERP relay links, and RTT probing.'
    },
    audit: {
      src: './assets/images/house-tour-audit.png',
      alt: 'The House Tour Read-Only Security Posture and Drift Audit in Masked Privacy Mode',
      caption: 'Security Posture & Audit — sanitized Demo Sandbox showing 4-layer perimeter checks and zero-mutation verification.'
    },
    apps: {
      src: './assets/images/house-tour-apps.png',
      alt: 'The House Tour Apps and Zero-Trust Telemetry dashboard in Masked Privacy Mode',
      caption: 'Apps & Zero-Trust Telemetry — categorized service launchpad with Docker health fallback behind strict Tailscale ACLs.'
    },
    servers: {
      src: './assets/images/house-tour-servers.png',
      alt: 'The House Tour Servers, Disks and NFSv4 Mount Health panel in Masked Privacy Mode',
      caption: 'Servers, Disks & NFS Health — multi-node hardware telemetry, normalized host paths, and NFSv4 mount monitoring.'
    }
  };

  const TOPO_INSPECTOR = {
    'cloud-node': {
      badge: 'Edge & Control Plane',
      title: 'Cloud ARM Compute Node',
      desc: 'Always-on Oracle Cloud ARM64 host running personal cloud services, centralized observability control planes, and The House Tour command center.',
      workloads: [
        '<strong>Observability Hub:</strong> Beszel Hub, Uptime Kuma, Portainer, Dozzle, WUD, ntfy, Homepage',
        '<strong>Personal Cloud:</strong> Immich ML photo library, Nextcloud, Vaultwarden, n8n workflows',
        '<strong>Command Center:</strong> The House Tour container polling multi-node Docker &amp; SSH metrics'
      ],
      controls: [
        'Hardened read-only <code>docker-socket-proxy</code> restricts Docker API surface',
        'Consumes bulk storage over Tailscale via authenticated NFSv4 mounts',
        'Automated update-and-verify scripts validate container health after upgrades'
      ]
    },
    'mesh-link': {
      badge: 'Zero-Trust Interconnect',
      title: 'Tailscale WireGuard Mesh & NFSv4',
      desc: 'Encrypted peer-to-peer overlay linking cloud compute and home storage without opening inbound home router ports.',
      workloads: [
        '<strong>Encrypted Transport:</strong> WireGuard peer tunnels with direct connection &amp; DERP fallback monitoring',
        '<strong>Cross-Node Storage:</strong> NFSv4 shares mounted with explicit timeout resilience in SFTP/UI explorers',
        '<strong>Policy Verification:</strong> Declarative HuJSON ACL &amp; grants Reachability Matrix audited in The House Tour'
      ],
      controls: [
        'Zero public port exposure for internal dashboards, SSH, or NFS mounts',
        'On-demand <code>tailscale ping</code> RTT probing and isolation assertions',
        'Privacy Mode (<code>⌘⇧P</code>) masks synthetic CGNAT ranges and peer metadata for safe demos'
      ]
    },
    'home-node': {
      badge: 'Local Compute & Media',
      title: 'Home Compute & Storage Node',
      desc: 'Local Ubuntu bare-metal server hosting bulk media storage, automated acquisition pipelines behind VPN egress, and lightweight telemetry agents.',
      workloads: [
        '<strong>Media &amp; Automation:</strong> Jellyfin, Sonarr, Radarr, Prowlarr, Seerr, Filedrop',
        '<strong>Isolated Egress:</strong> qBittorrent routed through dedicated VPN tunnel container',
        '<strong>Remote Agents:</strong> Beszel Agent, Dozzle Agent, Portainer Agent, Socket Proxy'
      ],
      controls: [
        'Automated process audits, healthchecks, and cleanup scripts keep disk utilization clean',
        'Keychain-integrated helper scripts keep SSH credentials off plaintext config files',
        'Read-only SSH/SFTP filesystem explorer guards against path traversal and hung NFS mounts'
      ]
    }
  };

  // Toast helper
  const toastEl = document.getElementById('toast');
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 2600);
  }

  async function copyText(value, successMsg) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(value);
      } else {
        const tmp = document.createElement('textarea');
        tmp.value = value;
        tmp.style.position = 'fixed';
        tmp.style.opacity = '0';
        document.body.appendChild(tmp);
        tmp.select();
        document.execCommand('copy');
        tmp.remove();
      }
      showToast(successMsg || `Copied: ${value}`);
    } catch {
      showToast(`Copy manually: ${value}`);
    }
  }

  // Theme toggle
  const htmlEl = document.documentElement;
  const themeToggleBtn = document.getElementById('theme-toggle');
  const savedTheme = localStorage.getItem('hs-portfolio-theme');
  if (savedTheme === 'light' || savedTheme === 'dark') {
    htmlEl.setAttribute('data-theme', savedTheme);
  }

  function toggleTheme() {
    const current = htmlEl.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
    const next = current === 'dark' ? 'light' : 'dark';
    htmlEl.setAttribute('data-theme', next);
    localStorage.setItem('hs-portfolio-theme', next);
    showToast(`Switched to ${next === 'dark' ? 'Graphite Dark' : 'Crisp Light'} theme`);
  }

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', toggleTheme);
  }

  // Mobile menu
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileNav = document.getElementById('mobile-nav');
  if (mobileMenuBtn && mobileNav) {
    mobileMenuBtn.addEventListener('click', () => {
      const nextOpen = mobileNav.hidden;
      mobileNav.hidden = !nextOpen;
      mobileMenuBtn.setAttribute('aria-expanded', String(nextOpen));
    });

    mobileNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileNav.hidden = true;
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Active nav link on scroll
  const navLinks = Array.from(document.querySelectorAll('.primary-nav .nav-link'));
  const observedSections = navLinks
    .map((link) => document.getElementById(link.dataset.section))
    .filter(Boolean);

  if ('IntersectionObserver' in window && observedSections.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (!visible) return;
        navLinks.forEach((link) => {
          link.classList.toggle('active', link.dataset.section === visible.target.id);
        });
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.4] }
    );
    observedSections.forEach((sec) => observer.observe(sec));
  }

  // Copy email & CLI commands
  document.querySelectorAll('[data-copy-email]').forEach((btn) => {
    btn.addEventListener('click', () => copyText(EMAIL, `Copied email: ${EMAIL}`));
  });

  document.querySelectorAll('[data-copy-text]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const text = btn.getAttribute('data-copy-text') || '';
      copyText(text, 'Command copied to clipboard');
    });
  });

  // Hero console tabs
  const consoleTabs = document.querySelectorAll('[data-console-tab]');
  const consolePanes = document.querySelectorAll('[data-console-pane]');
  consoleTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const target = tab.getAttribute('data-console-tab');
      consoleTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('active', active);
        t.setAttribute('aria-selected', String(active));
      });
      consolePanes.forEach((pane) => {
        const active = pane.getAttribute('data-console-pane') === target;
        pane.classList.toggle('active', active);
        pane.hidden = !active;
      });
    });
  });

  // Spotlight preview switcher
  const previewTabs = document.querySelectorAll('[data-preview-tab]');
  const spotlightImg = document.getElementById('spotlight-img');
  const spotlightCaption = document.getElementById('spotlight-caption');

  previewTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const key = tab.getAttribute('data-preview-tab');
      const media = PREVIEW_MEDIA[key];
      if (!media || !spotlightImg || !spotlightCaption) return;
      previewTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('active', active);
        t.setAttribute('aria-selected', String(active));
      });
      spotlightImg.src = media.src;
      spotlightImg.alt = media.alt;
      spotlightCaption.textContent = media.caption;
    });
  });

  // Project category filter
  const filterPills = document.querySelectorAll('[data-filter]');
  const projectCards = Array.from(document.querySelectorAll('.project-card'));
  const filterStatus = document.getElementById('filter-status');

  function applyProjectFilter(category) {
    const visibleCards = [];
    projectCards.forEach((card) => {
      card.classList.remove('span-full');
      const match = category === 'all' || card.dataset.category === category;
      card.hidden = !match;
      if (match) visibleCards.push(card);
    });

    if (visibleCards.length > 1 && visibleCards.length % 2 === 1) {
      visibleCards[visibleCards.length - 1].classList.add('span-full');
    }

    filterPills.forEach((pill) => {
      pill.classList.toggle('active', pill.dataset.filter === category);
    });

    if (filterStatus) {
      filterStatus.textContent = `Showing ${visibleCards.length} of ${projectCards.length} projects`;
    }
  }

  filterPills.forEach((pill) => {
    pill.addEventListener('click', () => applyProjectFilter(pill.dataset.filter || 'all'));
  });

  // Homelab interactive topology inspector
  const topoTriggers = document.querySelectorAll('[data-topo-target]');
  const inspectorBadge = document.getElementById('inspector-badge');
  const inspectorTitle = document.getElementById('inspector-title');
  const inspectorDesc = document.getElementById('inspector-desc');
  const inspectorWorkloads = document.getElementById('inspector-workloads');
  const inspectorControls = document.getElementById('inspector-controls');

  topoTriggers.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-topo-target');
      const data = TOPO_INSPECTOR[target];
      if (!data) return;

      topoTriggers.forEach((b) => b.classList.toggle('active', b === btn));
      if (inspectorBadge) inspectorBadge.textContent = data.badge;
      if (inspectorTitle) inspectorTitle.textContent = data.title;
      if (inspectorDesc) inspectorDesc.textContent = data.desc;
      if (inspectorWorkloads) {
        inspectorWorkloads.innerHTML = data.workloads.map((item) => `<li>${item}</li>`).join('');
      }
      if (inspectorControls) {
        inspectorControls.innerHTML = data.controls.map((item) => `<li>${item}</li>`).join('');
      }
    });
  });

  // Architecture Modal
  const projectModal = document.getElementById('project-modal');
  const modalTitle = document.getElementById('modal-title');
  const modalBadges = document.getElementById('modal-badges');
  const modalBody = document.getElementById('modal-body');
  const modalFooter = document.getElementById('modal-footer');
  const modalCloseBtn = document.getElementById('modal-close');
  let lastFocusedEl = null;

  function openProjectModal(projectId) {
    const item = PROJECTS[projectId];
    if (!item || !projectModal) return;

    lastFocusedEl = document.activeElement;
    modalTitle.textContent = item.title;

    modalBadges.innerHTML = '';
    item.badges.forEach((b) => {
      const span = document.createElement('span');
      span.className = `badge badge-${b.tone}`;
      span.textContent = b.text;
      modalBadges.appendChild(span);
    });

    modalBody.innerHTML = '';

    const sections = [
      { label: 'Problem', text: item.problem },
      { label: 'Architecture', text: item.architecture }
    ];
    sections.forEach((s) => {
      const sec = document.createElement('div');
      sec.className = 'modal-section';
      const h4 = document.createElement('h4');
      h4.textContent = s.label;
      const p = document.createElement('p');
      p.textContent = s.text;
      sec.append(h4, p);
      modalBody.appendChild(sec);
    });

    const highlightsSec = document.createElement('div');
    highlightsSec.className = 'modal-section';
    const h4Highlights = document.createElement('h4');
    h4Highlights.textContent = 'Key Engineering Decisions';
    const ul = document.createElement('ul');
    item.highlights.forEach((text) => {
      const li = document.createElement('li');
      li.textContent = text;
      ul.appendChild(li);
    });
    highlightsSec.append(h4Highlights, ul);
    modalBody.appendChild(highlightsSec);

    const stackSec = document.createElement('div');
    stackSec.className = 'modal-section';
    const h4Stack = document.createElement('h4');
    h4Stack.textContent = 'Tech Stack';
    const chips = document.createElement('div');
    chips.className = 'chip-group';
    item.stack.forEach((tech) => {
      const c = document.createElement('span');
      c.className = 'chip';
      c.textContent = tech;
      chips.appendChild(c);
    });
    stackSec.append(h4Stack, chips);
    modalBody.appendChild(stackSec);

    modalFooter.innerHTML = '';
    item.links.forEach((lnk) => {
      const a = document.createElement('a');
      a.href = lnk.href;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      a.className = lnk.primary ? 'btn btn-primary btn-sm' : 'btn btn-secondary btn-sm';
      a.textContent = lnk.label;
      modalFooter.appendChild(a);
    });
    const closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'btn btn-ghost btn-sm';
    closeBtn.textContent = 'Close';
    closeBtn.addEventListener('click', closeProjectModal);
    modalFooter.appendChild(closeBtn);

    projectModal.hidden = false;
    document.body.style.overflow = 'hidden';
    modalCloseBtn?.focus();
  }

  function closeProjectModal() {
    if (!projectModal || projectModal.hidden) return;
    projectModal.hidden = true;
    document.body.style.overflow = '';
    if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
      lastFocusedEl.focus();
    }
  }

  document.querySelectorAll('[data-project-open]').forEach((btn) => {
    btn.addEventListener('click', () => {
      openProjectModal(btn.getAttribute('data-project-open'));
    });
  });

  if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeProjectModal);
  if (projectModal) {
    projectModal.addEventListener('click', (e) => {
      if (e.target === projectModal) closeProjectModal();
    });
  }

  // Command Palette (⌘K)
  const cmdBackdrop = document.getElementById('cmd-palette');
  const cmdInput = document.getElementById('cmd-input');
  const cmdResults = document.getElementById('cmd-results');
  const cmdTrigger = document.getElementById('cmd-trigger');
  const openCmdFromConsole = document.getElementById('open-cmd-from-console');

  const COMMANDS = [
    { title: 'The House Tour (Homelab Command Center)', sub: 'Open architecture notes · React, Express, Tailscale', kind: 'Project', action: () => openProjectModal('the-house-tour') },
    { title: 'Launch The House Tour Live Demo', sub: 'Interactive hosted cluster demo (Privacy Mode)', kind: 'External ↗', action: () => window.open('https://hardiksethi22.github.io/the-house-tour/', '_blank', 'noopener,noreferrer') },
    { title: 'MCP Label (@mcp-label/cli)', sub: 'Privacy & safety nutrition label for MCP servers', kind: 'Project', action: () => openProjectModal('mcp-label') },
    { title: 'TagTrail (Native macOS Swift App)', sub: 'MapKit, SQLite WAL, Keychain & Python IPC worker', kind: 'Project', action: () => openProjectModal('tagtrail') },
    { title: 'Storage Compass (Swift 6 Read-Only Analyzer)', sub: 'Liquid Glass macOS app, 80 tests, SwiftPM', kind: 'Case Study', action: () => openProjectModal('storage-compass') },
    { title: 'AI Photo Selector (Gemini + Apps Script)', sub: 'Zero-server Drive photo ranking & selection', kind: 'Project', action: () => openProjectModal('ai-photo-selector') },
    { title: 'Dual-Node Hybrid Homelab Mesh', sub: 'Oracle Cloud ARM + Home Ubuntu over Tailscale & NFSv4', kind: 'Infra', action: () => openProjectModal('sethihomelab') },
    { title: 'Open Source: vega-org/vega-app PR #619', sub: 'Merged VLC-inspired seekbar time display toggle', kind: 'Open Source ↗', action: () => window.open('https://github.com/vega-org/vega-app/pull/619', '_blank', 'noopener,noreferrer') },
    { title: 'Open Source: jelhub/scimgateway PR #153 & #155', sub: 'Merged async for...of & SOAP plugin fixes', kind: 'Open Source ↗', action: () => window.open('https://github.com/jelhub/scimgateway/pull/153', '_blank', 'noopener,noreferrer') },
    { title: 'Jump to Homelab Topology Inspector', sub: 'Inspect Cloud ARM, Tailscale Mesh & Home Node', kind: 'Section', action: () => document.getElementById('homelab')?.scrollIntoView({ behavior: 'smooth' }) },
    { title: 'Jump to Career Experience & Certifications', sub: 'Target Corporation, ACI Worldwide, OCA Java, CSM', kind: 'Section', action: () => document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' }) },
    { title: 'Copy Email Address', sub: EMAIL, kind: 'Action', action: () => copyText(EMAIL, `Copied email: ${EMAIL}`) },
    { title: 'Toggle Graphite Dark / Crisp Light Theme', sub: 'Switch appearance mode', kind: 'Action', action: toggleTheme },
    { title: 'Open GitHub Profile', sub: 'github.com/hardiksethi22', kind: 'External ↗', action: () => window.open('https://github.com/hardiksethi22', '_blank', 'noopener,noreferrer') },
    { title: 'Open LinkedIn Profile', sub: 'linkedin.com/in/hardiksethi22', kind: 'External ↗', action: () => window.open('https://www.linkedin.com/in/hardiksethi22', '_blank', 'noopener,noreferrer') }
  ];

  let filteredCmds = [...COMMANDS];
  let selectedIdx = 0;

  function renderCmdResults() {
    if (!cmdResults) return;
    cmdResults.innerHTML = '';

    if (!filteredCmds.length) {
      const empty = document.createElement('li');
      empty.className = 'cmd-empty';
      empty.textContent = 'No matching projects, sections, or actions.';
      cmdResults.appendChild(empty);
      return;
    }

    filteredCmds.forEach((cmd, idx) => {
      const li = document.createElement('li');
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `cmd-item${idx === selectedIdx ? ' selected' : ''}`;
      btn.setAttribute('role', 'option');
      btn.setAttribute('aria-selected', String(idx === selectedIdx));

      const left = document.createElement('div');
      const title = document.createElement('div');
      title.className = 'cmd-item-title';
      title.textContent = cmd.title;
      const sub = document.createElement('div');
      sub.className = 'cmd-item-sub';
      sub.textContent = cmd.sub;
      left.append(title, sub);

      const kind = document.createElement('span');
      kind.className = 'cmd-item-kind';
      kind.textContent = cmd.kind;

      btn.append(left, kind);
      btn.addEventListener('click', () => {
        closeCmdPalette();
        cmd.action();
      });

      li.appendChild(btn);
      cmdResults.appendChild(li);
    });
  }

  function openCmdPalette() {
    if (!cmdBackdrop || !cmdInput) return;
    lastFocusedEl = document.activeElement;
    cmdBackdrop.hidden = false;
    document.body.style.overflow = 'hidden';
    cmdInput.value = '';
    filteredCmds = [...COMMANDS];
    selectedIdx = 0;
    renderCmdResults();
    cmdInput.focus();
  }

  function closeCmdPalette() {
    if (!cmdBackdrop || cmdBackdrop.hidden) return;
    cmdBackdrop.hidden = true;
    document.body.style.overflow = '';
    if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
      lastFocusedEl.focus();
    }
  }

  if (cmdTrigger) cmdTrigger.addEventListener('click', openCmdPalette);
  if (openCmdFromConsole) openCmdFromConsole.addEventListener('click', openCmdPalette);
  if (cmdBackdrop) {
    cmdBackdrop.addEventListener('click', (e) => {
      if (e.target === cmdBackdrop) closeCmdPalette();
    });
  }

  if (cmdInput) {
    cmdInput.addEventListener('input', () => {
      const q = cmdInput.value.trim().toLowerCase();
      filteredCmds = COMMANDS.filter((c) =>
        `${c.title} ${c.sub} ${c.kind}`.toLowerCase().includes(q)
      );
      selectedIdx = 0;
      renderCmdResults();
    });
  }

  document.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (cmdBackdrop && !cmdBackdrop.hidden) {
        closeCmdPalette();
      } else {
        closeProjectModal();
        openCmdPalette();
      }
      return;
    }

    if (e.key === 'Escape') {
      if (cmdBackdrop && !cmdBackdrop.hidden) closeCmdPalette();
      else if (projectModal && !projectModal.hidden) closeProjectModal();
      return;
    }

    if (cmdBackdrop && !cmdBackdrop.hidden && filteredCmds.length) {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        selectedIdx = (selectedIdx + 1) % filteredCmds.length;
        renderCmdResults();
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        selectedIdx = (selectedIdx - 1 + filteredCmds.length) % filteredCmds.length;
        renderCmdResults();
      } else if (e.key === 'Enter') {
        e.preventDefault();
        const chosen = filteredCmds[selectedIdx];
        if (chosen) {
          closeCmdPalette();
          chosen.action();
        }
      }
    }
  });
})();

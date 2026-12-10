'use strict';

(() => {
  const EMAIL = 'hardiksethi893@gmail.com';
  const PROJECT_ORDER = [
    'the-house-tour',
    'mcp-label',
    'tagtrail',
    'storage-compass',
    'ai-photo-selector',
    'sethihomelab'
  ];

  // Verified architecture case study metadata (zero PII)
  const PROJECTS = {
    'the-house-tour': {
      title: 'The House Tour — Homelab Command Center',
      badges: [
        { text: 'Public · MIT', tone: 'cyan' },
        { text: 'Live Interactive Demo', tone: 'emerald' },
        { text: 'Multi-Arch Docker', tone: 'neutral' }
      ],
      cli: 'docker pull ghcr.io/hardiksethi22/the-house-tour:latest',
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
      cli: 'npx @mcp-label/cli scan',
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

  const PREVIEW_ORDER = ['overview', 'flows', 'tailmesh', 'audit', 'apps', 'servers'];

  const PREVIEW_MEDIA = {
    overview: {
      label: 'Cluster Overview',
      src: './assets/images/house-tour-overview.png',
      alt: 'The House Tour Cluster Overview captured in Masked Privacy Mode',
      caption: 'Cluster Overview — multi-node compute gauges, live host telemetry, and slide-over node inspection.'
    },
    flows: {
      label: 'Interactive Stack & Data Flows',
      src: './assets/images/house-tour-flows.png',
      alt: 'The House Tour Interactive Stack and Data Flows graph in Masked Privacy Mode',
      caption: 'Interactive Stack & Data Flows — React Flow topology nodes bound to live container stats and VPN egress links.'
    },
    tailmesh: {
      label: 'Tailmesh Topology & ACLs',
      src: './assets/images/house-tour-tailmesh.png',
      alt: 'The House Tour Tailmesh WireGuard Topology and ACL graph in Masked Privacy Mode',
      caption: 'Tailmesh Topology & ACLs — zone-grouped WireGuard peer graph, Direct vs. DERP relay links, and RTT probing.'
    },
    audit: {
      label: 'Security Posture & Audit',
      src: './assets/images/house-tour-audit.png',
      alt: 'The House Tour Read-Only Security Posture and Drift Audit in Masked Privacy Mode',
      caption: 'Security Posture & Audit — sanitized Demo Sandbox showing 4-layer perimeter checks and zero-mutation verification.'
    },
    apps: {
      label: 'Apps & Zero-Trust Telemetry',
      src: './assets/images/house-tour-apps.png',
      alt: 'The House Tour Apps and Zero-Trust Telemetry dashboard in Masked Privacy Mode',
      caption: 'Apps & Zero-Trust Telemetry — categorized service launchpad with Docker health fallback behind strict Tailscale ACLs.'
    },
    servers: {
      label: 'Servers, Disks & NFS Health',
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

  const SPEC_TEXT = [
    'role:       "Senior Software Engineer @ Target Corp"',
    'backend:    ["Java 17", "Spring Boot", "Kafka", "Temporal"]',
    'domains:    ["Enterprise IAM", "ISO 20022", "MCP Security"]',
    'systems:    ["TypeScript", "React 19", "Swift 6", "K8s"]',
    'homelab:    "Tailscale Mesh + NFSv4 + Observability"',
    'opensource: ["the-house-tour", "@mcp-label/cli", "vega-app"]'
  ].join('\n');

  const RESUME_SUMMARY_TEXT = [
    'HARDIK SETHI — Senior Software Engineer',
    'Email: hardiksethi893@gmail.com | GitHub: github.com/hardiksethi22 | LinkedIn: linkedin.com/in/hardiksethi22',
    'Portfolio: https://hardiksethi22.github.io/',
    '',
    'SUMMARY',
    'Senior Software Engineer with 8+ years building high-throughput Java & Spring Boot microservices, enterprise IAM platforms, ISO 20022 real-time payment switches, AI/MCP security tooling, native macOS Swift apps, and zero-trust homelab infrastructure.',
    '',
    'EXPERIENCE',
    'Senior Software Engineer — Target Corporation (Jul 2022 – Present)',
    '- Architected enterprise IAM provisioning engine serving 300K+ identities across 8+ downstream systems (~100 ops/sec peak) while owning code reviews and mentoring.',
    '- Built Java & Spring Boot rogue access detection (100K+ events/day) and SAFER daily SoD/SA audit reporting.',
    '- Designed resilient Temporal + Kafka lifecycle workflows with deterministic retries and automated Chromebook provisioning (~50 users/day).',
    '- Created internal MCP Hub catalog and playground for discovering, testing, and onboarding Model Context Protocol servers.',
    '',
    'Software Engineer II — ACI Worldwide (Jul 2018 – Jul 2022)',
    '- Engineered Java & Groovy ISO 20022 real-time payment gateways/switches across Zelle & TCH (USA/CA), NPP/Westpac (AU), STET (EU), PayNet (MY), and Nedbank.',
    '- Owned production triage and RCA for Bank of Montreal sustaining 99.9% uptime; winner of Think-a-ton & Best Team at Ideas in Action.',
    '',
    'Web Developer (Volunteer) — Cancer Aid Society (2016 – 2018)',
    '- Built and maintained two public NGO websites and supported community awareness workshops.',
    '',
    'SELECTED SYSTEMS & OPEN SOURCE',
    '- The House Tour (MIT): React 19 + Express 5 + React Flow + xterm.js homelab command center (live demo available).',
    '- MCP Label (@mcp-label/cli, MIT/npm): TypeScript pnpm monorepo auditing MCP server permissions against OWASP & enterprise rules.',
    '- TagTrail & Storage Compass (Swift 6/SwiftPM): Local-first macOS apps using MapKit, Keychain, SQLite WAL, read-only scanning, 80+ tests.',
    '- Upstream OSS: vega-org/vega-app PR #619 (React Native/TV seekbar toggle), jelhub/scimgateway PRs #153 & #155.',
    '',
    'EDUCATION & CERTIFICATIONS',
    '- B.Tech in Information Technology — VIT University (8.55 CGPA)',
    '- Oracle Certified Associate (Java SE 8) | Certified Scrum Master (CSM) | DevOps Engineer Certification'
  ].join('\n');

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
      return true;
    } catch {
      showToast(`Copy manually: ${value}`);
      return false;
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

  // Reading scroll progress bar
  const scrollProgressEl = document.getElementById('scroll-progress');
  function updateScrollProgress() {
    if (!scrollProgressEl) return;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
    scrollProgressEl.style.transform = `scaleX(${ratio.toFixed(4)})`;
  }
  window.addEventListener('scroll', updateScrollProgress, { passive: true });
  updateScrollProgress();

  // Mobile menu
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileNav = document.getElementById('mobile-nav');
  function closeMobileNav() {
    if (!mobileNav || !mobileMenuBtn) return;
    mobileNav.hidden = true;
    mobileMenuBtn.setAttribute('aria-expanded', 'false');
  }

  if (mobileMenuBtn && mobileNav) {
    mobileMenuBtn.addEventListener('click', () => {
      const nextOpen = mobileNav.hidden;
      mobileNav.hidden = !nextOpen;
      mobileMenuBtn.setAttribute('aria-expanded', String(nextOpen));
    });

    mobileNav.querySelectorAll('a, button').forEach((item) => {
      item.addEventListener('click', closeMobileNav);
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
      { rootMargin: '-22% 0px -58% 0px', threshold: [0.1, 0.35] }
    );
    observedSections.forEach((sec) => observer.observe(sec));
  }

  // Copy email, spec & CLI commands
  document.querySelectorAll('[data-copy-email]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const ok = await copyText(EMAIL, `Copied email: ${EMAIL}`);
      const label = btn.querySelector('.copy-email-label');
      if (ok && label) {
        const original = label.textContent;
        label.textContent = 'Copied ✓';
        setTimeout(() => {
          label.textContent = original;
        }, 1800);
      }
    });
  });

  const copySpecBtn = document.getElementById('copy-spec-btn');
  if (copySpecBtn) {
    copySpecBtn.addEventListener('click', () => copyText(SPEC_TEXT, 'Copied profile spec to clipboard'));
  }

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

  // Shared modal/overlay focus management
  let lastFocusedEl = null;
  const projectModal = document.getElementById('project-modal');
  const lightboxModal = document.getElementById('lightbox-modal');
  const resumeModal = document.getElementById('resume-modal');
  const cmdBackdrop = document.getElementById('cmd-palette');

  function getActiveOverlay() {
    if (cmdBackdrop && !cmdBackdrop.hidden) return cmdBackdrop;
    if (lightboxModal && !lightboxModal.hidden) return lightboxModal;
    if (projectModal && !projectModal.hidden) return projectModal;
    if (resumeModal && !resumeModal.hidden) return resumeModal;
    return null;
  }

  function syncScrollLock() {
    document.body.style.overflow = getActiveOverlay() ? 'hidden' : '';
  }

  function trapFocusInOverlay(e, overlay) {
    if (e.key !== 'Tab' || !overlay) return;
    const focusables = Array.from(
      overlay.querySelectorAll(
        'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])'
      )
    ).filter((el) => el.offsetParent !== null);

    if (!focusables.length) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];

    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }

  // Spotlight preview switcher + Lightbox
  const previewTabs = document.querySelectorAll('[data-preview-tab]');
  const spotlightImg = document.getElementById('spotlight-img');
  const spotlightCaption = document.getElementById('spotlight-caption');
  let activePreviewKey = 'overview';

  function setPreviewMedia(key) {
    const media = PREVIEW_MEDIA[key];
    if (!media) return;
    activePreviewKey = key;

    previewTabs.forEach((t) => {
      const active = t.getAttribute('data-preview-tab') === key;
      t.classList.toggle('active', active);
      t.setAttribute('aria-selected', String(active));
    });

    if (spotlightImg && spotlightCaption) {
      spotlightImg.src = media.src;
      spotlightImg.alt = media.alt;
      spotlightCaption.textContent = media.caption;
    }

    syncLightboxMedia(key);
  }

  previewTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const key = tab.getAttribute('data-preview-tab');
      if (key) setPreviewMedia(key);
    });
  });

  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxTitle = document.getElementById('lightbox-title');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxTabs = document.querySelectorAll('[data-lightbox-tab]');
  const lightboxCloseBtn = document.getElementById('lightbox-close');
  const lightboxPrevBtn = document.getElementById('lightbox-prev');
  const lightboxNextBtn = document.getElementById('lightbox-next');

  function syncLightboxMedia(key) {
    const media = PREVIEW_MEDIA[key];
    if (!media) return;
    if (lightboxImg) {
      lightboxImg.src = media.src;
      lightboxImg.alt = media.alt;
    }
    if (lightboxTitle) lightboxTitle.textContent = `The House Tour — ${media.label}`;
    if (lightboxCaption) lightboxCaption.textContent = media.caption;
    lightboxTabs.forEach((t) => {
      const active = t.getAttribute('data-lightbox-tab') === key;
      t.classList.toggle('active', active);
      t.setAttribute('aria-selected', String(active));
    });
  }

  function openLightbox(key) {
    if (!lightboxModal) return;
    lastFocusedEl = document.activeElement;
    setPreviewMedia(key || activePreviewKey);
    lightboxModal.hidden = false;
    syncScrollLock();
    lightboxCloseBtn?.focus();
  }

  function closeLightbox() {
    if (!lightboxModal || lightboxModal.hidden) return;
    lightboxModal.hidden = true;
    syncScrollLock();
    if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
      lastFocusedEl.focus();
    }
  }

  function stepLightbox(delta) {
    const idx = PREVIEW_ORDER.indexOf(activePreviewKey);
    const nextIdx = (idx + delta + PREVIEW_ORDER.length) % PREVIEW_ORDER.length;
    setPreviewMedia(PREVIEW_ORDER[nextIdx]);
  }

  document.getElementById('preview-stage-trigger')?.addEventListener('click', () => openLightbox(activePreviewKey));
  document.getElementById('open-lightbox-btn')?.addEventListener('click', () => openLightbox(activePreviewKey));
  lightboxCloseBtn?.addEventListener('click', closeLightbox);
  lightboxPrevBtn?.addEventListener('click', () => stepLightbox(-1));
  lightboxNextBtn?.addEventListener('click', () => stepLightbox(1));
  lightboxTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const key = tab.getAttribute('data-lightbox-tab');
      if (key) setPreviewMedia(key);
    });
  });
  lightboxModal?.addEventListener('click', (e) => {
    if (e.target === lightboxModal) closeLightbox();
  });

  // Project category filter + keyword search
  const filterPills = document.querySelectorAll('[data-filter]');
  const projectCards = Array.from(document.querySelectorAll('.project-card'));
  const filterStatus = document.getElementById('filter-status');
  const projectSearch = document.getElementById('project-search');
  const projectsEmpty = document.getElementById('projects-empty');
  const resetFiltersBtn = document.getElementById('reset-filters-btn');
  let activeCategory = 'all';

  function applyProjectFilters() {
    const query = (projectSearch?.value || '').trim().toLowerCase();
    const visibleCards = [];

    projectCards.forEach((card) => {
      card.classList.remove('span-full');
      const matchesCat = activeCategory === 'all' || card.dataset.category === activeCategory;
      const haystack = `${card.textContent || ''} ${card.dataset.keywords || ''}`.toLowerCase();
      const matchesQuery = !query || haystack.includes(query);
      const show = matchesCat && matchesQuery;
      card.hidden = !show;
      if (show) visibleCards.push(card);
    });

    if (visibleCards.length > 1 && visibleCards.length % 2 === 1) {
      visibleCards[visibleCards.length - 1].classList.add('span-full');
    }

    filterPills.forEach((pill) => {
      const isMatch = pill.dataset.filter === activeCategory;
      pill.classList.toggle('active', isMatch);
      pill.setAttribute('aria-pressed', String(isMatch));
    });

    if (filterStatus) {
      filterStatus.textContent = `Showing ${visibleCards.length} of ${projectCards.length} projects`;
    }
    if (projectsEmpty) {
      projectsEmpty.hidden = visibleCards.length > 0;
    }
  }

  filterPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      activeCategory = pill.dataset.filter || 'all';
      applyProjectFilters();
    });
  });

  projectSearch?.addEventListener('input', applyProjectFilters);

  resetFiltersBtn?.addEventListener('click', () => {
    activeCategory = 'all';
    if (projectSearch) projectSearch.value = '';
    applyProjectFilters();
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

      topoTriggers.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-pressed', String(active));
      });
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

  // Architecture Modal with prev/next case study switcher
  const modalTitle = document.getElementById('modal-title');
  const modalBadges = document.getElementById('modal-badges');
  const modalBody = document.getElementById('modal-body');
  const modalFooter = document.getElementById('modal-footer');
  const modalCloseBtn = document.getElementById('modal-close');

  function openProjectModal(projectId, preserveFocusReturn) {
    const item = PROJECTS[projectId];
    if (!item || !projectModal) return;

    if (!preserveFocusReturn) {
      lastFocusedEl = document.activeElement;
    }
    modalTitle.textContent = item.title;

    modalBadges.innerHTML = '';
    item.badges.forEach((b) => {
      const span = document.createElement('span');
      span.className = `badge badge-${b.tone}`;
      span.textContent = b.text;
      modalBadges.appendChild(span);
    });

    modalBody.innerHTML = '';

    [
      { label: 'Problem', text: item.problem },
      { label: 'Architecture', text: item.architecture }
    ].forEach((s) => {
      const sec = document.createElement('div');
      sec.className = 'modal-section';
      const h4 = document.createElement('h4');
      h4.textContent = s.label;
      const p = document.createElement('p');
      p.textContent = s.text;
      sec.append(h4, p);
      modalBody.appendChild(sec);
    });

    if (item.cli) {
      const cliSec = document.createElement('div');
      cliSec.className = 'modal-section';
      const h4Cli = document.createElement('h4');
      h4Cli.textContent = 'Quick Command';
      const box = document.createElement('div');
      box.className = 'modal-cli-box';
      const code = document.createElement('code');
      code.textContent = `$ ${item.cli}`;
      const copyBtn = document.createElement('button');
      copyBtn.type = 'button';
      copyBtn.className = 'copy-mini';
      copyBtn.textContent = 'Copy';
      copyBtn.addEventListener('click', () => copyText(item.cli, 'Command copied to clipboard'));
      box.append(code, copyBtn);
      cliSec.append(h4Cli, box);
      modalBody.appendChild(cliSec);
    }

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

    const navWrap = document.createElement('div');
    navWrap.className = 'modal-footer-nav';
    const currIdx = PROJECT_ORDER.indexOf(projectId);
    const prevId = PROJECT_ORDER[(currIdx - 1 + PROJECT_ORDER.length) % PROJECT_ORDER.length];
    const nextId = PROJECT_ORDER[(currIdx + 1) % PROJECT_ORDER.length];

    const prevBtn = document.createElement('button');
    prevBtn.type = 'button';
    prevBtn.className = 'btn btn-ghost btn-sm';
    prevBtn.textContent = '← Prev Case Study';
    prevBtn.addEventListener('click', () => openProjectModal(prevId, true));

    const nextBtn = document.createElement('button');
    nextBtn.type = 'button';
    nextBtn.className = 'btn btn-ghost btn-sm';
    nextBtn.textContent = 'Next Case Study →';
    nextBtn.addEventListener('click', () => openProjectModal(nextId, true));
    navWrap.append(prevBtn, nextBtn);

    const actionsWrap = document.createElement('div');
    actionsWrap.className = 'modal-footer-actions';
    item.links.forEach((lnk) => {
      const a = document.createElement('a');
      a.href = lnk.href;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      a.className = lnk.primary ? 'btn btn-primary btn-sm' : 'btn btn-secondary btn-sm';
      a.textContent = lnk.label;
      actionsWrap.appendChild(a);
    });
    const closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'btn btn-secondary btn-sm';
    closeBtn.textContent = 'Close';
    closeBtn.addEventListener('click', closeProjectModal);
    actionsWrap.appendChild(closeBtn);

    modalFooter.append(navWrap, actionsWrap);

    projectModal.hidden = false;
    syncScrollLock();
    modalCloseBtn?.focus();
  }

  function closeProjectModal() {
    if (!projectModal || projectModal.hidden) return;
    projectModal.hidden = true;
    syncScrollLock();
    if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
      lastFocusedEl.focus();
    }
  }

  document.querySelectorAll('[data-project-open]').forEach((btn) => {
    btn.addEventListener('click', () => {
      openProjectModal(btn.getAttribute('data-project-open'));
    });
  });

  modalCloseBtn?.addEventListener('click', closeProjectModal);
  projectModal?.addEventListener('click', (e) => {
    if (e.target === projectModal) closeProjectModal();
  });

  // Web Resume Sheet Modal + Print / Copy Summary
  const resumeCloseBtn = document.getElementById('resume-close');
  const printResumeBtn = document.getElementById('print-resume-btn');
  const copyResumeMdBtn = document.getElementById('copy-resume-md');

  function openResumeModal() {
    if (!resumeModal) return;
    lastFocusedEl = document.activeElement;
    closeMobileNav();
    resumeModal.hidden = false;
    syncScrollLock();
    printResumeBtn?.focus();
  }

  function closeResumeModal() {
    if (!resumeModal || resumeModal.hidden) return;
    resumeModal.hidden = true;
    syncScrollLock();
    if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
      lastFocusedEl.focus();
    }
  }

  document.querySelectorAll('[data-open-resume]').forEach((btn) => {
    btn.addEventListener('click', openResumeModal);
  });

  resumeCloseBtn?.addEventListener('click', closeResumeModal);
  resumeModal?.addEventListener('click', (e) => {
    if (e.target === resumeModal) closeResumeModal();
  });

  printResumeBtn?.addEventListener('click', () => {
    window.print();
  });

  copyResumeMdBtn?.addEventListener('click', () => {
    copyText(RESUME_SUMMARY_TEXT, 'Copied zero-PII resume summary to clipboard');
  });

  // Command Palette (⌘K) with skill keyword matching
  const cmdInput = document.getElementById('cmd-input');
  const cmdResults = document.getElementById('cmd-results');
  const cmdTrigger = document.getElementById('cmd-trigger');
  const openCmdFromConsole = document.getElementById('open-cmd-from-console');
  const footerCmdBtn = document.getElementById('footer-cmd-btn');

  const COMMANDS = [
    {
      title: 'Open Privacy-Safe Web Resume Sheet',
      sub: 'ATS-clean printable resume view (zero PII)',
      keywords: 'resume cv pdf print experience target aci',
      kind: 'Resume',
      action: openResumeModal
    },
    {
      title: 'Print / Save Web Resume as PDF',
      sub: 'Opens browser print sheet with zero-PII white-paper layout',
      keywords: 'print pdf save export resume cv',
      kind: 'Action',
      action: () => {
        openResumeModal();
        setTimeout(() => window.print(), 120);
      }
    },
    {
      title: 'Experience: Target Corporation (Senior Software Engineer)',
      sub: 'Jul 2022–Present · Java 17, Spring Boot, Kafka, Temporal, IAM 300K+, SAFER, MCP Hub',
      keywords: 'java spring boot kafka temporal iam safer mcp hub rogue access gcp gke',
      kind: 'Experience',
      action: () => document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' })
    },
    {
      title: 'Experience: ACI Worldwide (Software Engineer II)',
      sub: 'Jul 2018–Jul 2022 · Java, Groovy, ISO 20022, Zelle, NPP, STET, 99.9% uptime',
      keywords: 'java groovy iso 20022 zelle npp stet paynet xsd payments reliability',
      kind: 'Experience',
      action: () => document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' })
    },
    {
      title: 'The House Tour (Homelab Command Center)',
      sub: 'Open architecture notes · React 19, Express 5, React Flow, Docker, Tailscale',
      keywords: 'typescript react express docker tailscale xterm homelab observability',
      kind: 'Project',
      action: () => openProjectModal('the-house-tour')
    },
    {
      title: 'Inspect The House Tour Screenshots (1440×900 Lightbox)',
      sub: 'Overview, Flows, Tailmesh, Security Audit, Apps, Servers & NFS',
      keywords: 'screenshots preview gallery demo tailmesh audit',
      kind: 'Gallery',
      action: () => openLightbox(activePreviewKey)
    },
    {
      title: 'Launch The House Tour Live Demo',
      sub: 'Interactive hosted cluster demo (Privacy Mode)',
      keywords: 'live demo tour',
      kind: 'External ↗',
      action: () => window.open('https://hardiksethi22.github.io/the-house-tour/', '_blank', 'noopener,noreferrer')
    },
    {
      title: 'MCP Label (@mcp-label/cli)',
      sub: 'Privacy & safety nutrition label for MCP servers · npm published',
      keywords: 'mcp ai security owasp typescript npm cli monorepo',
      kind: 'Project',
      action: () => openProjectModal('mcp-label')
    },
    {
      title: 'TagTrail (Native macOS Swift App)',
      sub: 'SwiftUI/AppKit, MapKit, SQLite WAL, Keychain & Python IPC worker',
      keywords: 'swift swiftui appkit macos sqlite keychain mapkit',
      kind: 'Project',
      action: () => openProjectModal('tagtrail')
    },
    {
      title: 'Storage Compass (Swift 6 Read-Only Analyzer)',
      sub: 'Liquid Glass macOS app, 80 tests, SwiftPM, SQLite Actor',
      keywords: 'swift 6 swiftpm macos liquid glass sqlite read-only',
      kind: 'Case Study',
      action: () => openProjectModal('storage-compass')
    },
    {
      title: 'AI Photo Selector (Gemini + Apps Script)',
      sub: 'Zero-server Drive photo ranking & selection',
      keywords: 'gemini ai apps script google drive javascript',
      kind: 'Project',
      action: () => openProjectModal('ai-photo-selector')
    },
    {
      title: 'Dual-Node Hybrid Homelab Mesh',
      sub: 'Oracle Cloud ARM + Home Ubuntu over Tailscale & NFSv4',
      keywords: 'tailscale nfsv4 wireguard oracle cloud docker homelab',
      kind: 'Infra',
      action: () => openProjectModal('sethihomelab')
    },
    {
      title: 'Open Source: vega-org/vega-app PR #619',
      sub: 'Merged VLC-inspired seekbar time display toggle (React Native)',
      keywords: 'react native typescript jest open source pr',
      kind: 'Open Source ↗',
      action: () => window.open('https://github.com/vega-org/vega-app/pull/619', '_blank', 'noopener,noreferrer')
    },
    {
      title: 'Open Source: jelhub/scimgateway PR #153 & #155',
      sub: 'Merged SCIM 2.0 async for...of & SOAP plugin fixes',
      keywords: 'scim identity provisioning typescript open source iam',
      kind: 'Open Source ↗',
      action: () => window.open('https://github.com/jelhub/scimgateway/pull/153', '_blank', 'noopener,noreferrer')
    },
    {
      title: 'Jump to Homelab Topology Inspector',
      sub: 'Inspect Cloud ARM, Tailscale Mesh & Home Node',
      keywords: 'homelab topology wireguard nfsv4 cloud',
      kind: 'Section',
      action: () => document.getElementById('homelab')?.scrollIntoView({ behavior: 'smooth' })
    },
    {
      title: 'Jump to Certifications & Education',
      sub: 'OCA Java SE 8, CSM, DevOps Engineer, VIT B.Tech 8.55',
      keywords: 'oca java csm devops vit university certifications education',
      kind: 'Section',
      action: () => document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' })
    },
    {
      title: 'Copy Email Address',
      sub: EMAIL,
      keywords: 'contact email mail',
      kind: 'Action',
      action: () => copyText(EMAIL, `Copied email: ${EMAIL}`)
    },
    {
      title: 'Toggle Graphite Dark / Crisp Light Theme',
      sub: 'Switch appearance mode',
      keywords: 'theme dark light mode appearance',
      kind: 'Action',
      action: toggleTheme
    },
    {
      title: 'Open GitHub Profile',
      sub: 'github.com/hardiksethi22',
      keywords: 'github repos code',
      kind: 'External ↗',
      action: () => window.open('https://github.com/hardiksethi22', '_blank', 'noopener,noreferrer')
    },
    {
      title: 'Open LinkedIn Profile',
      sub: 'linkedin.com/in/hardiksethi22',
      keywords: 'linkedin contact profile',
      kind: 'External ↗',
      action: () => window.open('https://www.linkedin.com/in/hardiksethi22', '_blank', 'noopener,noreferrer')
    }
  ];

  let filteredCmds = [...COMMANDS];
  let selectedIdx = 0;

  function filterCommands(rawQuery) {
    const q = (rawQuery || '').trim().toLowerCase();
    filteredCmds = COMMANDS.filter((c) =>
      `${c.title} ${c.sub} ${c.kind} ${c.keywords || ''}`.toLowerCase().includes(q)
    );
    selectedIdx = 0;
    renderCmdResults();
  }

  function renderCmdResults() {
    if (!cmdResults) return;
    cmdResults.innerHTML = '';

    if (!filteredCmds.length) {
      const empty = document.createElement('li');
      empty.className = 'cmd-empty';
      empty.textContent = 'No matching roles, skills, projects, or actions.';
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

      if (idx === selectedIdx) {
        btn.scrollIntoView({ block: 'nearest' });
      }
    });
  }

  function openCmdPalette(initialQuery) {
    if (!cmdBackdrop || !cmdInput) return;
    lastFocusedEl = document.activeElement;
    cmdBackdrop.hidden = false;
    syncScrollLock();
    cmdInput.value = initialQuery || '';
    filterCommands(cmdInput.value);
    cmdInput.focus();
  }

  function closeCmdPalette() {
    if (!cmdBackdrop || cmdBackdrop.hidden) return;
    cmdBackdrop.hidden = true;
    syncScrollLock();
    if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
      lastFocusedEl.focus();
    }
  }

  cmdTrigger?.addEventListener('click', () => openCmdPalette(''));
  openCmdFromConsole?.addEventListener('click', () => openCmdPalette(''));
  footerCmdBtn?.addEventListener('click', () => openCmdPalette(''));

  document.querySelectorAll('[data-cmd-query]').forEach((btn) => {
    btn.addEventListener('click', () => {
      openCmdPalette(btn.getAttribute('data-cmd-query') || '');
    });
  });

  cmdBackdrop?.addEventListener('click', (e) => {
    if (e.target === cmdBackdrop) closeCmdPalette();
  });

  cmdInput?.addEventListener('input', () => {
    filterCommands(cmdInput.value);
  });

  // Global keyboard shortcuts, escape handling, lightbox arrows & focus trapping
  document.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (cmdBackdrop && !cmdBackdrop.hidden) {
        closeCmdPalette();
      } else {
        closeProjectModal();
        closeLightbox();
        closeResumeModal();
        openCmdPalette('');
      }
      return;
    }

    if (e.key === 'Escape') {
      if (cmdBackdrop && !cmdBackdrop.hidden) closeCmdPalette();
      else if (lightboxModal && !lightboxModal.hidden) closeLightbox();
      else if (projectModal && !projectModal.hidden) closeProjectModal();
      else if (resumeModal && !resumeModal.hidden) closeResumeModal();
      else if (mobileNav && !mobileNav.hidden) closeMobileNav();
      return;
    }

    const activeOverlay = getActiveOverlay();
    if (e.key === 'Tab' && activeOverlay) {
      trapFocusInOverlay(e, activeOverlay);
      return;
    }

    if (lightboxModal && !lightboxModal.hidden) {
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        stepLightbox(1);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        stepLightbox(-1);
      }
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

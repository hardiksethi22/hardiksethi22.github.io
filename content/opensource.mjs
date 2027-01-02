// Open-source contribution ledger. Each entry was checked against the pull
// request on GitHub (status, merge date and diff size). Popularity of an
// upstream project is intentionally not displayed.

export const upstreams = [
  {
    id: 'twindesk',
    name: 'TwinDesk',
    repo: 'InukaAsith/TwinDesk',
    url: 'https://github.com/InukaAsith/TwinDesk',
    fork: 'https://github.com/hardiksethi22/TwinDesk',
    stack: 'JavaScript · GPLv3',
    description: 'An open-source cross-device workspace app (GPLv3, JavaScript) that shares screens, files, clipboard, audio, input and notifications across desktop, mobile and web.',
    role: 'Open-Source Contributor',
    roleNote: 'I do not hold an official maintainer role. TwinDesk has one maintainer who reviews and merges pull requests.',
    contributions: [
      {
        number: 980,
        title: 'Wire TailTurn WebRTC relay on Mac, Linux and classic Windows',
        prTitle: 'Wire TailTurn WebRTC relay on Mac, Linux, and classic Windows',
        status: 'Merged',
        date: '2026-12-30',
        areas: ['WebRTC', 'Tailscale', 'Cross-platform'],
        problem:
          'A prior change wired the scoped Tailscale WebRTC TURN relay (TailTurn) only into the Windows multi-device server, leaving Mac, Linux and classic Windows apps and host-side media senders without it.',
        contribution:
          'Wired TailTurn into the five remaining desktop servers, their app lifecycles (with teardown on quit) and six host-side media and audio senders while preserving USB precedence and existing release and reclaim guards, and added wiring assertions across all six servers, six main entrypoints and seven media senders.',
        impact: 'Merged by the maintainer. Diff size **+133 / −23** across 17 files.',
      },
      {
        number: 948,
        title: 'Align sidebar scroll across desktop shells and fix RTL/CSS issues',
        prTitle: 'Desktop: align #side-scroll across shells, guard #webdevs gap, clean up dead CSS, and fix RTL alignment',
        status: 'Merged',
        date: '2026-12-30',
        areas: ['Desktop UI', 'CSS', 'RTL'],
        problem:
          'After the macOS sidebar fix (#924), classic Windows and Linux desktop shells still used different scroll layouts, a sibling spacing rule could misfire when intermediate elements were visible, dead CSS remained and RTL overrides broke padding and divider symmetry.',
        contribution:
          'Aligned classic Windows and Linux shells onto the shared #side-scroll layout, guarded the #webdevs gap selector against visible elements between them, removed unused .side-drag CSS, fixed stale RTL padding and divider overrides and switched physical left/right layout rules to CSS logical properties across shared and mesh stylesheets.',
        impact: 'Merged by the maintainer. Diff size **+93 / −79** across 16 files.',
      },
      {
        number: 924,
        title: 'Keep scrolled macOS sidebar below traffic lights and prevent clipping',
        prTitle: 'Mac: keep scrolled sidebar below traffic lights and prevent #side-scroll clipping',
        status: 'Merged',
        date: '2026-12-29',
        areas: ['macOS', 'Desktop UI', 'RTL'],
        problem:
          'In the classic macOS app, scrolling the sidebar moved navigation items behind the window traffic lights, and sibling margin rules could clip the first visible device list inside #side-scroll.',
        contribution:
          'Mirrored the multi-device sidebar structure so window controls and the identity header stay pinned while device lists and navigation scroll inside #side-scroll, kept #side-scroll flexible on short windows with no peer connected, positioned the RTL intro skip button clear of the traffic lights and guarded sibling margin-top rules.',
        impact: 'Merged by the maintainer. Diff size **+26 / −21** across 4 files.',
      },
    ],
  },
  {
    id: 'vega',
    name: 'Vega',
    repo: 'vega-org/vega-app',
    url: 'https://github.com/vega-org/vega-app',
    fork: 'https://github.com/hardiksethi22/vega-app',
    stack: 'TypeScript · React Native',
    description: 'An open-source media playback application for Android, built with TypeScript and React Native.',
    role: 'Open-Source Contributor',
    roleNote: 'I do not hold an official maintainer role. My access is limited to opening pull requests, and a maintainer reviews and merges each one.',
    contributions: [
      {
        number: 764,
        title: 'Android Auto and Apple CarPlay support (audio while driving, parked-only video)',
        prTitle: 'feat(car): add Android Auto and Apple CarPlay support (audio while driving, parked-only video)',
        status: 'Merged',
        date: '2027-01-01',
        areas: ['Android Auto', 'Apple CarPlay', 'Media playback'],
        problem:
          'Vega had no in-car playback integration on Android Auto or Apple CarPlay, nor shared catalog/resume sync or park-to-drive handoff across phone, cast and car surfaces.',
        contribution:
          'Built Android Auto (Media3 MediaLibraryService, Expo config plugin, trusted-controller checks, atomic JSON store, cross-surface pause coordinator, EXPO_TV=1 opt-out) and Apple CarPlay (CPTemplateApplicationSceneDelegate, audio-only AVPlayer, MPRemoteCommandCenter/MPNowPlayingInfoCenter, entitlement-gated build flags) sharing one carCatalog.ts schema. Enforces audio-only playback while driving and OS-gated parked-only video with no restriction bypasses, plus optional park-to-drive audio handoff and unit tests.',
        impact: 'Merged by the maintainer. Diff size **+7,012 / −45** across 31 files.',
      },
      {
        number: 748,
        title: 'Android TV focus animations, D-pad navigation and remote controls',
        prTitle: 'fix(tv): polish Android TV focus animations, D-pad navigation, and remote controls',
        status: 'Merged',
        date: '2026-12-18',
        areas: ['Android TV', 'D-pad navigation', 'Player'],
        problem:
          'Android TV had broken focus scaling, layout-shifting focus borders, D-pad routing gaps, untrapped modals, screen remounts on focus changes and double-firing remote key presses.',
        contribution:
          'Fixed Reanimated spring damping coefficients and native-driver focus/press motion while keeping mobile paths free of TV focus hooks. Repaired D-pad focus routing across Home, Search, Library, Settings and Downloads, added 4-direction modal focus traps with a UIManager device-focus fallback, and ignored Android TV ACTION_UP key-release events so playback and seek controls no longer double-fire, backed by unit tests.',
        impact: 'Merged by the maintainer. Diff size **+2,520 / −842** across 38 files.',
      },
      {
        number: 740,
        title: 'Swipe actions, sort options and auto-download for followed shows',
        prTitle: 'feat(downloads): swipe actions, sort options, and auto-download for followed shows',
        status: 'Merged',
        date: '2026-12-17',
        areas: ['Downloads', 'Followed shows'],
        problem: 'Managing a long list of downloads and following new episodes required manual steps.',
        contribution:
          'Added swipe actions on downloads, ten sort options and an opt-in, per-show auto-download setting for followed shows. Auto-download reuses the existing download pipeline, so concurrency limits, queue ordering and Wi-Fi-only settings still apply.',
        impact: 'Merged by the maintainer. Diff size **+1,073 / −190** across 9 files.',
      },
      {
        number: 733,
        title: 'Pause all and resume all for Current Downloads',
        prTitle: 'feat(downloads): pause all and resume all Current Downloads',
        status: 'Merged',
        date: '2026-12-16',
        areas: ['Downloads'],
        problem: 'Pausing or resuming many downloads meant acting on each one.',
        contribution: 'Added bulk pause and resume actions. The pause action also covers queued downloads, so the queue does not start new work while paused.',
        impact: 'Merged by the maintainer. Diff size **+193 / −16** across 3 files.',
      },
      {
        number: 732,
        title: 'Title search in the Library screen',
        prTitle: 'feat(library): search titles in the Library screen',
        status: 'Merged',
        date: '2026-12-16',
        areas: ['Library', 'Search'],
        problem: 'Finding a title in a large library required scrolling.',
        contribution: 'Added Library search that ignores case and accents and matches all typed words in any order, with tests.',
        impact: 'Merged by the maintainer. Diff size **+168 / −7** across 3 files.',
      },
      {
        number: 619,
        title: 'VLC-inspired time display toggle on the seekbar',
        prTitle: 'feat(player): add VLC-inspired time display toggle on seekbar',
        status: 'Merged',
        date: '2026-11-01',
        areas: ['Player', 'Android TV', 'Casting'],
        problem: 'Viewers could not switch the player between remaining and total playback time.',
        contribution:
          'Added a tap-to-toggle between remaining and total time, consistent HH:MM:SS formatting, a seek-delta preview and a persisted “Show remaining time” setting. The change covers the mobile player, TV and Cast controls and the remote scrubber, and includes unit tests.',
        impact: 'Merged by the maintainer. Diff size **+771 / −284** across 9 files.',
      },
    ],
  },
  {
    id: 'scimgateway',
    name: 'SCIM Gateway',
    repo: 'jelhub/scimgateway',
    url: 'https://github.com/jelhub/scimgateway',
    fork: 'https://github.com/hardiksethi22/scimgateway',
    stack: 'TypeScript · MIT',
    description: 'An MIT-licensed SCIM gateway, written in TypeScript, for user provisioning to other endpoints.',
    role: 'Open-Source Contributor',
    roleNote: 'These are small, targeted fixes. Both address the same class of bug in different plugins.',
    contributions: [
      {
        number: 155,
        title: 'Correct async iteration in the SOAP plugin',
        prTitle: 'Update plugin-soap.ts',
        status: 'Merged',
        date: '2025-05-12',
        areas: ['SOAP plugin', 'Group membership'],
        problem: 'An await inside Array.forEach is not awaited by the caller, so the surrounding code can continue before the asynchronous work has finished.',
        contribution: 'Replaced the forEach with a for…of loop in the SOAP plugin’s group modification path so each member operation completes in order, and returned an explicit value.',
        impact: 'Merged by the maintainer. Diff size **+3 / −4** in one file, lib/plugin-soap.ts.',
      },
      {
        number: 153,
        title: 'Correct async iteration in the Loki plugin',
        prTitle: 'removing await and changing to for of loop',
        status: 'Merged',
        date: '2025-05-12',
        areas: ['Loki plugin', 'Group membership'],
        problem: 'The same forEach-with-await pattern in the Loki plugin’s group modification path.',
        contribution: 'Replaced the forEach with a for…of loop so member additions and removals run sequentially and are awaited.',
        impact: 'Merged by the maintainer. Diff size **+3 / −3** in one file, lib/plugin-loki.ts.',
      },
    ],
    why: 'SCIM is the interoperability protocol behind much automated identity provisioning, so correctness bugs in group handling directly affect who ends up with which access. It connects to my professional work on identity lifecycle systems.',
  },
];

export const adoptedContributions = [
  {
    id: 'twindesk-1011',
    repo: 'InukaAsith/TwinDesk',
    number: 1011,
    status: 'Ported',
    date: '2027-01-02',
    title: 'Manual Use USB button on desktop Android Overview (TwinDesk 4)',
    areas: ['Desktop UI', 'USB / ADB', 'TwinDesk 4'],
    refLabel: 'Co-authored',
    refNote: 'TwinDesk 4',
    problem:
      'When a connected Android phone was plugged in over USB but already connected over another transport, desktop Overview had no manual button to switch the session to USB (unlike Wi-Fi Direct and hotspot).',
    contribution:
      'Opened issue #1010 and PR #1011 adding a manual Use USB button gated on Android, non-USB and cable-present state across all six desktop shells (macOS, Windows and Linux, classic and mesh), wired connectUsb through IPC/preload, emitted change events on USB plug-in in wired.js and added unit tests.',
    impact:
      'Not merged as a branch: on Jan 2, 2027 the maintainer noted TwinDesk 4’s engine is rewritten in C++ and ported the change by hand with co-author credit, scheduled for the TwinDesk 4 release. Excluded from merged-PR totals.',
    links: [
      { label: 'View PR #1011', href: 'https://github.com/InukaAsith/TwinDesk/pull/1011' },
      { label: 'View issue #1010', href: 'https://github.com/InukaAsith/TwinDesk/issues/1010' },
    ],
  },
  {
    id: 'twindesk-plugins-38',
    repo: 'InukaAsith/twindesk-plugins',
    number: 38,
    status: 'Adopted',
    date: '2027-01-02',
    title: 'Cast to TV plugin (Google Cast and DLNA), rewritten for TwinDesk 4',
    areas: ['Google Cast', 'DLNA / UPnP', 'TwinDesk 4'],
    refLabel: 'Merged in #39',
    refNote: 'TwinDesk 4 only',
    problem:
      'TwinDesk had no plugin to cast local video or audio files or direct media URLs to smart TVs and speakers without installing a TV app.',
    contribution:
      'Submitted PR #38 implementing the pure-Node Cast to TV plugin (zero npm dependencies) with SSDP/DLNA and Google Cast (mDNS + CastV2) discovery, a token-gated HTTP Range server for seeking, playback and volume controls, stale mediaSessionId recovery, macOS Local Network prompt handling and unit tests.',
    impact:
      'Not merged directly: on Jan 2, 2027 the maintainer noted TwinDesk 4 adjustments were needed before adding #38, then rewrote and merged it as Cast to TV 1.0.0 in #39 with attribution (“by @hardiksethi22”). Targets TwinDesk 4 only; excluded from merged-PR totals.',
    links: [
      { label: 'View PR #38', href: 'https://github.com/InukaAsith/twindesk-plugins/pull/38' },
      { label: 'View merged PR #39', href: 'https://github.com/InukaAsith/twindesk-plugins/pull/39' },
    ],
  },
];

export const ossNote =
  'Only directly merged pull requests I authored are counted in the ledger totals above. Work ported or rewritten for an upcoming release by a maintainer with attribution is listed separately under TwinDesk 4 adoptions (not counted in merged totals). Closed or unmerged pull requests such as SCIM Gateway #154 (duplicate of #153) are excluded.';

export const ownRepos = [
  { name: 'Porchlight', href: '/work/porchlight/', kind: 'Self-hosted ops · MIT', note: 'Agentless infrastructure observability console built with TypeScript, Node.js and React.' },
  { name: 'MCP Label', href: '/work/mcp-label/', kind: 'Security CLI · npm · MIT', note: 'Local-first MCP permission and install-risk analyzer, published as @mcp-label/cli.' },
  { name: 'tailmesh', href: 'https://github.com/hardiksethi22/tailmesh', kind: 'Go networking · MIT', note: 'Strictly read-only Tailscale topology visualizer, ACL/Grants verifier and offline doctor CLI.' },
  { name: 'tslinks', href: 'https://github.com/hardiksethi22/tslinks', kind: 'Go · tsnet · MIT', note: 'Multi-namespace golink server with WhoIs policies and pure-Go SQLite (WAL).' },
  { name: 'TagTrail', href: 'https://github.com/hardiksethi22/tagtrail', kind: 'macOS · Android · GPLv3', note: 'Local-first macOS 14+, Android 8+ and optional self-hosted sighting timeline built with Swift, Kotlin and SQLite.' },
  { name: 'AI Photo Selector', href: 'https://github.com/hardiksethi22/ai-photo-selector', kind: 'Automation · MIT', note: 'Google Apps Script photo selection with Gemini inside Google Workspace.' },
];

export function prDiff(pr) {
  const diff = pr.impact.match(/\+\s*([\d,]+)\s*\/\s*−\s*([\d,]+)/);
  const files = pr.impact.match(/across\s+(\d+)\s+files|in\s+one\s+file/);
  return {
    add: diff ? Number(diff[1].replace(/,/g, '')) : 0,
    del: diff ? Number(diff[2].replace(/,/g, '')) : 0,
    files: files ? (files[1] ? Number(files[1]) : 1) : 0,
  };
}

export function upstreamStats(up) {
  return up.contributions.reduce(
    (acc, pr) => {
      const d = prDiff(pr);
      return {
        prs: acc.prs + 1,
        add: acc.add + d.add,
        del: acc.del + d.del,
        files: acc.files + d.files,
        latest: pr.date > acc.latest ? pr.date : acc.latest,
      };
    },
    { prs: 0, add: 0, del: 0, files: 0, latest: '' },
  );
}

export function totalOssStats() {
  return upstreams.reduce(
    (acc, up) => {
      const s = upstreamStats(up);
      return {
        repos: acc.repos + 1,
        prs: acc.prs + s.prs,
        add: acc.add + s.add,
        del: acc.del + s.del,
        files: acc.files + s.files,
        latest: s.latest > acc.latest ? s.latest : acc.latest,
      };
    },
    { repos: 0, prs: 0, add: 0, del: 0, files: 0, latest: '' },
  );
}

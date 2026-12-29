// Open-source contribution ledger. Each entry was checked against the pull
// request on GitHub (status, merge date and diff size). Popularity of an
// upstream project is intentionally not displayed.

export const upstreams = [
  {
    id: 'vega',
    name: 'Vega',
    repo: 'vega-org/vega-app',
    url: 'https://github.com/vega-org/vega-app',
    fork: 'https://github.com/hardiksethi22/vega-app',
    description: 'An open-source media playback application for Android, built with TypeScript and React Native.',
    role: 'Open-Source Contributor',
    roleNote: 'I do not hold an official maintainer role. My access is limited to opening pull requests, and a maintainer reviews and merges each one.',
    contributions: [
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

export const ossNote =
  'Closed or unmerged pull requests are not listed as contributions. A third pull request to SCIM Gateway (#154) was closed as a duplicate of #153.';

export const ownRepos = [
  { name: 'Porchlight', href: '/work/porchlight/', note: 'Self-hosted infrastructure operations platform. MIT.' },
  { name: 'MCP Label', href: '/work/mcp-label/', note: 'MCP permission and install-risk analyzer, published on npm. MIT.' },
  { name: 'AI Photo Selector', href: 'https://github.com/hardiksethi22/ai-photo-selector', note: 'Google Apps Script photo selection with Gemini. MIT.' },
];

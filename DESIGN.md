# Design system

The source of truth is `assets/css/site.css` (tokens at the top). This file explains the intent so changes stay coherent.

## Principles

- **Editorial first, restrained glass second.** Typography and spacing carry the hierarchy. Frosted glass is limited to chrome and summary cards (header, hero facts and recruiter snapshot, metric and pillar cards, buttons, command palette). Long-form reading surfaces (résumé, case-study prose, lightbox) stay solid. No particles, no animated backgrounds, no skill bars, no typewriter effects.
- **Content and controls are visibly different.** Reading text is calm and neutral. Interactive elements use the single accent colour and a consistent focus ring.
- **One accent.** Emerald green: `#34d399` in dark mode, deeper `#047857` in light mode. The "merged" and "verified" states reuse the same green, so status is always carried by text as well as colour. Nothing else is semantic colour.
- **Depth through disclosure.** Short summary first, then a link to a case study, the open-source ledger or the lab.
- **Resilient.** Works without JavaScript, in forced-colours mode, with reduced motion, at 320px, at 150% text size and in print.

## Typography

- **Inter** (variable, self-hosted) for text and headings. Weights 400 to 700.
- **JetBrains Mono** (self-hosted) only for technical metadata: eyebrows, dates and PR references, commands, code, architecture labels and keyboard hints.
- Fluid sizes with `clamp()`: hero h1 about 35px to 60px, page titles 32px to 52px, section titles 26px to 38px, body 17px with a 1.65 line height. Headings use tight tracking (about -0.03em) and no heading uses more than weight 700.
- Reading measure is capped: 44rem for single-column prose and 56rem for wide reading columns.

## Colour

Tokens are CSS custom properties on `:root` (dark, default) and `:root[data-theme="light"]`. The OS preference is read first and the manual choice is stored in `localStorage`.

| Token | Dark | Light |
| --- | --- | --- |
| `--bg` | `#090a0d` | `#f8fafc` |
| `--surface` / `--surface-2` | `#101217` / `#12151c` | `#ffffff` / `#f1f5f9` |
| `--text` / `--text-2` / `--text-3` | `#f4f6fb` / `#b6bfcf` / `#98a2b5` | `#0f172a` / `#334155` / `#475569` |
| `--accent` / `--accent-strong` | `#34d399` / `#6ee7b7` | `#047857` / `#065f46` |
| `--ok` | `#34d399` | `#047857` |
| `--glass` / `--glass-strong` | `rgba(20,23,30,.55)` / `rgba(14,16,21,.78)` | `rgba(255,255,255,.6)` / `rgba(255,255,255,.8)` |
| `--glass-border` | `rgba(255,255,255,.1)` | `rgba(15,23,42,.1)` |
| `--glow-a` / `--glow-b` | `rgba(52,211,153,.18)` / `rgba(45,212,191,.11)` | `rgba(16,185,129,.14)` / `rgba(20,184,166,.09)` |

## Glass

- `--glass-blur` (`blur(18px) saturate(1.6)`) is applied through `backdrop-filter`. The header's glass sits on `.site-header::before` because a nested `backdrop-filter` would only blur the header's own content and not the page behind it; the mobile menu panel has its own strong glass.
- A static, fixed, non-interactive green glow (`body::before`) gives the glass something to blur. It is not animated.
- Fallbacks: browsers without `backdrop-filter` get solid `--surface`; `prefers-reduced-transparency`, `forced-colors` and print remove blur, glow and transparency.
- Text on glass must still pass AA against the worst-case backdrop; `a11y.spec.mjs` runs axe on every page in both themes.

All text and control combinations pass WCAG AA contrast; `tests/e2e/a11y.spec.mjs` checks every page in both themes with axe.

## Layout

- Container 70rem, fluid gutters. Reading columns (`.prose`, `.prose-wide`) align to the container's left edge so they line up with headings.
- Section rhythm uses a small set of vertical paddings; borders, not boxes, separate sections. Cards are never nested.
- Breakpoints (rem) sit around 34, 40, 46, 52 and 62 (two-column features and case-study layouts). Navigation collapses to a menu below 55.
- Header is sticky at 4rem with a skip link before it.

## Components

- **Buttons:** `btn-primary` (one per region), `btn-outline`, `btn-ghost`. Interactive controls are at least 40px tall (primary buttons 44px).
- **Metrics:** large numeral, label, one line of context, and a self-reported marker. Numbers never animate.
- **Rows:** title, one-line meta in monospace, summary, tags. Used for projects, articles and ledgers.
- **Case studies:** sticky table of contents on wide screens, sectioned prose, labelled diagrams.
- **Diagrams:** HTML/CSS (lane and flow diagrams) with a text alternative, labelled illustrative or synthetic where they abstract real systems.
- **Topology (lab):** buttons for nodes, links and planes with an inspector panel and a full text version in a `<details>`. Fully keyboard-operable; Escape clears the selection.
- **Command palette:** Ctrl+K / Cmd+K, `dialog` with combobox and listbox semantics, Escape to close, focus returns to the trigger.
- **Gallery and lightbox:** real links to the images (work without JS), arrow keys and Escape in the lightbox.

## Motion

Only short colour and opacity transitions (150ms). No scroll hijacking. Smooth scrolling applies only when the user has not requested reduced motion.

## Images

Self-made WebP screenshots of the public Porchlight demo (synthetic data), explicit width and height, `loading="lazy"` except the first visible image. A 1200×630 social image is generated by `scripts/og.mjs`.

## Do

- Add facts in `content/`, not in templates.
- Keep one `h1` per page and do not skip heading levels.
- Give every new interactive pattern a no-JavaScript fallback and a keyboard path.
- Run `npm test` before committing.

## Don't

- Add external fonts, scripts, images or analytics.
- Use inline styles or event-handler attributes (the CSP blocks them).
- Show proficiency percentages, star or fork counts as achievements, or unverifiable metrics.

---
name: Graphite Engineering Portfolio & Web Resume
description: Dark-first Graphite engineering design system with Crisp Light mode and ATS-clean print output
colors:
  accent-cyan: "#38bdf8"
  accent-cyan-ink: "#7dd3fc"
  accent-light: "#0369a1"
  emerald-verified: "#34d399"
  emerald-light: "#047857"
  amber-status: "#fbbf24"
  amber-light: "#b45309"
  purple-merged: "#c084fc"
  purple-light: "#6d28d9"
  graphite-canvas: "#090a0d"
  graphite-elevated: "#101217"
  graphite-card: "#12151c"
  graphite-inset: "#0c0e13"
  graphite-hover: "#181c26"
  graphite-ink: "#f4f6fb"
  graphite-ink-secondary: "#b6bfcf"
  graphite-ink-muted: "#98a2b5"
  light-canvas: "#f8fafc"
  light-elevated: "#ffffff"
  light-inset: "#f1f5f9"
  light-ink: "#0f172a"
  light-ink-secondary: "#334155"
  light-ink-muted: "#475569"
typography:
  display:
    fontFamily: "Inter, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    fontSize: "2.95rem"
    fontWeight: 800
    lineHeight: 1.09
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Inter, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    fontSize: "2.05rem"
    fontWeight: 750
    lineHeight: 1.15
    letterSpacing: "-0.03em"
  title:
    fontFamily: "Inter, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    fontSize: "1.2rem"
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Inter, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.62
    letterSpacing: "0em"
  label:
    fontFamily: "JetBrains Mono, ui-monospace, SFMono-Regular, Menlo, monospace"
    fontSize: "0.75rem"
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: "0.06em"
rounded:
  sm: "8px"
  md: "12px"
  lg: "14px"
  xl: "18px"
  pill: "999px"
spacing:
  xs: "6px"
  sm: "12px"
  md: "18px"
  lg: "26px"
  xl: "68px"
components:
  button-primary:
    backgroundColor: "{colors.graphite-ink}"
    textColor: "{colors.graphite-canvas}"
    rounded: "{rounded.md}"
    padding: "0 16px"
    height: "41px"
  button-secondary:
    backgroundColor: "{colors.graphite-card}"
    textColor: "{colors.graphite-ink}"
    rounded: "{rounded.md}"
    padding: "0 16px"
    height: "41px"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.graphite-ink-secondary}"
    rounded: "{rounded.md}"
    padding: "0 16px"
    height: "41px"
  chip-default:
    backgroundColor: "{colors.graphite-inset}"
    textColor: "{colors.graphite-ink-secondary}"
    rounded: "{rounded.sm}"
    padding: "4px 9px"
  nav-link:
    backgroundColor: "transparent"
    textColor: "{colors.graphite-ink-secondary}"
    rounded: "{rounded.sm}"
    padding: "6px 10px"
  card-surface:
    backgroundColor: "{colors.graphite-card}"
    textColor: "{colors.graphite-ink}"
    rounded: "{rounded.lg}"
    padding: "22px"
---

# Design System: Graphite Engineering Portfolio & Web Resume

## Overview

**Creative North Star: "The Verifiable Engineering Ledger"**

This system combines Graphite Dark surfaces with a Crisp Light counterpart and an ATS-clean printable white-paper Web Resume mode. Every design choice prioritizes recruiter and hiring-manager scan speed (Experience, measurable throughput, and credentials immediately below the hero) while keeping architectural case studies, live screenshots, and interactive topology one interaction away.

**Key Characteristics:**
- Dark-first Graphite surface hierarchy (`#090a0d` canvas stepping to `#101217`, `#12151c`, and `#181c26`) paired with a high-contrast Crisp Light palette (`#f8fafc` canvas, `#ffffff` cards).
- Strictly solid accent typography and structural hairline borders instead of decorative blurred glows, tiled grids, or gradient text.
- Self-hosted variable `Inter` and `JetBrains Mono` fonts (`assets/fonts/`) with tabular numerals (`tabular-nums`) for all metrics, counts, and periods.

## Colors

Semantic tokens preserve WCAG 2.1 AA (>= 4.5:1) contrast across both Graphite Dark and Crisp Light modes, including over soft tinted surfaces.

### Primary
- **Signal Cyan** (`#38bdf8` dark / `#0369a1` light; ink `#7dd3fc` dark): Used for key hero emphasis, active navigation/filter indicators, interactive links, and Web Resume CTA accents.

### Secondary
- **Verified Emerald** (`#34d399` dark / `#047857` light): Reserved for live status dots, active employment indicators (`Jul 2022 — Present`), and Masked Privacy Mode indicators.

### Tertiary
- **Package Amber** (`#fbbf24` dark / `#b45309` light): Used for published registry badges and GitHub star counts.
- **Merged Purple** (`#c084fc` dark / `#6d28d9` light): Used strictly for merged upstream pull-request status badges.

### Neutral
- **Graphite Canvas & Surfaces** (`#090a0d` canvas, `#101217` elevated, `#12151c` card, `#0c0e13` inset, `#181c26` hover): Tonal step hierarchy separating reading bands from recessed code/metric insets.
- **Graphite Text** (`#f4f6fb` primary, `#b6bfcf` secondary, `#98a2b5` muted): Tuned so even muted metadata exceeds 5.5:1 against dark card and soft-accent grounds.
- **Crisp Light Surfaces & Ink** (`#f8fafc` canvas, `#ffffff` elevated/card, `#f1f5f9` inset, `#0f172a` primary, `#334155` secondary, `#475569` muted): High-legibility daylight palette.

### Named Rules
**The Solid Emphasis Rule.** Headings and metrics use solid high-contrast ink or solid accent colors (`#38bdf8` / `#0369a1`) — never `background-clip: text` gradients or blurred colored halos.

## Typography

**Display & Body Font:** `Inter` (`assets/fonts/inter-latin.woff2` variable 400–800, system sans fallback)
**Technical & Tabular Font:** `JetBrains Mono` (`assets/fonts/jetbrains-mono-latin.woff2` variable 400–600, monospace fallback)

**Character:** Clean neo-grotesque hierarchy built for dense technical prose alongside tabular monospace metrics, CLI commands, dates, and route labels.

### Hierarchy
- **Display** (`800`, `clamp(2rem, 3.6vw, 2.95rem)`, `1.09` line-height, `-0.035em` tracking): Hero statement (`max-width: 19ch`, balanced wrap).
- **Headline** (`750`, `clamp(1.55rem, 2.5vw, 2.05rem)`, `1.15` line-height, `-0.03em` tracking): Section titles standing directly without eyebrow kickers above them.
- **Title** (`700`, `1.15rem–1.2rem`, `-0.02em` tracking): Card titles, timeline roles, and modal titles.
- **Body** (`400`, `15px` / `14.5px` card prose, `1.62` line-height): Max `68ch` measure on timeline bullets and section descriptions.
- **Label** (`500–600`, minimum `12px` / `0.75rem`, `tabular-nums`): Badges, stack chips, dates, and console/CLI labels.

### Named Rules
**The Minimum Twelve Rule.** No UI label, chip, badge, or caption renders below `12px` (`0.75rem`).

## Layout

Centered container (`max-width: 1180px`, `24px` desktop/tablet padding, `16px` below `480px`) with `68px` vertical section spacing on desktop and `50px` on mobile. Hero pairs a balanced headline/CTA split (`1.05fr / 0.95fr`) with a unified 4-cell hairline-divided Impact Metrics Rail directly beneath. Experience & Credentials follows immediately at `1.38fr / 0.62fr` with a connected left timeline rail and sticky right Credentials Ledger (`top: 88px`). Breakpoints adapt cleanly at `1020px`, `700px`, and `480px`, plus a dedicated `@media print` sheet formatting `#resume-modal` on white paper.

## Elevation & Depth

Depth relies primarily on tonal background stepping (`#090a0d` → `#101217` → `#12151c`) and crisp `1px` structural borders (`rgba(255,255,255,0.095)` and `0.17` strong). Neutral elevation shadows (`0 4px 16px rgba(0,0,0,0.28)` and `0 22px 54px rgba(0,0,0,0.56)`) appear only on primary elevated containers (header mark, profile console, spotlight workspace, active preview tab, and floating modals/toast).

### Named Rules
**The Hairline Hierarchy Rule.** Related blocks group inside shared bordered containers (Impact Metrics Rail, Credentials Ledger, 2×2 Stack Matrix) divided by internal `1px` rules instead of repeating isolated floating cards everywhere.

## Shapes

Controlled, sharp-modern engineering geometry: `8px` (`sm`) on buttons/chips/inputs, `12px` (`md`) on inner inset panels and social cards, `14px` (`lg`) on major workspace cards and modals, `18px` (`xl`) on flagship spotlight/modal shells, and `999px` (`pill`) strictly on compact status badges and category filter pills.

## Components

### Buttons
- **Shape:** `10px` radius on standard buttons (`height: 41px`, `0 16px`), `8px` on `.btn-sm` (`height: 35px`), `8px` on header utility triggers (`height: 34px`).
- **Primary:** High-contrast inverted ink (`--text-primary` background with `--bg` text).
- **Secondary / Ghost:** Elevated card surface with `--border-strong` (secondary) or transparent with `--border` (ghost).
- **Hover / Active / Focus:** Subtle `--bg-hover` / `--border-accent` lift, `transform: scale(0.97)` on `:active` (`140ms cubic-bezier(0.23, 1, 0.32, 1)`), and `2px solid var(--accent)` `:focus-visible` ring.

### Chips & Badges
- **Default Chips:** `12px` monospace on `--bg-inset` with `--border`; interactive stack chips (`.chip-interactive`) shift to `--accent-soft` and `--accent-ink` on hover and open `⌘K` pre-filtered.
- **Status Badges:** Semantic pill variants (`cyan`, `emerald`, `amber`, `purple`, `neutral`) maintaining `>= 4.5:1` contrast.

### Navigation & Overlays
- **Sticky Header:** Translucent backdrop-blurred top bar (`66px`) with bottom `2px` scroll-progress bar, `Web Resume` button, `⌘K Quick Jump`, and theme switcher; collapses into mobile drawer under `1020px`.
- **Command Palette (`⌘K`):** Opens instantaneously with zero entrance animation (`emil-design-eng` keyboard responsiveness), supports skill/role keyword search, arrow-key selection, and focus trapping.
- **Modals, Lightbox & Web Resume Sheet:** Centered dialogs entering via `@starting-style` (`opacity: 0; scale(0.97)` -> `1`) with `Tab` focus trapping, `Escape` dismissal, and light-paper resume presentation inside `#resume-modal`.

## Do's and Don'ts

### Do:
- **Do** keep all text tokens (`--text-muted`, `--accent-ink`, `--emerald`) at `>= 4.5:1` contrast against their actual composited card and tinted backgrounds.
- **Do** serve `Inter` and `JetBrains Mono` strictly from local `assets/fonts/` with zero external stylesheet tracking.
- **Do** ensure `⌘K` Command Palette toggles instantaneously with zero transition delay.
- **Do** preserve strict zero-PII content in both the web DOM and `@media print` resume sheet.

### Don't:
- **Don't** add eyebrow kickers above section `h2` headings, numbered `01–04` scaffolding labels, blurred neon box-shadows, or gradient-clipped display text.
- **Don't** override HTML `[hidden]` attributes with unguarded CSS `display: flex` or `display: grid` rules without matching `[hidden] { display: none; }` selectors.
- **Don't** reintroduce third-party trackers, external font requests, or hosted `.pdf` files.

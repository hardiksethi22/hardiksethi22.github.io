# Design system

Source of truth: `assets/css/site.css` (**Hardware Datasheet** — hairline rules, stepped tables, `0–2px` corners, tonal bands, carbon contact/footer close). No glass, glow, card grids, or emoji.

## Typography

- **Archivo** (400–800, self-hosted): display, headings, buttons, `tabular-nums` telemetry.
- **Inter** (400–800, self-hosted): body prose.
- **JetBrains Mono** (400–600, self-hosted): metadata, PR IDs, commands, dates, code.
- Functional UI labels `>= 0.70rem`.

## Colors

Light default (`#f4f4f0`) and dark mode (`#111315`), OS preference + `localStorage` toggle. Burnt copper accent; statuses pair text + color.

| Token | Light | Dark |
| --- | --- | --- |
| `--bg` / `--surface` / `--surface-2` | `#f4f4f0` / `#ffffff` / `#eaeae4` | `#111315` / `#171a1e` / `#0c0e10` |
| `--border` / `--border-strong` | `#c5c7be` / `#171a1f` | `#2f343c` / `#cfd3da` |
| `--text` / `--text-2` / `--text-3` | `#111316` / `#2d3138` / `#4d535e` | `#f2f3ee` / `#c9ced6` / `#9aa2ae` |
| `--accent` / `--accent-strong` | `#9c3d0a` / `#7a2d05` | `#e58a3e` / `#f2a766` |
| `--inv-bg` / `--inv-accent` | `#111316` / `#e58a3e` | `#08090b` / `#e58a3e` |

## Components

- **Masthead & rails:** `.masthead-bar`, `.section-rail`, `12×12` SVG `.spec-mark` (no stacked kickers).
- **Telemetry strip:** 6-cell `.telemetry` (`gap: 1px` on `--border-strong`).
- **Buttons:** `.btn-primary`, `.btn-outline`, `.btn-ghost`, inverse footer buttons; header `.icon-btn` `>= 40px`.
- **Data tables:** `.data-table` inside `.table-wrap` for the MCP Label example-report table. The home page lists merged open-source contributions as a plain `.rows-compact` list.
- **Case studies & résumé:** Porchlight full-width plate, MCP Label terminal readout, keyboard/no-JS palette, lightbox, and topology. Exact **1-page US Letter** PDF (`@page { size: letter; margin: 0.36in 0.46in }`).

## Images

- `assets/img/porchlight/*.webp`: seven `1440×900` synthetic demo screenshots.
- `assets/img/tailmesh/graph.webp`, `assets/img/tslinks/links.webp`, `assets/img/tagtrail/preview.webp`: synthetic demo previews (`1440×900` and `1072×467`).
- `assets/og/default.png`: `1200×630` card via `scripts/og.mjs`.

## Guardrails

Edit facts in `content/`; one `h1`/page; zero inline styles/handlers, external assets, or trackers; pass `check:build`, unit, privacy, link, HTML lint, and Playwright before push.

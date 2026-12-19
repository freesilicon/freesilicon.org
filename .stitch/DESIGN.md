# FreeSilicon Design System — Refined S4 (`M1 + C1`)

- **Atmosphere:** Density 6/10 (structured engineering portal) · Variance 2/10 (disciplined Swiss left-rail + flat hairline sheets).
- **Accent Policy:** Single primary cobalt accent (`#0F62FE` light / `#69A7FF` dark), zero neon gradients, zero drop-shadow card clutter, zero pure `#000000`.
- **Owner Brand Mark (`L3B-Gold`):** Read-only PNG masters registered in `.stitch/assets.json` (`public/brand/freesilicon-mark*.png`). Never redraw or substitute.

## Semantic Tokens (`light-dark()`)

| Token | Light | Dark | Role |
| --- | --- | --- | --- |
| `--bg` | `#F4F5F7` | `#0D1117` | Page canvas |
| `--sheet` | `#FFFFFF` | `#151B23` | Content sheets, top bar, left rail, footer |
| `--tonal` | `#F4F6F9` | `#1C232E` | Stack layers, tonal code strip, secondary buttons |
| `--rule` | `#DFE3EA` | `#2A3340` | `1px` structural hairlines |
| `--ink` | `#16181D` | `#E6EDF3` | Primary copy & headings |
| `--muted` | `#4E5563` | `#9AA4B2` | Secondary prose, labels, table headers |
| `--accent` | `#0F62FE` | `#69A7FF` | Active rail indicator, links, primary actions, section indices |
| `--accent-bg` | `#EDF5FF` | `#16263D` | Active TOC row tint |
| `--on-accent` | `#FFFFFF` | `#0D1117` | Text on primary accent button |

## Typography

- **UI / Prose:** `"IBM Plex Sans", -apple-system, BlinkMacSystemFont, "Helvetica Neue", Arial, sans-serif`
- **Code / Metrics:** `"IBM Plex Mono", ui-monospace, SFMono-Regular, Menlo, monospace` (`font-variant-numeric: tabular-nums`)
- **Scale:** `h1` `clamp(28px, 3.6vw, 38px)`, body `14.5px`, lead `15.5px` (`max-width: 66ch`).

## Navigation & Code Strip Locks

- **Desktop (`>= 1024px`):** Deduplicated top bar (site-level: `Overview`, `Pilots`, `GitHub`, theme toggle) + sticky `248px` left rail (`Contents` scroll-spy TOC + `Quick Links`).
- **Mobile (`<= 1023px`, `M1`):** Left rail hidden so Hero H1 lands first paint. Sticky `44px` `On this page: <active> ▾` bar expands a section jump drawer and auto-closes on tap.
- **Code Strip (`C1`):** Full-width tonal strip below clean-room pillars (`bash · offline host-mock verify` header + working `Copy` button). Zero horizontal page overflow (`scrollWidth <= 390`).

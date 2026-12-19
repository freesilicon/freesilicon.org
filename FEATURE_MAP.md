# Feature Map — `freesilicon.org`

## Routes

| Route | Source | Purpose |
| --- | --- | --- |
| `/` | `src/pages/index.astro` | Full-stack open silicon infrastructure overview (`00 · Thesis` – `05 · Pilots`) |
| `/pilots` | `src/pages/pilots.astro` | Fixed-scope diagnostics & 3-week pilots, acceptance gate, boundaries, IP/isolation, intake template |
| `/FreeSilicon_Pilot_OnePager.pdf` | `public/FreeSilicon_Pilot_OnePager.pdf` | S4-aligned 1-page US Letter commercial datasheet |
| `/404` | `src/pages/404.astro` | Styled 404 fallback linking back to `/` and `/pilots` |

## Interactive Controls

- **`#theme-toggle`:** Cycles `system` → `light` → `dark` → `system`, persisted in `localStorage("fs-theme")` and restored inline pre-paint to prevent flash.
- **`#mob-toc-toggle` / `#mob-toc-drawer` (`M1`):** Mobile-only (`<= 1023px`) sticky `On this page` dropdown that expands the section jump list and auto-closes on tap.
- **`IntersectionObserver` scroll-spy:** Highlights active section across desktop `.left-rail` and updates `#mob-toc-cur`.
- **`[data-copy-target]` (`C1`):** Copies quickstart shell snippet (`/`) or 4-item email scope template (`/pilots`) to clipboard with temporary `"Copied"` confirmation.

## Security & Preview Headers (`src/worker.ts`)

- `X-FreeSilicon-Rev`: Build commit SHA from `BUILD_COMMIT` Worker var.
- `X-Content-Type-Options: nosniff`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `X-Robots-Tag: noindex, nofollow` (applied automatically on `*.workers.dev` preview hosts).

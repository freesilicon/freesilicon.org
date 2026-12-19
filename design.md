# Design Contract — `freesilicon.org`

Canonical visual decision record for `freesilicon/freesilicon.org` (shared with `FreeSilicon_Pilot_OnePager.pdf`).

## Locked Surfaces

| Surface | Status | Implemented In |
| --- | --- | --- |
| `/` (Public Open Silicon Infrastructure) | `selected, implemented` | `src/pages/index.astro`, `src/layouts/PortalLayout.astro`, `src/styles/tokens.css`, `src/styles/site.css` |
| `/pilots` (Fixed-Scope Diagnostics & Pilots) | `selected, implemented` | `src/pages/pilots.astro`, `src/layouts/PortalLayout.astro` |
| `/FreeSilicon_Pilot_OnePager.pdf` (1/1 US Letter) | `selected, implemented` | `public/FreeSilicon_Pilot_OnePager.pdf` |
| `/404` | `no round judged; styled from foundations only` | `src/pages/404.astro` |

## GrillTrack Visual Ledger

| Round | Variable | Candidates (Full Stitch Screen IDs) | Selected ID | Why & Notes |
| --- | --- | --- | --- | --- |
| R1 (Project `7692177351765592343`) | Web 3-stat layout (`W1`–`W5`) | `node_13515597977470623125`, `node_3981490763982134844`, `node_13336037949560839788`, `node_6214001539010161534`, `node_12731368451507477240` | Superseded (2026-12-19) | Owner scoped out from 3-stat X promo layout to full 6-repo open-silicon org site. |
| R2 (Project `15055688862268421398`) | Full-stack org archetype (`S1`–`S5`) | `node_5825871548346174123`, `node_12943208996383551702`, `node_3488627915649290904`, `node_16365863985414784915`, `node_17998471529337284500` | `node_16365863985414784915` (`S4`) | Owner selected S4 silicon documentation portal & sticky left-rail navigation; stripped `docs.freesilicon.org` chip and replaced dark squeezed code block. |
| S4-Refinement (Project `15055688862268421398`) | Mobile Nav (`M1`–`M3`) & Code Strip (`C1`–`C3`) + Light/Dark | `node_2707428595589939170` (`M1+C1`), `node_5411870373653022728` (`M1+C2`), `node_8509488560475174048` (`M1+C3`) | `node_2707428595589939170` (`M1 + C1`) | Owner approved 4-frame Light/Dark Refined S4 (`M1` sticky mobile `On this page ▾` bar + `C1` full-width Carbon tonal code strip with Copy button). |

## Verified WCAG 2.x AA Contrast (`19/19 PASS`)

| Pair | Light | Dark |
| --- | --- | --- |
| Primary ink / sheet | `17.76:1` | `14.65:1` |
| Muted / sheet | `7.49:1` | `6.87:1` |
| Muted / tonal | `6.92:1` | `6.26:1` |
| Accent / sheet | `5.00:1` | `7.07:1` |
| Accent / active rail tint | `4.55:1` | `6.22:1` |
| On-accent / accent button | `5.00:1` | `7.72:1` |
| Code ink / C1 surface | `16.40:1` | `13.37:1` |
| Code comment / C1 surface | `6.42:1` | `6.26:1` |

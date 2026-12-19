# freesilicon.org

Public website for **FreeSilicon** — clean-room open silicon drivers, bare-metal TPU/NPU runtimes, zero-copy heterogeneous schedulers, and distro-agnostic mainline Linux enablement.

- `/` — Full-stack open silicon overview (`freesched`, `mesa`, `freepvr`, `freetpu`, `freetpu-cloud`, `linux`).
- `/pilots` — Fixed-scope edge-silicon diagnostics and 3-week pilots with countersigned hardware acceptance gates.
- `/FreeSilicon_Pilot_OnePager.pdf` — Aligned 1-page US Letter commercial datasheet.

## Local Development

```sh
pnpm install
pnpm dev
pnpm build
pnpm check:firewall
```

## License

Apache-2.0 — see [LICENSE](LICENSE).

# Deployment — `freesilicon.org` (Cloudflare Workers Static Assets)

## Targets

- **Preview (default):** `freesilicon-org-preview` (`workers_dev: true`, automatically adds `X-Robots-Tag: noindex, nofollow`).
- **Production (`env.production`):** `freesilicon-org` (`freesilicon.org` + `www.freesilicon.org`, `workers_dev: false`).

## Preview Deploy

```sh
pnpm build
pnpm check:firewall
SHA="$(git rev-parse HEAD)"
pnpm exec wrangler deploy --dry-run --var BUILD_COMMIT:"$SHA"
pnpm exec wrangler deploy --var BUILD_COMMIT:"$SHA"
```

## Production Cutover (Once `freesilicon.org` Is Registered in Cloudflare)

1. Register `freesilicon.org` and ensure the zone is active in the target Cloudflare account.
2. Deploy production:
   ```sh
   SHA="$(git rev-parse HEAD)"
   pnpm exec wrangler deploy --env production --var BUILD_COMMIT:"$SHA"
   ```
3. Verify HTTP `200`, `X-FreeSilicon-Rev: <SHA>`, absence of `X-Robots-Tag: noindex`, and `/FreeSilicon_Pilot_OnePager.pdf` (`application/pdf`).

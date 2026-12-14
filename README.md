# Openstead landing site

This standalone Render-ready marketing site is based on the open-source Supabase website codebase and adapted for Openstead Inc. The current homepage uses Openstead branding and links to the Openstead V3 dashboard.

## Run locally

```sh
corepack enable
corepack prepare pnpm@12.21.0 --activate
pnpm install --frozen-lockfile --filter www...
pnpm --filter www dev
```

## Build and run

```sh
pnpm --filter www build
pnpm --filter www start
```

The Next.js app is in `apps/www`. Keep secrets out of `.env` files in this repository. Open Graph and canonical metadata use `https://openstead.tech`; set `NEXT_PUBLIC_SITE_URL` when building a preview on another host.

## Upstream license

The source code was adapted from [supabase/supabase](https://github.com/supabase/supabase), licensed under Apache-2.0. See `LICENSE`. Openstead branding and modifications are maintained in this repository.

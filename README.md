# pietrobondioli.com.br (v2)

Personal website, engineering timeline, project showcase, and trilingual technical archive built with **Astro 5**, **Tailwind CSS v4**, **React 19 + Motion**, and **Cloudflare Pages Functions**.

## Stack

- **Framework:** Astro 5 (static output) + View Transitions (`ClientRouter`)
- **UI & Motion:** React 19 islands + `motion/react` + Tailwind CSS v4
- **Typography:** Self-hosted Syne, Archivo, Inter, and IBM Plex Mono (`@fontsource/*`)
- **Content:** 56 published articles (`en`: 19, `pt`: 19, `es`: 18) in `src/content/articles/{en,pt,es}/*.md` linked by `translationKey`
- **Comments:** Giscus (GitHub Discussions) wired to `pietrobondioli/pietrobondioli.com.br`
- **Claps API:** Cloudflare Pages Function (`functions/api/claps/[[path]].ts`) backed by `CLAPS_KV` with SHA-256 salted IP hashing and a 50-clap cap per user per article (30-day KV TTL)
- **Tests & CI:** Vitest unit tests + GitHub Actions (`.github/workflows/ci.yml`)

## Local development

```bash
npm install
npm run dev
```

## Checks & build

```bash
npm run check   # astro check
npm test      # vitest run
npm run build   # production build -> dist/
```

## Cloudflare Pages setup

1. **Claps KV namespace**
   Create the namespace and replace the placeholder `id` in `wrangler.toml`:
   ```bash
   npx wrangler kv namespace create CLAPS_KV
   ```
   Seed the 12 legacy claps from `data/claps-seed.json`:
   ```bash
   npm run seed:claps -- --dry-run
   npm run seed:claps -- --namespace-id <KV_NAMESPACE_ID> --remote
   ```
   Optional: set `CLAPS_SALT` as a Cloudflare Pages secret for custom IP-hash salting.

2. **Giscus comments**
   Configure the following environment variables in Cloudflare Pages (see `.env.example`):
   - `PUBLIC_GISCUS_REPO_ID`
   - `PUBLIC_GISCUS_CATEGORY` (default: `Announcements`)
   - `PUBLIC_GISCUS_CATEGORY_ID`
   Until both IDs are set, article pages show a clean placeholder state.

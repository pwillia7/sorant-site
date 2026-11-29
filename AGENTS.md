<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# sorant.dev

The marketing site for [Soran’t](https://github.com/pwillia7/sorant). One page,
plus its Markdown twin for agents.

- **Every fact lives in `src/content/site.ts`.** The page (`src/app/page.tsx`),
  `/index.md`, `/llms.txt`, the JSON-LD and the video sitemap are all built from
  it. Change a figure there, never in a component. The source of truth for each
  figure is the Soran’t README and `docs/setup.md`.
- **No em dashes in public copy.** Concrete facts over adjectives.
- **Media** lives in `public/media` with a version in the name (`-v1`) and is
  cached for a year as immutable. A changed clip gets a new name.
- **Caching** is explained in `docs/caching-strategy.md`. Read it before adding
  anything that runs per request: the page has no request-time work and should
  keep it that way.
- `pnpm typecheck`, `pnpm lint`, `pnpm test` and `pnpm build` before pushing.
  `main` deploys to production at sorant.dev.

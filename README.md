# sorant.dev

The website for [Soran’t](https://github.com/pwillia7/sorant), a free,
open-source front end for making AI video and music on your own ComfyUI.

Live at **https://sorant.dev**. The same page as Markdown:
`curl -H "Accept: text/markdown" https://sorant.dev/` or
https://sorant.dev/index.md.

## Develop

```bash
pnpm install
pnpm dev          # http://localhost:3000
pnpm test         # UI SDK agent tests (vitest + jsdom)
pnpm lint
pnpm typecheck
pnpm build
```

Copy `.env.example` to `.env.local` to try analytics locally; everything is
optional.

## How it is put together

- Next.js 16 App Router with Cache Components. The page is prerendered; the
  only data it fetches (GitHub stars and the latest release) is cached with
  `"use cache"` and refreshed in the background hourly. See
  [docs/caching-strategy.md](docs/caching-strategy.md).
- All copy and figures: `src/content/site.ts`. The HTML page, `/index.md`,
  `/llms.txt`, the JSON-LD and the video sitemap are derived from it.
- Interactive parts use [ui-sdk](https://ui-sdk.dev) behaviours (Toggle, Tabs,
  Accordion, Button), styled with the Soran’t app's own tokens.
- Analytics: GoatCounter, off unless `NEXT_PUBLIC_GOATCOUNTER_CODE` is set. Events
  are listed in [docs/analytics.md](docs/analytics.md).
- Social image: `src/app/opengraph-image.png`, rendered from
  `scripts/og/og.html` in a browser at 1200×630.

## License

MIT. The demo clips are output from Soran’t and are here to show what it does.

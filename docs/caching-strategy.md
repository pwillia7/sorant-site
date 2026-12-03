# Caching and rendering

sorant.dev is one page, plus a tutorials page and one page per tutorial, whose content changes when someone edits
`src/content/site.ts` and deploys. Two facts on it come from elsewhere: the
GitHub star count and the latest release.

**The aim:** a visit is answered from Vercel's CDN without running app code.
Code runs when the CDN has no copy yet (the first request after a deploy, per
region) and in the background when the hourly GitHub data goes stale.

## What is cached

| Resource | Built | CDN | Browser | Refreshed by |
| --- | --- | --- | --- | --- |
| `/` (HTML) | Prerendered (Cache Components); stars and release come from two `"use cache"` functions folded into the static output | Cached; revalidates after 1 h, serves the stale copy for up to 30 days while it does | `max-age=0, must-revalidate` (Vercel's default for HTML) | Background regeneration on a request after 1 h; every deploy |
| `/tutorials`, `/tutorials/<slug>` | Prerendered (all 13 slugs from `generateStaticParams`); the star count in the header is the same cached GitHub call. An unknown slug is a 404 | Same as `/` | Same | Same |
| `/index.md` | Prerendered Route Handler, same content and same cached GitHub calls | Same as `/` | Same | Same |
| `/` with a Markdown `Accept` | Rewritten to `/index.md` by the routing layer | Shares `/index.md`'s entry | Same | Same |
| `/llms.txt`, `/robots.txt`, `/sitemap.xml`, icons, OG images | Static | Until the next deploy | `max-age=0, must-revalidate` | Deploy |
| `/media/*` (MP4, WebP, JPG, VTT, tutorial posters) | Files with a version in the name (`-v1`) | Cached | `max-age=31536000, immutable` | A new file name |
| `/_next/image` (app screenshot, before/after stills) | Optimised on first request per size and format | Cached | Long-lived | Source file change |
| `/_next/static/immutable/*` | Content-hashed | Cached | `max-age=31536000, immutable` | New hash |

The build prints every route as `○ (Static)`, with `/` and `/index.md` at
`Revalidate 1h, Expire 30d`.

## GitHub data

`src/lib/github.ts` has two cached functions, `getStars()` and
`getLatestRelease()`, over plain fetchers in `src/lib/github-api.ts`.

- **Independent.** Each fetch has a 4-second timeout and returns `null` on any
  failure, so a failing releases call hides only the release line and the
  star count still shows, and the other way round
  (`src/test/github.test.ts`).
- **Lifetimes.** A success is cached under the `github` profile (stale 5 min,
  revalidate 1 h, expire 30 days). A failure is cached under
  `github-fallback` (revalidate 5 min), so recovery is quick. The long expire
  means a visitor after a quiet week still gets the stale page immediately
  while it refreshes.
- **Builds never depend on GitHub.** `GITHUB_API_URL=http://127.0.0.1:9 pnpm build`
  succeeds and renders the page without the count or release line (checked
  2026-11-29).
- **Why Cache Components.** These are the only values not known at build time,
  and they don't need to be fresher than an hour. `"use cache"` keeps them in
  the static page: no client fetch, no layout shift, no request-time render.
  The alternatives were a value frozen at build (stale between deploys while
  releases ship several times a week) or a client fetch per visitor.
- **No on-demand invalidation.** The functions are tagged `github`, so a
  release webhook could call `revalidateTag("github", "max")`, but that needs
  a public endpoint and a secret to save at most an hour. Content changes are
  deploys.
- **Rate limits.** At most a few calls an hour per region. `GITHUB_TOKEN`
  (read-only, set in production) lifts the limit, since Vercel's egress IPs
  are shared.

`partialPrefetching: true` stays. It does nothing for a page with no
client-side navigation, but Next 16 warns unless it is set explicitly, and
`true` is the recommended value and the future default; `false` exists only
for migrating older Cache Components apps.

## Markdown content negotiation

- `next.config.ts` rewrites `/` to `/index.md` using the conditions in
  `src/lib/negotiation.ts`, in `beforeFiles`, evaluated by Vercel's routing
  layer with no function invocation.
- **Rule.** Markdown when `Accept` names `text/markdown`, unless it rejects it
  (`text/markdown;q=0`) or lists `text/html` without a q-value while Markdown
  has a fractional one (`text/html, text/markdown;q=0.5`). Fifteen cases are
  in `src/test/negotiation.test.ts`, and the same table was run against
  production.
- **Not covered, deliberately.** Comparing two fractional q-values
  (`text/html;q=0.9, text/markdown;q=0.5` gets Markdown). That needs real
  parsing per request (a proxy function on every visit), which costs more than
  the case is worth: browsers never send `text/markdown`, and an agent that
  mentions it almost always wants it.
- **Cache isolation.** Vercel caches a rewrite by its destination, so Markdown
  lives under `/index.md` and HTML under `/`. Interleaved requests in
  production never returned the wrong one.
- **Headers.** Markdown responses: `Content-Type: text/markdown;
  charset=utf-8`, `Vary: Accept`, `Link: <https://sorant.dev/>;
  rel="canonical"`. HTML responses: `Link: </index.md>; rel="alternate";
  type="text/markdown"`, plus the same alternate in `<head>`. The Link header
  comes from three mutually exclusive header rules (`htmlConditions` in
  `src/lib/negotiation.ts`) that mirror the rewrite, so it is on exactly the
  responses that serve HTML, including `text/markdown;q=0`; a test checks it
  against the same table.
- **Known gap: no `Vary: Accept` on the HTML.** Next writes its own `Vary`
  (`rsc, next-router-state-tree, …`) into the prerendered entry, and it
  overrides the header from both `next.config.ts` and `vercel.json` (both
  tried in production). A third-party shared cache could, in principle, store
  the HTML and replay it to a Markdown request. The exposure is small: HTML is
  sent `max-age=0, must-revalidate`, so a compliant cache revalidates every
  time, and the two representations have different ETags, so a conditional
  request for one never gets a `304` meant for the other (verified below).
  Closing it fully needs request-time code on every visit.

## Media

Each video is two MP4 files (`faststart`, AAC sound): an AV1 encode listed
first, 42–56% smaller, and the H.264 file browsers without AV1 fall back to.
They are served from the CDN with byte ranges and a one-year immutable cache.

| Clip | AV1 | H.264 |
| --- | --- | --- |
| Paddington (hero, 15 s, 1280×700) | 1.5 MB | 2.6 MB |
| Les Grossman (25 s, 1280×534) | 1.9 MB | 3.4 MB |
| House Divided (46 s, 1184×672) | 5.4 MB | 9.9 MB |
| Lanterns (6.6 s, 1184×672) | 0.4 MB | 0.9 MB |

- The hero's 24 KB WebP poster (1024 px, enough for a phone at 2×) is preloaded with high priority (an HTTP
  `Link: rel=preload` header), since it is the largest element on a phone's
  first screen. The video itself is `preload="none"`: muted autoplay starts
  only after the page has loaded and gone idle, only while the video is on
  screen, and never under `prefers-reduced-motion` or Save-Data, so those
  visitors download no video until they press play.
- The gallery uses `preload="none"`: only posters load until someone presses
  play.
- `next/image` does not handle video. It is used for the app screenshot and
  the before/after stills, which it serves as AVIF or WebP per device width.
  Video posters stay plain WebP because `<video poster>` takes one URL.
- Vercel Blob, which the Next.js video guide suggests, would add a second
  origin for about 20 MB the deployment's CDN already serves. It becomes worth
  it if the clips grow large or numerous enough to bloat the repository.

## Core Web Vitals

- **CSS is inlined** (`experimental.inlineCss`). About 7 KB of Tailwind for one
  page, mostly first-time visitors: removing the render-blocking stylesheet
  request took lab FCP on simulated mobile from 1.1 s to 0.8 s. The cost is
  about 10 KB more HTML per visit (Next also repeats the CSS in the RSC
  payload) and no separately cached stylesheet, which matters little on a
  one-page site.
- **Only Archivo is preloaded.** JetBrains Mono sets small labels and loads
  with `display: swap` without a preload, so it doesn't compete with the
  poster.
- **The FAQ is native `<details>`**, with no JavaScript to hydrate.
- **Field data** goes to GoatCounter as rated `cwv-*` events
  (`docs/analytics.md`), since CrUX needs 28 days and enough traffic.
- **Tried and not kept:** replacing the UI SDK install tabs with a no-JS
  layout saves 13 KB of gzipped JavaScript but made no measurable difference
  to lab TBT or LCP, so the tabs stay.
- **Lab floor.** Lighthouse's simulated mobile LCP stays around 3.2–3.4 s
  while its observed LCP is about 0.3 s: the simulation charges the
  throttled CPU for parsing and hydrating React, the Next router and UI SDK
  (about 150 KB gzipped) before the poster paints. Below that means dropping
  the App Router.

## Compute and cost

- A cached visit runs no app code, including Markdown via the rewrite.
- Background: regeneration of `/` and `/index.md` roughly hourly per region
  while the page is visited, each one render plus GitHub calls. Image
  optimisation runs once per size and format.
- Bandwidth is the main cost, mostly the hero clip (1.9 MB as AV1) for visitors whose browsers autoplay it.
- No request depends on a third party. GitHub is reached only in the
  background, and GoatCounter loads after the page is interactive.

## Verified in production

See the dated results at the end of this file.

### Results, 2026-11-29

**Negotiation.** The 15-case table from `src/test/negotiation.test.ts`, run twice,
interleaved, against `https://sorant.dev/`: 30 of 30 returned the expected
representation, checked by `Content-Type` and by the body's first byte (`<` or
`#`). Every response was `x-vercel-cache: HIT` except the first Markdown
request after the deploy (`PRERENDER`).

**Conditional requests.**

| `If-None-Match` | `Accept` | Result |
| --- | --- | --- |
| HTML ETag | browser | `304` |
| HTML ETag | `text/markdown` | `200 text/markdown` |
| Markdown ETag | `text/markdown` | `304` |
| Markdown ETag | browser | `200 text/html` |

The first Markdown response after a deploy (`PRERENDER`) had no ETag; warm
responses do.

**Revalidation.** The page a deploy left alone for over an hour:

```
16:30:36  /  STALE  age=3923
16:30:41  /  HIT    age=4
```

The stale copy was served at once and the next request got the regenerated
page.

**Media.** `/media/*.mp4` and `.av1.mp4`: `HIT`, `206` for range requests,
`Cache-Control: public, max-age=31536000, immutable`. Chromium plays the AV1
source; the gallery stays at `networkState` idle until played.

**GitHub failure.** A build with GitHub unreachable succeeds and omits the
count and release line; unit tests cover each call failing alone.

**Lighthouse (production, headless Chromium).** Desktop: 100 in every
category, LCP 0.7 s, TBT 0 ms, CLS 0.004. Mobile (simulated slow 4G, 4× CPU),
three runs: performance 86, 91, 87; accessibility, best practices, SEO and
agentic browsing 100; LCP 3.2–3.4 s, TBT 140–320 ms, CLS 0. The mobile LCP
element is the hero poster; the floor is the critical-path bytes on the
simulated link (about 128 KB of variable fonts plus the 42 KB poster). The
measured, unthrottled LCP breakdown was about 0.6 s.

## Tutorials

The videos are on YouTube. Each tutorial page shows a poster from `/media` and
loads the youtube-nocookie player only when it is pressed, so nothing is
requested from YouTube on page load (checked 2026-12-03: zero requests before
the click).

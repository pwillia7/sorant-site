# Caching and rendering strategy

sorant.dev is one page whose content changes when someone edits
`src/content/site.ts` and deploys. Two facts on it come from elsewhere: the
GitHub star count and the latest release. Everything below follows from that.

**The rule: no request ever runs code.** Every response is a file or a
prerendered entry on Vercel's CDN. The only server work is a background
refresh, at most once an hour, of the two GitHub facts.

## What is cached, where, and for how long

| Resource | How it is built | CDN | Browser | Refreshed by |
| --- | --- | --- | --- | --- |
| `/` (HTML) | Prerendered at build (Cache Components). The GitHub facts are a `"use cache"` function included in the static shell | Cached; revalidates after 1 hour, stale copy served for up to 30 days while it does | `max-age=0, must-revalidate` (Vercel's default for HTML) | Background regeneration after 1 h; every deploy |
| `/index.md` (Markdown) | Prerendered Route Handler built from the same content and the same cached GitHub call | Same as `/` | Same | Same |
| `/` with `Accept: text/markdown` | Rewritten to `/index.md` before the page is matched (`beforeFiles` in `next.config.ts`) | Shares `/index.md`'s entry | Same | Same |
| `/llms.txt`, `/robots.txt`, `/sitemap.xml`, icons, OG images | Static at build | Cached until the next deploy | `max-age=0, must-revalidate` | Deploy |
| `/media/*` (MP4, WebP, JPG, VTT) | Files in `public/media`, version in the name (`-v1`) | Cached | `max-age=31536000, immutable` | A new file name |
| `/_next/static/immutable/*` (JS, CSS, fonts) | Content-hashed by the build | Cached | `max-age=31536000, immutable` | New hash |

The build output confirms it: every route is `○ (Static)`, with `/` and
`/index.md` at `Revalidate 1h, Expire 30d`.

## The GitHub data

`src/lib/github.ts` fetches the star count and the latest release inside a
`"use cache"` function with a custom `cacheLife` profile, `github`:
`stale` 5 min, `revalidate` 1 h, `expire` 30 days.

- **Why Cache Components here.** It is the one piece of the page that is not
  known at build time but does not need to be fresh to the second. `"use cache"`
  folds it into the prerendered page and turns the page into a time-revalidated
  static entry, so there is no client-side fetch, no layout shift and no
  request-time render. Without it the choices were a build-time-only number
  that goes stale between deploys (releases ship several times a week) or a
  client fetch to GitHub from every visitor's browser (rate limits, layout
  shift, extra JavaScript).
- **Why one hour.** Stars and releases change a few times a week. An hour keeps
  the release line current on the day it ships and costs at most 24 background
  renders a day, each two GitHub API calls: well inside the unauthenticated
  limit of 60 an hour, though Vercel's shared egress IPs make an optional
  `GITHUB_TOKEN` worth setting.
- **Why a 30-day expire.** A long expire means a visitor is always served the
  stale page while it refreshes in the background, even after a quiet week. A
  short one (the built-in `hours` profile expires after a day) would make the
  first visitor after a quiet day wait on GitHub.
- **When GitHub fails.** The fetch has a 4-second timeout. On any error the
  function returns `null` under a shorter `github-fallback` profile (retry
  within 5 minutes), and the page renders without the count and release line.
  Nothing else on the page depends on GitHub, and a build succeeds with GitHub
  down.
- **Invalidation.** Time-based only. The function is tagged `github`, so an
  on-demand refresh could be added later (a GitHub release webhook calling
  `revalidateTag("github", "max")`), but it would mean a public endpoint and a
  shared secret to save at most an hour of staleness on a release line. Not
  worth it. Any content change is a deploy, which rebuilds everything.

## Markdown content negotiation

- `next.config.ts` rewrites `/` to `/index.md` when the `Accept` header contains
  `text/markdown`. The rewrite is in `beforeFiles` and is evaluated by Vercel's
  routing layer before the cache, so it costs no function invocation. This is
  the pattern Vercel documents for serving Markdown to agents.
- **Cache isolation.** The CDN caches the rewrite by its destination, so
  Markdown is stored under `/index.md` and HTML under `/`. The two can never be
  served for each other. Verified below.
- **Headers.** The Markdown response sends `Content-Type: text/markdown;
  charset=utf-8`, `Vary: Accept` and `Link: <https://sorant.dev/>;
  rel="canonical"`, so search engines index the HTML. The HTML response sends
  `Link: </index.md>; rel="alternate"; type="text/markdown"`, scoped with
  `missing` so it is not repeated on the Markdown response; the page also
  declares the alternate in `<head>`.
- **Known gap: the HTML response's `Vary` does not include `Accept`.** Next
  writes `Vary: rsc, next-router-state-tree, …` into the prerendered entry, and
  that stored value wins over both `next.config.ts` and `vercel.json` headers
  (both were tried in production). The risk is a third-party shared cache in
  front of a client storing the HTML and replaying it to a Markdown request.
  It is small: the HTML is sent `max-age=0, must-revalidate`, so a compliant
  cache must revalidate, and Vercel's own CDN keys the two separately. Closing
  it fully would need request-time code (proxy or a dynamic page) on every
  visit, which costs more than the risk.
- **Matching.** The rule matches any `Accept` that mentions `text/markdown`. It
  does not compare quality values, so `Accept: text/html, text/markdown;q=0.1`
  also gets Markdown. Browsers never send `text/markdown`, so HTML clients are
  unaffected; an agent that lists Markdown at all wants it.
- **Same content.** The page, `/index.md`, `/llms.txt`, the JSON-LD and the
  video sitemap are all built from `src/content/site.ts`, and both
  representations read the same cached GitHub result.

## Media

Each video is two MP4 files (`faststart`, AAC sound) in `public/media`: an AV1 encode listed first, 42–56% smaller, and the H.264 file that browsers without AV1 decoding fall back to. They are served from
Vercel's CDN with byte ranges (`Accept-Ranges: bytes`, verified) and a one-year
immutable cache. A changed clip gets a new name (`-v2`), so no purge is ever
needed. Loading is deliberate:

- The hero clip (2.0 MB as AV1, 3.4 MB as H.264) uses `preload="metadata"` and a 42 KB WebP poster. It
  autoplays muted only while on screen, and never under
  `prefers-reduced-motion` or Save-Data.
- The three gallery clips use `preload="none"`: nothing but the poster is
  fetched until someone presses play.

Next's image optimiser is not used: `next/image` does not handle video, and
the posters are already sized WebP (28–42 KB) used as `<video poster>`, which
takes one URL. Vercel Blob, which the Next.js video guide suggests for
hosting, would add a second origin for 18 MB of files the deployment's CDN
already serves with immutable caching; it becomes worth it if the clips grow
large or numerous enough to bloat the repository.

## Request-time compute and cost

- Visits: zero function invocations. Every response, including Markdown via
  the rewrite, is a CDN hit.
- Background: up to 24 regenerations a day of `/` and `/index.md`, each a
  sub-second render plus two GitHub calls. Only when the page is visited.
- Bandwidth is the real cost, mostly the hero clip. Keeping gallery clips at
  `preload="none"` and the hero at 3.4 MB keeps it bounded.
- External dependencies at request time: none. GitHub is only reached in the
  background and degrades to a page without the count. GoatCounter loads after the
  page is interactive and is a no-op if it fails.

## Verified in production (2026-11-29)

Repeated, interleaved requests to `https://sorant.dev/`:

| Request | Content-Type | `x-vercel-cache` (1st, 2nd, 3rd) |
| --- | --- | --- |
| Browser `Accept` (`text/html,…`) | `text/html` | HIT, HIT, HIT |
| `Accept: text/markdown` | `text/markdown` | PRERENDER, HIT, HIT |
| `Accept: text/markdown, text/html;q=0.9, */*;q=0.8` | `text/markdown` | HIT, HIT, HIT |
| No `Accept` | `text/html` | HIT, HIT, HIT |

Interleaving the four never returned the wrong representation. `/index.md` and
`/llms.txt` returned HITs; `/media/*.mp4` returned `HIT`,
`Cache-Control: public, max-age=31536000, immutable` and `206` range
responses.

To re-check:

```bash
for a in "text/html" "text/markdown"; do
  curl -s -o /dev/null -D - -H "Accept: $a" https://sorant.dev/ \
    | grep -iE "content-type|x-vercel-cache|vary"
done
```

Not yet observed: a background revalidation (`x-vercel-cache: STALE`, then a
fresh `HIT`), which needs the page to be over an hour old.

# Analytics

[GoatCounter](https://www.goatcounter.com): cookieless, free for reasonable
public use. The script loads after the page is interactive, only on production
deployments, and only when `NEXT_PUBLIC_GOATCOUNTER_CODE` is set (the site
code, `sorant` for `sorant.goatcounter.com`). If it fails to load, `track()` is
a no-op and the page is unaffected. Changing the code needs a redeploy: it is
read at build time.

**UTM attribution** needs no setup. GoatCounter reads `utm_campaign` (or
`campaign`) and `utm_source` (or `ref`, `src`, `source`) from the landing URL
and lists them in the Campaigns widget.

**Ad blockers.** The script comes from `gc.zgo.at`, which common block lists
include, so counts are a lower bound, more so for a technical audience.

## Events

GoatCounter events have a name and no properties, so the property goes in the
name: `github-click-hero` rather than `github-click` with `location=hero`. The
names are typed in `src/lib/track.ts` (`SiteEvent`); `eventPath()` builds them.
Clicks are bound by `data-goatcounter-click` attributes; the rest are sent by
`track()`.

Conversion, in priority order:

| Event | Fires when |
| --- | --- |
| `github-click-{header,hero,closing,footer}` | A link to the repository is clicked |
| `install-click-{hero,demos,requirements,install,closing,footer}` | An install link or button is clicked (the in-page section, the README quick start or the setup guide) |
| `install-copy-{clone,agent-prompt,local-commands}` | A copy button in Install copied successfully |
| `install-tab-{agent,hand}` | The install tab is switched |

Qualification:

| Event | Fires when |
| --- | --- |
| `requirements-view` | The requirements section reaches the middle of the screen, once per page view |
| `requirements-click-{hero,requirements}` | The hero's Requirements link or the VRAM guide is clicked |

Demos. Each fires at most once per video per page view, and only on what the
browser confirms, never on an attempt. The hero's muted autoplay, and its
resuming after a visitor scrolls back, are not counted.

| Event | Fires when |
| --- | --- |
| `demo-play-<video>` | A visitor starts a clip and it is actually playing, or unmutes a clip that is already playing (the hero's autoplay) |
| `demo-sound-<video>` | A muted clip is unmuted (only the hero starts muted) |
| `demo-complete-<video>` | 90% of the clip watched since the visitor started it, counted from ordinary forward playback, so seeking back or ahead, or the loop restarting, never completes it |
| `demo-fullscreen-<video>` | The clip actually entered fullscreen |
| `discord-click-{closing,footer}` | A Discord link is clicked |
| `trailer-click-demos`, `release-click-closing` | The trailer or the latest release is clicked |

Field performance:

| Event | Fires when |
| --- | --- |
| `cwv-{lcp,inp,cls}-{good,needs-improvement,poor}-{mobile,desktop}` | Once per metric per page view, rated with the thresholds CrUX uses (the `web-vitals` library, loaded after hydration) |

CrUX reports nothing until a page has 28 days of enough Chrome traffic; these
give the same good / needs improvement / poor split from day one. "Mobile"
is `navigator.userAgentData.mobile`, or a coarse pointer where that's
missing. INP and CLS are sent when the page is hidden, so some are lost on
abrupt exits; treat the counts as a sample.

`<video>` is `paddington-terminal`, `les-grossman-swap`, `music-video-lincoln`
or `text-to-video-lanterns`.

Verified in a browser with GoatCounter stubbed (2026-11-29): muted autoplay
sends nothing; Play with sound sends `demo-sound` then `demo-play`; scrolling
away and back pauses and resumes without a second `demo-play`; the loop
wrapping sends one `demo-complete`. In production the pageview and a
`demo-play` reached `soran-t.goatcounter.com` with HTTP 200.

## Reading the numbers

The dashboard is at `https://<code>.goatcounter.com`. For scripts, create an
API key under the username menu → API, then
`curl -H "Authorization: Bearer $KEY" https://<code>.goatcounter.com/api/v0/stats/hits`
(4 requests a second). Keep the key out of this repository.

## What these do not measure

A `github-click` is a click, not a star, and an `install-click` or
`install-copy` is interest, not an installation. Neither GitHub nor the app
reports back here. For outcomes, compare against:

- **Stars**: the stargazer count over time
  (`gh api repos/pwillia7/sorant --jq .stargazers_count`, or the stargazers
  list with timestamps).
- **Referrals**: the repository's Insights → Traffic → Referring sites, where
  sorant.dev appears as a referrer.
- **Clones**: the same Traffic page. Installs themselves are not visible.

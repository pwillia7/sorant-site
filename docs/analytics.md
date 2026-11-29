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
name: `github-click-hero` rather than `github-click` with `location=hero`.
Clicks are bound by `data-goatcounter-click` attributes; the rest are sent by
`track()` in `src/lib/track.ts`. Events appear in the dashboard's Pages list,
marked as events.

| Event names | Fires when |
| --- | --- |
| `github-click-header`, `-hero`, `-footer-cta`, `-footer` | A link to the repository is clicked |
| `install-click-hero`, `-install`, `-by-hand-1`…`-4`, `-footer` | A link to the README quick start or setup guide is clicked |
| `install-copy-clone`, `-agent-prompt`, `-local-commands` | A copy button in Install is pressed |
| `install-tab-agent`, `install-tab-hand` | The install tab is switched |
| `discord-click-footer-cta`, `-footer` | A Discord link is clicked |
| `requirements-click-hero`, `-vram-guide` | The requirements anchor or the VRAM guide is clicked |
| `demo-play-<video>`, `demo-play-paddington-terminal-on` / `-off` | A visitor starts a clip. The hero's muted autoplay is not counted; pressing Play or With sound is (`-on` is with sound) |
| `demo-complete-<video>` | A visitor-started clip reaches its end |
| `demo-fullscreen-paddington-terminal` | The hero's Full screen button is pressed |
| `trailer-click-demos`, `release-click-footer-cta` | The YouTube trailer or the latest release is clicked |

`<video>` is `paddington-terminal`, `les-grossman-swap`, `music-video-lincoln`
or `text-to-video-lanterns`.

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

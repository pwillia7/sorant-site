# Analytics

[Umami](https://umami.is), loaded after the page is interactive. It is off
unless `NEXT_PUBLIC_UMAMI_WEBSITE_ID` is set, and it counts only the hostnames
in `NEXT_PUBLIC_UMAMI_DOMAINS` (default `sorant.dev`), so previews and local
runs send nothing. If the script fails to load, `track()` is a no-op and the page
is unaffected. Umami reads `utm_*` parameters from the landing URL on its own;
link with `?utm_source=…&utm_medium=…&utm_campaign=…` and use the UTM report.

## Events

Click events are sent by Umami's `data-umami-event` attributes; the rest by
`track()` in `src/lib/track.ts`.

| Event | Properties | Fires when |
| --- | --- | --- |
| `github-click` | `location`: `header`, `hero`, `footer-cta`, `footer` | A link to the repository is clicked |
| `install-click` | `location`: `hero`, `install`, `by-hand-1`…`4`, `footer` | A link to the README quick start or setup guide is clicked |
| `install-copy` | `what`: `clone`, `agent-prompt`, `local-commands` | A copy button in Install is pressed |
| `install-tab` | `tab`: `agent`, `hand` | The install tab is switched |
| `discord-click` | `location`: `footer-cta`, `footer` | A Discord link is clicked |
| `requirements-click` | `location`: `hero`, `vram-guide` | The requirements anchor or the VRAM guide is clicked |
| `demo-play` | `video`, `sound` (hero only) | A visitor starts a clip. The hero's muted autoplay is not counted; pressing Play or With sound is |
| `demo-complete` | `video` | A visitor-started clip reaches its end |
| `trailer-click`, `release-click` | `location` | The YouTube trailer or the latest release is clicked |

## What these do not measure

A `github-click` is a click, not a star, and an `install-click` or
`install-copy` is interest, not an installation. Neither GitHub nor the app
reports back here. For outcomes, compare against:

- **Stars**: the stargazer count over time (`gh api repos/pwillia7/sorant --jq .stargazers_count`,
  or the stargazers list with timestamps).
- **Referrals**: the repository's Insights → Traffic → Referring sites, where
  sorant.dev appears as a referrer.
- **Installs**: clones in the same Traffic page, and new releases' update checks
  are not visible to us at all.

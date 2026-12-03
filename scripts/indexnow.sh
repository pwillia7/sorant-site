#!/usr/bin/env bash
# Tells IndexNow engines (Bing, Yandex, Seznam, Naver) that sorant.dev changed.
# Run after a deploy that changes the page's content. The key file is public by
# design: it proves the request comes from the site's owner.
set -euo pipefail
KEY=b07be61903db338696bb04d849f5dcf9
# Every page in the live sitemap, plus the two text twins.
URLS=$( { curl -fsS https://sorant.dev/sitemap.xml | grep -o '<loc>[^<]*</loc>' | sed 's|</\?loc>||g'; echo https://sorant.dev/index.md; echo https://sorant.dev/llms.txt; } \
  | sed 's|.*|"&"|' | paste -sd, -)
curl -sS -o /dev/null -w "IndexNow: %{http_code}\n" -X POST https://api.indexnow.org/indexnow \
  -H "Content-Type: application/json; charset=utf-8" \
  -d "{\"host\":\"sorant.dev\",\"key\":\"$KEY\",\"keyLocation\":\"https://sorant.dev/$KEY.txt\",\"urlList\":[$URLS]}"

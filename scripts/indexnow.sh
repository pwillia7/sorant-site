#!/usr/bin/env bash
# Tells IndexNow engines (Bing, Yandex, Seznam, Naver) that sorant.dev changed.
# Run after a deploy that changes the page's content. The key file is public by
# design: it proves the request comes from the site's owner.
set -euo pipefail
KEY=b07be61903db338696bb04d849f5dcf9
curl -sS -o /dev/null -w "IndexNow: %{http_code}\n" -X POST https://api.indexnow.org/indexnow \
  -H "Content-Type: application/json; charset=utf-8" \
  -d "{\"host\":\"sorant.dev\",\"key\":\"$KEY\",\"keyLocation\":\"https://sorant.dev/$KEY.txt\",\"urlList\":[\"https://sorant.dev/\",\"https://sorant.dev/index.md\",\"https://sorant.dev/llms.txt\"]}"

import { cacheLife, cacheTag } from "next/cache";
import { REPO } from "@/content/site";

export type RepoStats = {
  stars: number;
  release: { tag: string; publishedAt: string; url: string } | null;
};

async function getJson(path: string): Promise<unknown> {
  const headers: HeadersInit = {
    Accept: "application/vnd.github+json",
    "User-Agent": "sorant.dev",
  };
  // Optional: raises the rate limit from 60 to 5,000 calls an hour. Read-only,
  // public data; never needed for the page to render.
  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }
  const res = await fetch(`https://api.github.com${path}`, {
    headers,
    signal: AbortSignal.timeout(4000),
  });
  if (!res.ok) throw new Error(`GitHub ${path}: ${res.status}`);
  return res.json();
}

// Null when GitHub cannot be reached: the page then renders without the
// star count and release line instead of failing.
export async function getRepoStats(): Promise<RepoStats | null> {
  "use cache";
  cacheTag("github");

  try {
    const [repo, release] = await Promise.all([
      getJson(`/repos/${REPO}`) as Promise<{ stargazers_count: number }>,
      getJson(`/repos/${REPO}/releases/latest`) as Promise<{
        tag_name: string;
        published_at: string;
        html_url: string;
      }>,
    ]);
    cacheLife("github");
    return {
      stars: repo.stargazers_count,
      release: {
        tag: release.tag_name,
        publishedAt: release.published_at,
        url: release.html_url,
      },
    };
  } catch (error) {
    console.error("GitHub stats unavailable", error);
    cacheLife("github-fallback");
    return null;
  }
}

export function formatReleaseDate(iso: string): string {
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  }).format(new Date(iso));
}

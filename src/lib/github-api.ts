import { REPO } from "@/content/site";

export type Release = { tag: string; publishedAt: string; url: string };

const API = process.env.GITHUB_API_URL ?? "https://api.github.com";

async function getJson(path: string): Promise<unknown> {
  const headers: HeadersInit = { Accept: "application/vnd.github+json", "User-Agent": "sorant.dev" };
  if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  const res = await fetch(`${API}${path}`, { headers, signal: AbortSignal.timeout(4000) });
  if (!res.ok) throw new Error(`GitHub ${path}: ${res.status}`);
  return res.json();
}

// Each returns null on any failure, independently, so a failing releases call
// never hides the star count and the other way round.
export async function fetchStars(): Promise<number | null> {
  try {
    const repo = (await getJson(`/repos/${REPO}`)) as { stargazers_count?: unknown };
    return typeof repo.stargazers_count === "number" ? repo.stargazers_count : null;
  } catch (error) {
    console.error("GitHub stars unavailable:", error);
    return null;
  }
}

export async function fetchLatestRelease(): Promise<Release | null> {
  try {
    const r = (await getJson(`/repos/${REPO}/releases/latest`)) as {
      tag_name?: unknown;
      published_at?: unknown;
      html_url?: unknown;
    };
    if (typeof r.tag_name !== "string" || typeof r.published_at !== "string" || typeof r.html_url !== "string") {
      return null;
    }
    return { tag: r.tag_name, publishedAt: r.published_at, url: r.html_url };
  } catch (error) {
    console.error("GitHub release unavailable:", error);
    return null;
  }
}

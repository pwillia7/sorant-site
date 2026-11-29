import { cacheLife, cacheTag } from "next/cache";
import { fetchLatestRelease, fetchStars } from "./github-api";

export type { Release } from "./github-api";

// Refreshed in the background at most hourly while visited (the `github`
// profile). A failure is cached for five minutes only (`github-fallback`), so
// the next try comes soon, and it hides just the value that failed.
export async function getStars() {
  "use cache";
  cacheTag("github");
  const stars = await fetchStars();
  if (stars === null) cacheLife("github-fallback");
  else cacheLife("github");
  return stars;
}

export async function getLatestRelease() {
  "use cache";
  cacheTag("github");
  const release = await fetchLatestRelease();
  if (release === null) cacheLife("github-fallback");
  else cacheLife("github");
  return release;
}

export function formatReleaseDate(iso: string): string {
  return new Intl.DateTimeFormat("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" }).format(
    new Date(iso),
  );
}

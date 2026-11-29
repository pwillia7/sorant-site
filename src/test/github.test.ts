import { afterEach, expect, test, vi } from "vitest";
import { fetchLatestRelease, fetchStars } from "@/lib/github-api";

const ok = (body: unknown) => new Response(JSON.stringify(body), { status: 200 });

afterEach(() => vi.unstubAllGlobals());

test("stars survive a failing releases call", async () => {
  vi.stubGlobal("fetch", vi.fn(async (url: string) =>
    url.endsWith("/releases/latest") ? new Response("", { status: 503 }) : ok({ stargazers_count: 35 }),
  ));
  vi.spyOn(console, "error").mockImplementation(() => {});
  expect(await fetchStars()).toBe(35);
  expect(await fetchLatestRelease()).toBeNull();
});

test("the release survives a failing repo call", async () => {
  vi.stubGlobal("fetch", vi.fn(async (url: string) =>
    url.endsWith("/releases/latest")
      ? ok({ tag_name: "v0.32.1", published_at: "2026-11-27T00:00:00Z", html_url: "https://github.com/x" })
      : new Response("", { status: 403 }),
  ));
  vi.spyOn(console, "error").mockImplementation(() => {});
  expect(await fetchStars()).toBeNull();
  expect(await fetchLatestRelease()).toEqual({ tag: "v0.32.1", publishedAt: "2026-11-27T00:00:00Z", url: "https://github.com/x" });
});

test("a network error or malformed body is null, not a throw", async () => {
  vi.stubGlobal("fetch", vi.fn(async () => { throw new TypeError("fetch failed"); }));
  vi.spyOn(console, "error").mockImplementation(() => {});
  expect(await fetchStars()).toBeNull();
  vi.stubGlobal("fetch", vi.fn(async () => ok({ message: "Not Found" })));
  expect(await fetchStars()).toBeNull();
  expect(await fetchLatestRelease()).toBeNull();
});

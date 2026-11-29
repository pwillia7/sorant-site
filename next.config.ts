import { wgslTurbopackRule } from "@vgpu/wgsl/next";
import type { NextConfig } from "next";

import { htmlConditions, markdownHas, markdownMissing } from "./src/lib/negotiation";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  experimental: {
    // About 7 KB of Tailwind for one page, mostly first-time visitors: inlining
    // removes the render-blocking stylesheet request before first paint.
    inlineCss: true,
  },
  cacheLife: {
    // GitHub stars and the latest release: refreshed in the background at most
    // hourly. The long expire means a stale copy is always served while it
    // refreshes, so a slow or failing GitHub never blocks a visitor.
    github: { stale: 300, revalidate: 3600, expire: 60 * 60 * 24 * 30 },
    // After a failed GitHub call: try again within five minutes.
    "github-fallback": { stale: 60, revalidate: 300, expire: 3600 },
  },
  async rewrites() {
    return {
      // Before the HTML page is matched, so a Markdown request is answered
      // from /index.md and never touches the HTML page's cache entry.
      beforeFiles: [
        { source: "/", has: markdownHas, missing: markdownMissing, destination: "/index.md" },
      ],
    };
  },
  async headers() {
    return [
      ...htmlConditions.map((condition) => ({
        source: "/",
        ...condition,
        headers: [{ key: "Link", value: '</index.md>; rel="alternate"; type="text/markdown"' }],
      })),
      {
        // Media names carry a version (`-v1`); a changed file gets a new name.
        source: "/media/:file*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
      "*.wgsl": wgslTurbopackRule({ minify: true }),
    },
  },
};

export default nextConfig;

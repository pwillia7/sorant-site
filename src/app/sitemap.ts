import type { MetadataRoute } from "next";
import { demos, heroDemo, SITE_URL } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${SITE_URL}/`,
      changeFrequency: "weekly",
      priority: 1,
      videos: [heroDemo, ...demos].map((d) => ({
        title: `${d.title} (${d.workflow})`,
        thumbnail_loc: `${SITE_URL}${d.posterJpg}`,
        description: d.summary,
        content_loc: `${SITE_URL}${d.src}`,
        duration: Math.round(d.seconds),
      })),
    },
  ];
}

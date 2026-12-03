import type { MetadataRoute } from "next";
import { demos, heroDemo, SITE_URL } from "@/content/site";
import { embedUrl, tutorialPath, tutorials } from "@/content/tutorials";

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
    { url: `${SITE_URL}/tutorials`, changeFrequency: "monthly", priority: 0.8 },
    // Each tutorial page is its video's watch page.
    ...tutorials.map((t) => ({
      url: `${SITE_URL}${tutorialPath(t)}`,
      changeFrequency: "monthly" as const,
      priority: 0.6,
      videos: [
        {
          title: `${t.workflow} tutorial: how to ${t.task}`,
          thumbnail_loc: `${SITE_URL}${t.poster}`,
          description: t.summary,
          player_loc: embedUrl(t),
          duration: t.seconds,
          publication_date: t.uploaded,
        },
      ],
    })),
  ];
}

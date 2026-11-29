import type { RepoStats } from "@/lib/github";
import {
  demos,
  faqs,
  heroDemo,
  links,
  meta,
  NAME,
  REPO_URL,
  SITE_URL,
  type Demo,
} from "./site";

// When these clips were first published, on this site's launch.
const UPLOAD_DATE = "2026-11-29";

const video = (d: Demo) => ({
  "@type": "VideoObject",
  "@id": `${SITE_URL}/#${d.id}`,
  name: `${d.title} (${d.workflow}, made with ${NAME})`,
  description: d.summary,
  thumbnailUrl: `${SITE_URL}${d.posterJpg}`,
  contentUrl: `${SITE_URL}${d.src}`,
  uploadDate: UPLOAD_DATE,
  duration: `PT${d.seconds}S`,
  width: d.width,
  height: d.height,
  isFamilyFriendly: d.id !== "les-grossman-swap",
});

export function structuredData(stats: RepoStats | null) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: `${SITE_URL}/`,
        name: NAME,
        description: meta.description,
        inLanguage: "en",
      },
      {
        "@type": "SoftwareApplication",
        "@id": `${SITE_URL}/#app`,
        name: NAME,
        alternateName: "Sorant",
        description: meta.description,
        url: `${SITE_URL}/`,
        applicationCategory: "MultimediaApplication",
        applicationSubCategory: "AI video generation front end for ComfyUI",
        operatingSystem: "Windows, Linux (ComfyUI machine); any browser",
        softwareRequirements:
          "ComfyUI 0.45 or newer, NVIDIA GPU with 16 GB VRAM or more (24 GB tested), 64 GB RAM, Node 20.9+",
        storageRequirements: "43 GB for Text to Video; 104.7 GB for every workflow",
        memoryRequirements: "64 GB system RAM",
        isAccessibleForFree: true,
        license: links.license,
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        downloadUrl: REPO_URL,
        installUrl: links.quickStart,
        ...(stats?.release ? { softwareVersion: stats.release.tag.replace(/^v/, "") } : {}),
        featureList: [
          "Text to Video with generated soundtrack (MiniMax H3)",
          "Image to Video",
          "Reference to Video",
          "Character swap with SAM tracking and camera-cut handling",
          "Remix and Extend",
          "Music video and Multi-scene video",
          "Text to Image and picture editing (MiniMax H3 Image)",
          "Music (MiniMax Music 3)",
          "Upscale to 4K (NVIDIA RTX Video Super Resolution, SeedVR2)",
        ],
        video: [heroDemo, ...demos].map((d) => ({ "@id": `${SITE_URL}/#${d.id}` })),
        sameAs: [REPO_URL, links.discord],
      },
      {
        "@type": "SoftwareSourceCode",
        "@id": `${SITE_URL}/#source`,
        name: NAME,
        codeRepository: REPO_URL,
        programmingLanguage: "TypeScript",
        runtimePlatform: "Node.js, Next.js",
        license: links.license,
        targetProduct: { "@id": `${SITE_URL}/#app` },
      },
      ...[heroDemo, ...demos].map(video),
      {
        "@type": "FAQPage",
        "@id": `${SITE_URL}/#faq`,
        mainEntity: faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };
}

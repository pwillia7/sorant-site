import type { Release } from "@/lib/github";
import { demos, faqs, heroDemo, links, meta, NAME, REPO_URL, requirements, SITE_URL, type Demo } from "./site";

// When the clips were first published on this site. `dateCreated` is when each
// was rendered, where that is known.
const UPLOAD_DATE = "2026-11-29";

const gpu = requirements.find((r) => r.label === "VRAM (NVIDIA)");
const ram = requirements.find((r) => r.label === "System RAM");
const disk = requirements.find((r) => r.label === "Disk");

const video = (d: Demo) => ({
  "@type": "VideoObject",
  "@id": `${SITE_URL}/#${d.id}`,
  name: `${d.title} (${d.workflow}, made with ${NAME})`,
  description: d.summary,
  thumbnailUrl: `${SITE_URL}${d.posterJpg}`,
  contentUrl: `${SITE_URL}${d.src}`,
  encodingFormat: "video/mp4",
  uploadDate: UPLOAD_DATE,
  ...(d.created ? { dateCreated: d.created } : {}),
  duration: `PT${d.seconds}S`,
  width: { "@type": "QuantitativeValue", value: d.width, unitCode: "E37" },
  height: { "@type": "QuantitativeValue", value: d.height, unitCode: "E37" },
  isFamilyFriendly: d.id !== "les-grossman-swap",
});

export function structuredData(release: Release | null) {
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
        applicationSubCategory: "Self-hosted AI video front end for ComfyUI",
        operatingSystem: "Windows, Linux",
        softwareRequirements: `ComfyUI 0.45 or newer; NVIDIA GPU with ${gpu?.minimum} VRAM minimum, ${gpu?.recommended} recommended; Node 20.9+`,
        memoryRequirements: `${ram?.minimum} minimum, ${ram?.recommended} recommended`,
        storageRequirements: `${disk?.minimum} for Text to Video; ${disk?.recommended} for every workflow`,
        isAccessibleForFree: true,
        license: links.license,
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        downloadUrl: REPO_URL,
        installUrl: links.quickStart,
        ...(release ? { softwareVersion: release.tag.replace(/^v/, "") } : {}),
        screenshot: `${SITE_URL}/media/app-music-video-v1.jpg`,
        video: [heroDemo, ...demos].map((d) => ({ "@id": `${SITE_URL}/#${d.id}` })),
        sameAs: [REPO_URL],
      },
      {
        "@type": "SoftwareSourceCode",
        "@id": `${SITE_URL}/#source`,
        name: NAME,
        codeRepository: REPO_URL,
        programmingLanguage: "TypeScript",
        runtimePlatform: "Node.js",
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

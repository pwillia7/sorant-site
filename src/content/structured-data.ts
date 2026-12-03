import type { Release } from "@/lib/github";
import { demos, faqs, heroDemo, links, meta, NAME, REPO_URL, requirements, SITE_URL, type Demo } from "./site";
import { embedUrl, PLAYLIST_URL, type Tutorial, tutorialPath, tutorials, watchUrl } from "./tutorials";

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

// A tutorial is a YouTube video embedded on its own page here, so the page is
// its watch page: one prominent video, which Google needs to index it.
const tutorialVideo = (t: Tutorial) => ({
  "@type": "VideoObject",
  "@id": `${SITE_URL}${tutorialPath(t)}#video`,
  name: `${t.workflow} tutorial: how to ${t.task} in ${NAME}`,
  description: t.summary,
  thumbnailUrl: `${SITE_URL}${t.poster}`,
  embedUrl: embedUrl(t),
  url: `${SITE_URL}${tutorialPath(t)}`,
  sameAs: watchUrl(t),
  uploadDate: t.uploaded,
  duration: `PT${t.seconds}S`,
  inLanguage: "en",
  isPartOf: { "@id": `${SITE_URL}/tutorials#list` },
  about: { "@id": `${SITE_URL}/#app` },
});

const crumbs = (items: { name: string; path: string }[]) => ({
  "@type": "BreadcrumbList",
  itemListElement: items.map((item, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: item.name,
    item: `${SITE_URL}${item.path}`,
  })),
});

export function tutorialsStructuredData() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${SITE_URL}/tutorials`,
        url: `${SITE_URL}/tutorials`,
        name: `${NAME} tutorials`,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        about: { "@id": `${SITE_URL}/#app` },
        sameAs: PLAYLIST_URL,
        mainEntity: {
          "@type": "ItemList",
          "@id": `${SITE_URL}/tutorials#list`,
          itemListElement: tutorials.map((t, i) => ({
            "@type": "ListItem",
            position: i + 1,
            url: `${SITE_URL}${tutorialPath(t)}`,
            name: t.workflow,
          })),
        },
      },
      crumbs([
        { name: NAME, path: "/" },
        { name: "Tutorials", path: "/tutorials" },
      ]),
    ],
  };
}

export function tutorialStructuredData(t: Tutorial) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      tutorialVideo(t),
      crumbs([
        { name: NAME, path: "/" },
        { name: "Tutorials", path: "/tutorials" },
        { name: t.workflow, path: tutorialPath(t) },
      ]),
    ],
  };
}

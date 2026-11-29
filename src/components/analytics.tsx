import Script from "next/script";

// Off unless both are set, so local and preview builds send nothing.
const websiteId = process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID;
const scriptUrl =
  process.env.NEXT_PUBLIC_UMAMI_SCRIPT_URL ?? "https://cloud.umami.is/script.js";
const domains = process.env.NEXT_PUBLIC_UMAMI_DOMAINS ?? "sorant.dev";

export function Analytics() {
  if (!websiteId) return null;
  return (
    <Script
      src={scriptUrl}
      data-website-id={websiteId}
      data-domains={domains}
      strategy="afterInteractive"
    />
  );
}

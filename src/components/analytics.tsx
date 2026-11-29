import Script from "next/script";

// Off unless the site code is set, and only on production deployments, so
// previews and local runs send nothing.
const code = process.env.NEXT_PUBLIC_GOATCOUNTER_CODE;
const enabled = Boolean(code) && process.env.VERCEL_ENV === "production";

export function Analytics() {
  if (!enabled) return null;
  return (
    <Script
      src="https://gc.zgo.at/count.js"
      data-goatcounter={`https://${code}.goatcounter.com/count`}
      strategy="afterInteractive"
    />
  );
}

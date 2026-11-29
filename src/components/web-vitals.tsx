"use client";

import { useEffect } from "react";
import { track } from "@/lib/track";

// Field Core Web Vitals, rated with the same thresholds CrUX uses, sent to
// GoatCounter as one event per metric per page view: cwv-lcp-good-mobile and
// so on. CrUX needs 28 days and enough traffic before it reports anything.
// Loaded after hydration; the observers are buffered, so LCP is still seen.
export function WebVitals() {
  useEffect(() => {
    let cancelled = false;
    import("web-vitals").then(({ onCLS, onINP, onLCP }) => {
      if (cancelled) return;
      const mobile =
        (navigator as Navigator & { userAgentData?: { mobile?: boolean } }).userAgentData?.mobile ??
        window.matchMedia("(pointer: coarse)").matches;
      const device = mobile ? "mobile" : "desktop";
      const report = (m: { name: string; rating: "good" | "needs-improvement" | "poor" }) =>
        track({ name: "cwv", metric: m.name.toLowerCase() as "lcp" | "inp" | "cls", rating: m.rating, device });
      onLCP(report);
      onINP(report);
      onCLS(report);
    });
    return () => {
      cancelled = true;
    };
  }, []);
  return null;
}

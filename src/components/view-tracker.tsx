"use client";

import { useEffect, useRef } from "react";
import { type SiteEvent, track } from "@/lib/track";

// Sends the event once, the first time the section reaches the middle of the
// viewport. A threshold would never fire for a section taller than the screen.
export function ViewTracker({ event, children }: { event: SiteEvent; children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        track(event);
        observer.disconnect();
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [event]);
  return <div ref={ref}>{children}</div>;
}

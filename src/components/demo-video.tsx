"use client";

import { useRef } from "react";
import type { Demo } from "@/content/site";
import { useDemoAnalytics } from "./use-demo-analytics";
import { VideoFallback, VideoSources } from "./video-sources";

export function DemoVideo({ demo }: { demo: Demo }) {
  const ref = useRef<HTMLVideoElement>(null);
  useDemoAnalytics(ref, demo.id);
  return (
    <video
      ref={ref}
      className="block h-auto w-full bg-screen"
      style={{ aspectRatio: `${demo.width} / ${demo.height}` }}
      width={demo.width}
      height={demo.height}
      poster={demo.poster}
      controls
      playsInline
      preload="none"
      aria-label={`${demo.title}. ${demo.summary}`}
    >
      <VideoSources demo={demo} />
      <track kind="captions" src={demo.captions} srcLang="en" label="English" />
      <VideoFallback demo={demo} />
    </video>
  );
}

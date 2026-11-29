"use client";

import { useRef } from "react";
import type { Demo } from "@/content/site";
import { track } from "@/lib/track";
import { VideoFallback, VideoSources } from "./video-sources";

export function DemoVideo({ demo }: { demo: Demo }) {
  const played = useRef(false);
  return (
    <video
      className="block h-auto w-full bg-screen"
      width={demo.width}
      height={demo.height}
      poster={demo.poster}
      controls
      playsInline
      preload="none"
      aria-label={`${demo.title}: ${demo.summary}`}
      onPlay={() => {
        if (played.current) return;
        played.current = true;
        track("demo-play", { video: demo.id });
      }}
      onEnded={() => {
        played.current = false;
        track("demo-complete", { video: demo.id });
      }}
    >
      <VideoSources demo={demo} />
      <track kind="captions" src={demo.captions} srcLang="en" label="English" />
      <VideoFallback demo={demo} />
    </video>
  );
}

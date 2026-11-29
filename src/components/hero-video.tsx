"use client";

import { Button } from "@ui-sdk/react/button";
import { Volume2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { Demo } from "@/content/site";
import { useDemoAnalytics } from "./use-demo-analytics";
import { VideoFallback, VideoSources } from "./video-sources";

// Native controls do play, seek, volume, captions and fullscreen. This adds
// two things: muted autoplay while on screen (never under reduced motion or
// Save-Data), and a button that starts the scene over with sound.
export function HeroVideo({ demo }: { demo: Demo }) {
  const ref = useRef<HTMLVideoElement>(null);
  const programmatic = useRef(false);
  const [muted, setMuted] = useState(true);
  useDemoAnalytics(ref, demo.id, programmatic);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const saveData =
      (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData === true;
    const autoplay = !saveData && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Only playback the viewport paused is resumed: a visitor's own pause sticks.
    let pausedOffscreen = false;
    const onScreen = ([entry]: IntersectionObserverEntry[]) => {
      if (entry.isIntersecting) {
        const firstAutoplay = autoplay && video.paused && !video.played.length;
        if (pausedOffscreen || firstAutoplay) {
          pausedOffscreen = false;
          programmatic.current = true;
          video.play().catch(() => (programmatic.current = false));
        }
      } else if (!video.paused) {
        pausedOffscreen = true;
        video.pause();
      }
    };
    // Autoplay waits for the page to load and go idle, so decoding the clip
    // doesn't compete with the first render.
    const observer = new IntersectionObserver(onScreen, { threshold: 0.4 });
    let idle = 0;
    const start = () => {
      idle = window.requestIdleCallback?.(() => observer.observe(video), { timeout: 2000 }) ?? 0;
      if (!window.requestIdleCallback) observer.observe(video);
    };
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
    const onVolume = () => setMuted(video.muted || video.volume === 0);
    video.addEventListener("volumechange", onVolume);
    return () => {
      window.removeEventListener("load", start);
      if (idle) window.cancelIdleCallback?.(idle);
      observer.disconnect();
      video.removeEventListener("volumechange", onVolume);
    };
  }, []);

  const playWithSound = () => {
    const video = ref.current;
    if (!video) return;
    video.currentTime = 0;
    video.muted = false;
    programmatic.current = false;
    video.play().catch(() => {});
  };

  return (
    <div className="relative">
      <video
        ref={ref}
        className="block aspect-[1280/700] w-full rounded-sm bg-screen"
        width={demo.width}
        height={demo.height}
        poster={demo.poster}
        controls
        muted
        loop
        playsInline
        preload="none"
        aria-label={`${demo.title}. ${demo.summary}`}
      >
        <VideoSources demo={demo} />
        <track kind="captions" src={demo.captions} srcLang="en" label="English" default />
        <VideoFallback demo={demo} />
      </video>
      {muted ? (
        <Button
          onClick={playWithSound}
          className="absolute left-3 top-3 inline-flex h-10 cursor-pointer items-center gap-2 rounded-md bg-black/70 px-3 text-sm font-medium text-screen-fg backdrop-blur-sm transition-colors hover:bg-black/85 [&_svg]:size-4"
        >
          <Volume2 aria-hidden="true" />
          Play with sound
        </Button>
      ) : null}
    </div>
  );
}

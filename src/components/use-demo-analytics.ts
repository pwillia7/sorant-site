"use client";

import { type RefObject, useEffect } from "react";
import { type DemoId, track } from "@/lib/track";

// Counts what a visitor chose to do, once each per page view, and only after the
// browser confirms it: a `playing` event, an unmuted `volumechange`, a
// fullscreen that actually opened. Plays the page starts itself (muted autoplay,
// resuming after scrolling back) set `programmatic` first and are not counted.
export function useDemoAnalytics(
  ref: RefObject<HTMLVideoElement | null>,
  video: DemoId,
  programmatic?: RefObject<boolean>,
) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let played = false;
    let sound = false;
    let completed = false;
    let fullscreen = false;
    let lastTime = 0;

    const complete = () => {
      if (!played || completed) return;
      completed = true;
      track({ name: "demo-complete", video });
    };
    const onPlaying = () => {
      if (programmatic?.current) {
        programmatic.current = false;
        return;
      }
      if (played) return;
      played = true;
      track({ name: "demo-play", video });
    };
    const onVolume = () => {
      if (sound || el.muted || el.volume === 0) return;
      sound = true;
      track({ name: "demo-sound", video });
    };
    // A looping video never fires `ended`: a jump back to the start is the end.
    const onTime = () => {
      if (el.loop && el.currentTime + 1 < lastTime) complete();
      lastTime = el.currentTime;
    };
    const onFullscreen = () => {
      if (fullscreen || document.fullscreenElement !== el) return;
      fullscreen = true;
      track({ name: "demo-fullscreen", video });
    };
    const onWebkitFullscreen = () => {
      if (fullscreen) return;
      fullscreen = true;
      track({ name: "demo-fullscreen", video });
    };

    el.addEventListener("playing", onPlaying);
    el.addEventListener("volumechange", onVolume);
    el.addEventListener("timeupdate", onTime);
    el.addEventListener("ended", complete);
    el.addEventListener("webkitbeginfullscreen", onWebkitFullscreen);
    document.addEventListener("fullscreenchange", onFullscreen);
    return () => {
      el.removeEventListener("playing", onPlaying);
      el.removeEventListener("volumechange", onVolume);
      el.removeEventListener("timeupdate", onTime);
      el.removeEventListener("ended", complete);
      el.removeEventListener("webkitbeginfullscreen", onWebkitFullscreen);
      document.removeEventListener("fullscreenchange", onFullscreen);
    };
  }, [ref, video, programmatic]);
}

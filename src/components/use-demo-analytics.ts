"use client";

import { type RefObject, useEffect } from "react";
import { type DemoId, track } from "@/lib/track";

// Counts what a visitor chose to do, once each per page view, and only after the
// browser confirms it. Plays the page starts itself (muted autoplay, resuming
// after scrolling back) set `programmatic` first and are not counted.
//
// - demo-play: a visitor-started `playing`, or unmuting a clip that is already
//   playing (the hero's autoplay), since either means they are watching it.
// - demo-complete: 90% of the clip actually watched since then, counted from
//   ordinary forward playback, so seeking back, seeking ahead or the loop
//   jumping to the start never completes it.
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
    let watched = 0;
    let lastTime = el.currentTime;

    const play = () => {
      if (played) return;
      played = true;
      track({ name: "demo-play", video });
    };
    const onPlaying = () => {
      if (programmatic?.current) {
        programmatic.current = false;
        return;
      }
      play();
    };
    const onVolume = () => {
      if (sound || el.muted || el.volume === 0) return;
      sound = true;
      track({ name: "demo-sound", video });
      if (!el.paused) play();
    };
    const onTime = () => {
      const step = el.currentTime - lastTime;
      lastTime = el.currentTime;
      // A timeupdate fires every 250 ms or so; anything else is a seek or a loop.
      if (!played || el.seeking || step <= 0 || step > 1) return;
      watched += step;
      if (!completed && el.duration > 0 && watched >= el.duration * 0.9) {
        completed = true;
        track({ name: "demo-complete", video });
      }
    };
    const onSeeked = () => {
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
    el.addEventListener("seeked", onSeeked);
    el.addEventListener("webkitbeginfullscreen", onWebkitFullscreen);
    document.addEventListener("fullscreenchange", onFullscreen);
    return () => {
      el.removeEventListener("playing", onPlaying);
      el.removeEventListener("volumechange", onVolume);
      el.removeEventListener("timeupdate", onTime);
      el.removeEventListener("seeked", onSeeked);
      el.removeEventListener("webkitbeginfullscreen", onWebkitFullscreen);
      document.removeEventListener("fullscreenchange", onFullscreen);
    };
  }, [ref, video, programmatic]);
}

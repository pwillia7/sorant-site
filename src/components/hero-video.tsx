"use client";

import { Toggle, ToggleIcon } from "@ui-sdk/react/toggle";
import { Button } from "@ui-sdk/react/button";
import { Captions, Maximize, Pause, Play, Volume2, VolumeX } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { Demo } from "@/content/site";
import { track } from "@/lib/track";
import { VideoFallback, VideoSources } from "./video-sources";

const clock = (s: number) =>
  `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

const toggleClass =
  "inline-flex h-11 items-center gap-2 rounded-md border border-white/15 px-3 text-sm text-screen-fg transition-colors hover:bg-white/10 data-pressed:border-white/30 data-pressed:bg-white/10 [&_svg]:size-4";

export function HeroVideo({ demo }: { demo: Demo }) {
  const ref = useRef<HTMLVideoElement>(null);
  const captionsRef = useRef<HTMLTrackElement>(null);
  const [playing, setPlaying] = useState(false);
  const [sound, setSound] = useState(false);
  const [captions, setCaptions] = useState(true);
  const [time, setTime] = useState(0);
  const engaged = useRef(false);
  const lastTime = useRef(0);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const saveData =
      (navigator as Navigator & { connection?: { saveData?: boolean } }).connection
        ?.saveData === true;
    if (reduced || saveData) return;

    // Autoplay only while on screen, so the clip never plays (or downloads
    // further) where nobody can see it.
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (!engaged.current || !video.paused) video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.4 },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  const showCaptions = (next: boolean) => {
    setCaptions(next);
    const element = captionsRef.current;
    if (element?.track) element.track.mode = next ? "showing" : "hidden";
  };

  const onTimeUpdate = () => {
    const video = ref.current;
    if (!video) return;
    // The clip loops, so `ended` never fires: a jump back to the start is the end.
    if (engaged.current && video.currentTime + 1 < lastTime.current) {
      track("demo-complete", { video: demo.id });
      engaged.current = false;
    }
    lastTime.current = video.currentTime;
    setTime(video.currentTime);
  };

  const setPlay = (next: boolean) => {
    const video = ref.current;
    if (!video) return;
    if (next) {
      engaged.current = true;
      video.play().catch(() => {});
      track("demo-play", { video: demo.id, sound: sound ? "on" : "off" });
    } else {
      video.pause();
    }
  };

  const setAudio = (next: boolean) => {
    const video = ref.current;
    if (!video) return;
    setSound(next);
    video.muted = !next;
    if (next) {
      // Sound on starts the scene over, so the dialogue is heard from the top.
      video.currentTime = 0;
      lastTime.current = 0;
      engaged.current = true;
      video.play().catch(() => {});
      track("demo-play", { video: demo.id, sound: "on" });
    }
  };

  return (
    <div className="flex flex-col">
      <div className="screen-idle relative overflow-hidden rounded-sm">
        <video
          ref={ref}
          className="block aspect-[1280/700] w-full [&::cue]:bg-black/70 [&::cue]:text-[15px]"
          width={demo.width}
          height={demo.height}
          poster={demo.poster}
          muted
          loop
          playsInline
          preload="metadata"
          aria-label={`${demo.title}: ${demo.summary}`}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onTimeUpdate={onTimeUpdate}
        >
          <VideoSources demo={demo} />
          <track ref={captionsRef} kind="captions" src={demo.captions} srcLang="en" label="English" default />
          <VideoFallback demo={demo} />
        </video>
      </div>
      <div className="flex flex-wrap items-center gap-2 pt-3">
        <Toggle aria-label="Play" pressed={playing} onPressedChange={setPlay} className={toggleClass}>
          <ToggleIcon>{playing ? <Pause /> : <Play />}</ToggleIcon>
        </Toggle>
        <Toggle pressed={sound} onPressedChange={setAudio} className={toggleClass}>
          <ToggleIcon>{sound ? <Volume2 /> : <VolumeX />}</ToggleIcon>
          With sound
        </Toggle>
        <Toggle
          aria-label="Captions"
          pressed={captions}
          onPressedChange={showCaptions}
          className={toggleClass}
        >
          <ToggleIcon>
            <Captions />
          </ToggleIcon>
        </Toggle>
        <Button
          aria-label="Full screen"
          className={`${toggleClass} cursor-pointer`}
          onClick={() => {
            ref.current?.requestFullscreen?.().catch(() => {});
            track("demo-fullscreen", { video: demo.id });
          }}
        >
          <Maximize aria-hidden="true" />
        </Button>
        <span className="ml-auto font-mono text-xs tabular-nums text-screen-muted" aria-hidden="true">
          {clock(time)} / {clock(demo.seconds)}
        </span>
      </div>
    </div>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";

// The background canvas for the closing section: a projector beam that
// follows the pointer. Nothing loads until the section is near the screen; it
// never starts under reduced motion or without WebGPU (the section's CSS
// gradient stays), and it pauses off screen and in hidden tabs. While it runs
// the section carries data-glow="live".
export function ClosingGlow() {
  const ref = useRef<HTMLCanvasElement>(null);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    const canvas = ref.current;
    const section = canvas?.parentElement;
    if (!canvas || !section || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let controls: Awaited<ReturnType<typeof import("./start").startGlow>> = null;
    let visible = false;
    let starting = false;
    let disposed = false;

    const sync = () => {
      if (!controls) return;
      if (visible && document.visibilityState === "visible") controls.resume();
      else controls.pause();
    };

    const observer = new IntersectionObserver(
      async ([entry]) => {
        visible = entry.isIntersecting;
        if (visible && !controls && !starting) {
          starting = true;
          const { startGlow } = await import("./start");
          const started = await startGlow(canvas, section, () => {
            controls = null;
            setRunning(false);
            delete section.dataset.glow;
          });
          if (disposed) return void started?.dispose();
          controls = started;
          if (controls) {
            setRunning(true);
            section.dataset.glow = "live";
          }
        }
        sync();
      },
      { rootMargin: "200px 0px" },
    );
    observer.observe(canvas);
    document.addEventListener("visibilitychange", sync);
    return () => {
      disposed = true;
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
      void controls?.dispose();
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full transition-opacity duration-1000 motion-reduce:transition-none ${running ? "opacity-100" : "opacity-0"}`}
    />
  );
}

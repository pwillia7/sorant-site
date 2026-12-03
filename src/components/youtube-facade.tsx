"use client";

import { Play } from "lucide-react";
import Image from "next/image";
import { useLayoutEffect, useState } from "react";
import { embedUrl, formatLength, type Tutorial } from "@/content/tutorials";
import { track } from "@/lib/track";

const ORIGINS = ["https://www.youtube-nocookie.com", "https://i.ytimg.com", "https://www.google.com"];
let warmed = false;

// Warms the connections the player will need, once, when someone looks like
// they are about to press play.
function warm() {
  if (warmed) return;
  warmed = true;
  for (const href of ORIGINS) {
    const link = document.createElement("link");
    link.rel = "preconnect";
    link.href = href;
    document.head.append(link);
  }
}

/**
 * A YouTube video that is only a picture until it is pressed. Nothing loads
 * from YouTube before then (about 500 KB of player per embed), and the player
 * that does load is youtube-nocookie.
 */
export function YouTubeFacade({ tutorial, priority }: { tutorial: Tutorial; priority?: boolean }) {
  const [playing, setPlaying] = useState(false);

  // Next keeps a page you leave alive but hidden (React Activity), so a
  // playing iframe would carry on being heard. This cleanup runs when the page
  // is hidden as well as unmounted: the player goes, the poster comes back.
  useLayoutEffect(() => () => setPlaying(false), []);
  const label = `Play the ${tutorial.workflow} tutorial (${formatLength(tutorial.seconds)})`;

  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-sm bg-screen">
      {playing ? (
        <iframe
          src={`${embedUrl(tutorial)}?autoplay=1&rel=0&playsinline=1`}
          title={`${tutorial.workflow} tutorial`}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
          className="absolute inset-0 size-full border-0"
        />
      ) : (
        <button
          type="button"
          aria-label={label}
          onPointerEnter={warm}
          onFocus={warm}
          onClick={() => {
            warm();
            setPlaying(true);
            track({ name: "tutorial-play", video: tutorial.slug });
          }}
          className="group absolute inset-0 size-full cursor-pointer"
        >
          <Image
            src={tutorial.poster}
            alt=""
            fill
            sizes="(min-width: 1280px) 860px, 100vw"
            priority={priority}
            className="object-cover transition-opacity group-hover:opacity-90"
          />
          <span className="absolute inset-0 grid place-items-center">
            <span className="grid size-16 place-items-center rounded-full bg-accent text-accent-fg shadow-lg transition-transform group-hover:scale-105 group-focus-visible:scale-105">
              <Play aria-hidden="true" className="ml-1 size-7 fill-current" />
            </span>
          </span>
          <span className="absolute right-3 top-3 rounded-sm bg-black/75 px-1.5 py-0.5 font-mono text-xs text-white">
            {formatLength(tutorial.seconds)}
          </span>
        </button>
      )}
    </div>
  );
}

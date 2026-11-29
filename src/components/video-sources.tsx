import type { Demo } from "@/content/site";

// AV1 first: about half the bytes. Browsers without AV1 decoding skip it for
// the H.264 file, which every browser plays.
export function VideoSources({ demo }: { demo: Demo }) {
  return (
    <>
      <source src={demo.src.replace(/\.mp4$/, ".av1.mp4")} type='video/mp4; codecs="av01.0.05M.10"' />
      <source src={demo.src} type="video/mp4" />
    </>
  );
}

export function VideoFallback({ demo }: { demo: Demo }) {
  return (
    <p>
      Your browser can’t play this video. <a href={demo.src}>Download {demo.title} (MP4)</a>.
    </p>
  );
}

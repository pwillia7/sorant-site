declare global {
  interface Window {
    goatcounter?: {
      count: (vars: { path: string; title?: string; event?: boolean }) => void;
    };
  }
}

export type ClickLocation =
  | "header"
  | "hero"
  | "demos"
  | "tutorials"
  | "workflows"
  | "requirements"
  | "install"
  | "closing"
  | "footer";
export type DemoId = "paddington-terminal" | "les-grossman-swap" | "music-video-lincoln" | "text-to-video-lanterns";

export type SiteEvent =
  | { name: "github-click" | "install-click" | "discord-click" | "requirements-click"; location: ClickLocation }
  | { name: "install-copy"; what: "clone" | "agent-prompt" | "local-commands" }
  | { name: "install-tab"; tab: "agent" | "hand" }
  | { name: "requirements-view" }
  | { name: "demo-play" | "demo-sound" | "demo-complete" | "demo-fullscreen"; video: DemoId }
  | { name: "trailer-click" | "release-click" | "playlist-click" | "tutorials-click"; location: ClickLocation }
  | { name: "tutorial-play"; video: string }
  | {
      name: "cwv";
      metric: "lcp" | "inp" | "cls";
      rating: "good" | "needs-improvement" | "poor";
      device: "mobile" | "desktop";
    };

// GoatCounter events have only a name, so the one property goes in it:
// { name: "github-click", location: "hero" } is "github-click-hero".
export function eventPath(event: SiteEvent): string {
  const { name, ...rest } = event;
  return [name, ...Object.values(rest)].join("-");
}

// A no-op until GoatCounter has loaded, and forever when analytics is off.
export function track(event: SiteEvent) {
  try {
    window.goatcounter?.count({ path: eventPath(event), title: event.name, event: true });
  } catch {}
}

declare global {
  interface Window {
    goatcounter?: {
      count: (vars: { path: string; title?: string; event?: boolean }) => void;
    };
  }
}

// GoatCounter events have no properties, so they go in the name:
// eventName("demo-play", { video: "x" }) is "demo-play-x".
export function eventName(event: string, data?: Record<string, string | number>) {
  return [event, ...Object.values(data ?? {})].join("-");
}

// A no-op until GoatCounter has loaded, and forever when analytics is off.
export function track(event: string, data?: Record<string, string | number>) {
  try {
    window.goatcounter?.count({ path: eventName(event, data), title: event, event: true });
  } catch {}
}

"use client";

import { Button } from "@ui-sdk/react/button";
import { Check, Copy } from "lucide-react";
import { useState } from "react";
import { type SiteEvent, track } from "@/lib/track";

type CopyWhat = Extract<SiteEvent, { name: "install-copy" }>["what"];

export function CopyButton({ text, label, what }: { text: string; label: string; what: CopyWhat }) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");
  return (
    <Button
      className="inline-flex h-9 shrink-0 cursor-pointer items-center gap-1.5 self-end rounded-md border border-border-default bg-raised px-2.5 text-xs font-medium text-fg-muted transition-colors hover:border-border-strong hover:text-fg sm:self-auto [&_svg]:size-3.5"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text);
          setState("copied");
          track({ name: "install-copy", what });
        } catch {
          setState("failed");
        }
        setTimeout(() => setState("idle"), 2000);
      }}
    >
      {state === "copied" ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
      <span aria-live="polite">{state === "copied" ? "Copied" : state === "failed" ? "Select and copy" : label}</span>
    </Button>
  );
}

"use client";

import { Button } from "@ui-sdk/react/button";
import { Check, Copy } from "lucide-react";
import { useState } from "react";
import { track } from "@/lib/track";

export function CopyButton({ text, label, event }: { text: string; label: string; event: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <Button
      className="inline-flex h-9 shrink-0 self-end sm:self-auto cursor-pointer items-center gap-1.5 rounded-md border border-border-default bg-raised px-2.5 text-xs font-medium text-fg-muted transition-colors hover:border-border-strong hover:text-fg [&_svg]:size-3.5"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text);
          setCopied(true);
          setTimeout(() => setCopied(false), 1800);
          track("install-copy", { what: event });
        } catch {}
      }}
    >
      {copied ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
      <span>{copied ? "Copied" : label}</span>
    </Button>
  );
}

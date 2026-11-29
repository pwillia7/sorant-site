import { Plus } from "lucide-react";
import type { Faq } from "@/content/site";

// Native <details>: no JavaScript to hydrate, keyboard and screen reader
// support built in, and Chrome's find-in-page opens a matching answer.
export function FaqList({ items }: { items: Faq[] }) {
  return (
    <div className="border-t border-border-default">
      {items.map((item) => (
        <details key={item.q} className="group border-b border-border-default">
          <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-6 py-4 text-[17px] font-medium text-fg transition-colors hover:text-accent [&::-webkit-details-marker]:hidden">
            <h3 className="m-0 font-[inherit] text-[inherit]">{item.q}</h3>
            <Plus aria-hidden="true" className="size-4 shrink-0 text-fg-subtle transition-transform group-open:rotate-45 motion-reduce:transition-none" />
          </summary>
          <p className="max-w-[68ch] pb-5 text-[15px] leading-relaxed text-fg-muted">
            {item.a}
            {item.link ? (
              <>
                {" "}
                <a href={item.link.href} className="font-medium text-fg underline decoration-border-strong underline-offset-4 hover:decoration-accent">
                  {item.link.label}
                </a>
              </>
            ) : null}
          </p>
        </details>
      ))}
    </div>
  );
}

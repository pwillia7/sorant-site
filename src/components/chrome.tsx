import { Star } from "lucide-react";
import type { ReactNode } from "react";
import { SorantMark } from "@/components/sorant-mark";
import { links, NAME } from "@/content/site";
import { eventPath, type SiteEvent } from "@/lib/track";

// The header, footer and link styles every page shares.

const nav = [
  { href: "/#demos", label: "Demos" },
  { href: "/tutorials", label: "Tutorials" },
  { href: "/#app", label: "The app" },
  { href: "/#requirements", label: "Requirements" },
  { href: "/#install", label: "Install" },
  { href: "/#faq", label: "FAQ" },
];

export function TrackedLink({
  href,
  event,
  className,
  children,
}: {
  href: string;
  event?: SiteEvent;
  className?: string;
  children: ReactNode;
}) {
  return (
    <a href={href} className={className} data-goatcounter-click={event ? eventPath(event) : undefined}>
      {children}
    </a>
  );
}

export const textLink =
  "font-medium text-fg underline decoration-border-strong underline-offset-4 transition-colors hover:decoration-accent";

export function SectionHeading({ id, title, children }: { id: string; title: string; children?: ReactNode }) {
  return (
    <div className="max-w-2xl">
      <h2 id={`${id}-title`} className="display-condensed text-[clamp(2.25rem,5vw,3.5rem)] font-bold">
        {title}
      </h2>
      {children ? <p className="mt-4 text-lg leading-relaxed text-fg-muted">{children}</p> : null}
    </div>
  );
}

export function SiteHeader({ stars, home }: { stars: number | null; home?: boolean }) {
  return (
      <header className="sticky top-0 z-40 border-b border-border-default bg-bg/85 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-7xl items-center gap-6 px-5 sm:px-8">
          <a
            href={home ? "#main" : "/"}
            className="flex items-center gap-2 text-[17px] font-semibold"
            aria-label={home ? `${NAME}, top of page` : `${NAME} home`}
          >
            <SorantMark className="size-7 text-fg" />
            <span className="display-tight">{NAME}</span>
          </a>
          <nav aria-label="Sections" className="ml-auto hidden md:block">
            <ul className="flex items-center gap-6 text-sm text-fg-muted">
              {nav.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="transition-colors hover:text-fg">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <TrackedLink
            href={links.repo}
            event={{ name: "github-click", location: "header" }}
            className="ml-auto inline-flex h-9 items-center gap-2 rounded-md border border-border-default bg-surface px-3 text-sm font-medium transition-colors hover:bg-surface-hover md:ml-0"
          >
            <Star aria-hidden="true" className="size-3.5" />
            GitHub
            {stars !== null ? (
              <span className="font-mono text-xs tabular-nums text-fg-muted">
                {stars.toLocaleString("en-US")}
                <span className="sr-only"> stars</span>
              </span>
            ) : null}
          </TrackedLink>
        </div>
      </header>
  );
}

export function SiteFooter() {
  return (
      <footer className="border-t border-border-default">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 py-10 text-sm text-fg-muted sm:px-8 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-2">
            <SorantMark className="size-5 text-fg" />
            <span>MIT licensed. Not affiliated with OpenAI, MiniMax or ComfyUI.</span>
          </div>
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            <li><TrackedLink href={links.repo} event={{ name: "github-click", location: "footer" }} className="hover:text-fg">GitHub</TrackedLink></li>
            <li><TrackedLink href={links.discord} event={{ name: "discord-click", location: "footer" }} className="hover:text-fg">Discord</TrackedLink></li>
            <li><a href={links.releases} className="hover:text-fg">Releases</a></li>
            <li><TrackedLink href={links.setupGuide} event={{ name: "install-click", location: "footer" }} className="hover:text-fg">Setup guide</TrackedLink></li>
            <li><a href="/index.md" className="hover:text-fg">Markdown</a></li>
            <li><a href="/llms.txt" className="hover:text-fg">llms.txt</a></li>
          </ul>
        </div>
      </footer>
  );
}

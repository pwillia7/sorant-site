import { ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import { SectionHeading, SiteFooter, SiteHeader, textLink, TrackedLink } from "@/components/chrome";
import { TutorialCard } from "@/components/tutorial-card";
import { NAME, SITE_URL } from "@/content/site";
import { tutorialsStructuredData } from "@/content/structured-data";
import { PLAYLIST_URL, tutorialGroups, tutorials, tutorialsPage, totalMinutes } from "@/content/tutorials";
import { getStars } from "@/lib/github";

const description = `${tutorials.length} short videos, one per ${NAME} workflow: text to video, character swap, voice swap, music videos and more, each in about a minute.`;

export const metadata: Metadata = {
  title: `${NAME} tutorials: every workflow in about a minute`,
  description,
  alternates: { canonical: "/tutorials" },
  openGraph: {
    type: "website",
    url: "/tutorials",
    title: `${NAME} tutorials`,
    description,
    images: [{ url: `${SITE_URL}${tutorials[0].poster}`, width: 1280, height: 720 }],
  },
};

export default async function TutorialsPage() {
  const stars = await getStars();
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(tutorialsStructuredData()).replace(/</g, "\\u003c") }}
      />
      <SiteHeader stars={stars} />
      <main id="main" className="mx-auto max-w-7xl px-5 pb-24 pt-12 sm:px-8 lg:pt-20">
        <p className="label-caps text-fg-subtle">{tutorialsPage.title}</p>
        <h1 className="display-condensed mt-2 max-w-4xl text-[clamp(2.75rem,7vw,5rem)] font-extrabold">
          {tutorialsPage.headline}
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-fg-muted">{tutorialsPage.lead}</p>
        <p className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 text-[15px]">
          <TrackedLink
            href={PLAYLIST_URL}
            event={{ name: "playlist-click", location: "tutorials" }}
            className="inline-flex h-11 items-center gap-2 rounded-md bg-accent px-4 font-semibold text-accent-fg transition-colors hover:bg-accent-hover"
          >
            Watch all {tutorials.length} on YouTube
            <ArrowUpRight aria-hidden="true" className="size-4" />
          </TrackedLink>
          <span className="font-mono text-xs text-fg-subtle">about {totalMinutes} minutes in all</span>
        </p>

        {tutorialGroups.map((group) => (
          <section key={group.id} aria-labelledby={`${group.id}-title`} className="mt-20 border-t border-border-default pt-12">
            <SectionHeading id={group.id} title={group.title}>
              {group.blurb}
            </SectionHeading>
            <div className="mt-10 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {tutorials
                .filter((t) => t.group === group.id)
                .map((t) => (
                  <TutorialCard key={t.slug} tutorial={t} />
                ))}
            </div>
          </section>
        ))}

        <p className="mt-20 max-w-2xl text-[15px] leading-relaxed text-fg-muted">
          {tutorialsPage.credit} Ready to try it?{" "}
          <TrackedLink href="/#install" event={{ name: "install-click", location: "tutorials" }} className={textLink}>
            Install {NAME}
          </TrackedLink>
          .
        </p>
      </main>
      <SiteFooter />
    </>
  );
}

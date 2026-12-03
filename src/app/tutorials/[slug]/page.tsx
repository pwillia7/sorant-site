import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteFooter, SiteHeader, textLink, TrackedLink } from "@/components/chrome";
import { TutorialCard } from "@/components/tutorial-card";
import { YouTubeFacade } from "@/components/youtube-facade";
import { links, NAME, SITE_URL } from "@/content/site";
import { tutorialStructuredData } from "@/content/structured-data";
import {
  formatLength,
  nextTutorial,
  PLAYLIST_URL,
  tutorialPath,
  tutorials,
  tutorialsBySlug,
  tutorialsPage,
  watchUrl,
} from "@/content/tutorials";
import { getStars } from "@/lib/github";

export function generateStaticParams() {
  return tutorials.map((t) => ({ slug: t.slug }));
}

const titleOf = (task: string) => `How to ${task}`;

export async function generateMetadata({ params }: PageProps<"/tutorials/[slug]">): Promise<Metadata> {
  const t = tutorialsBySlug.get((await params).slug);
  if (!t) return {};
  const title = `${titleOf(t.task)} | ${t.workflow} tutorial, ${NAME}`;
  return {
    title,
    description: `${t.summary} A ${formatLength(t.seconds)} walkthrough of ${t.workflow} in ${NAME}, self-hosted on your own ComfyUI.`,
    alternates: { canonical: tutorialPath(t) },
    openGraph: {
      type: "video.other",
      url: tutorialPath(t),
      title: `${t.workflow}: ${t.hook}`,
      description: t.summary,
      images: [{ url: `${SITE_URL}${t.poster}`, width: 1280, height: 720 }],
      videos: [{ url: `https://www.youtube.com/embed/${t.youtubeId}`, width: 1280, height: 720, type: "text/html" }],
    },
    twitter: { card: "summary_large_image", title: `${t.workflow}: ${t.hook}`, description: t.summary },
  };
}

export default async function TutorialPage({ params }: PageProps<"/tutorials/[slug]">) {
  const t = tutorialsBySlug.get((await params).slug);
  if (!t) notFound();
  const stars = await getStars();
  const next = nextTutorial(t);
  // Same group first, then the rest, so every page shows four.
  const related = [
    ...tutorials.filter((o) => o.group === t.group && o.slug !== t.slug),
    ...tutorials.filter((o) => o.group !== t.group),
  ].slice(0, 4);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(tutorialStructuredData(t)).replace(/</g, "\\u003c") }}
      />
      <SiteHeader stars={stars} />
      <main id="main" className="mx-auto max-w-7xl px-5 pb-24 pt-8 sm:px-8 lg:pt-12">
        <nav aria-label="Breadcrumb" className="font-mono text-xs text-fg-subtle">
          <ol className="flex gap-2">
            <li>
              <Link href="/tutorials" className="hover:text-fg">
                {tutorialsPage.title}
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-fg-muted">
              {t.workflow}
            </li>
          </ol>
        </nav>

        <div className="mt-6 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-8">
            <h1 className="display-condensed text-[clamp(2.5rem,6vw,4.25rem)] font-extrabold">{t.workflow}</h1>
            <p className="display-tight mt-2 text-xl font-semibold text-accent">{t.hook}</p>
            <div className="mt-6">
              <YouTubeFacade tutorial={t} priority />
            </div>
            <p className="mt-4 max-w-[62ch] text-lg leading-relaxed text-fg-muted">{t.summary}</p>
            <p className="mt-3 flex flex-wrap gap-x-5 gap-y-2 font-mono text-xs text-fg-subtle">
              <span>{formatLength(t.seconds)}</span>
              <a href={watchUrl(t)} className="inline-flex items-center gap-1 hover:text-fg">
                Watch on YouTube <ArrowUpRight aria-hidden="true" className="size-3" />
              </a>
              <TrackedLink
                href={PLAYLIST_URL}
                event={{ name: "playlist-click", location: "tutorials" }}
                className="inline-flex items-center gap-1 hover:text-fg"
              >
                All {tutorials.length} tutorials as a playlist <ArrowUpRight aria-hidden="true" className="size-3" />
              </TrackedLink>
            </p>
          </div>

          <aside className="lg:col-span-4 lg:pt-24">
            <h2 className="label-caps text-fg-subtle">In the video</h2>
            <ol className="mt-4 space-y-4 border-t border-border-default pt-4">
              {t.steps.map((s, i) => (
                <li key={s.title} className="grid grid-cols-[2rem_minmax(0,1fr)]">
                  <span className="font-mono text-sm text-fg-subtle">{i + 1}</span>
                  <p className="text-[15px] leading-relaxed">
                    <span className="font-semibold">{s.title}.</span> <span className="text-fg-muted">{s.line}</span>
                  </p>
                </li>
              ))}
            </ol>
            <h2 className="label-caps mt-10 text-fg-subtle">{t.examples.length > 1 ? "Examples" : "Example"}</h2>
            <ul className="mt-4 space-y-3 border-t border-border-default pt-4">
              {t.examples.map((e) => (
                <li key={e} className="border-l-2 border-accent pl-3 text-[15px] leading-relaxed text-fg-muted">
                  {e}
                </li>
              ))}
            </ul>
            <p className="mt-10 text-[15px] leading-relaxed text-fg-muted">
              <TrackedLink href="/#install" event={{ name: "install-click", location: "tutorials" }} className={textLink}>
                Install {NAME}
              </TrackedLink>{" "}
              to try it, or read the{" "}
              <a href={links.workflowsDoc} className={textLink}>
                workflow docs
              </a>
              .
            </p>
          </aside>
        </div>

        <section aria-labelledby="next-title" className="mt-20 border-t border-border-default pt-10">
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <h2 id="next-title" className="display-tight text-2xl font-semibold">
              More tutorials
            </h2>
            <Link href={tutorialPath(next)} className="inline-flex items-center gap-1.5 text-[15px] font-medium hover:text-accent">
              Next: {next.workflow} <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
          </div>
          <div className="mt-8 grid grid-cols-2 gap-x-6 gap-y-8 lg:grid-cols-4">
            {related.map((o) => (
              <TutorialCard key={o.slug} tutorial={o} compact />
            ))}
          </div>
          <p className="mt-10 text-[15px]">
            <Link href="/tutorials" className={textLink}>
              All {tutorials.length} tutorials
            </Link>
          </p>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}

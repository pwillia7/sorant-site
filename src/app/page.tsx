import { ArrowUpRight, Cpu, Download, Star } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { preload } from "react-dom";
import { ClosingGlow } from "@/components/closing-glow/closing-glow";
import { CopyButton } from "@/components/copy-button";
import { DemoVideo } from "@/components/demo-video";
import { FaqList } from "@/components/faq";
import { HeroVideo } from "@/components/hero-video";
import { InstallTabs } from "@/components/install-tabs";
import { SectionHeading, SiteFooter, SiteHeader, textLink, TrackedLink } from "@/components/chrome";
import { ViewTracker } from "@/components/view-tracker";
import { TutorialCard } from "@/components/tutorial-card";
import { WorkflowIcon } from "@/components/workflow-icon";
import {
  app,
  demos,
  faqs,
  handles,
  hero,
  heroDemo,
  install,
  licenceNote,
  limits,
  links,
  NAME,
  requirements,
  requirementsNote,
  timings,
  trailer,
  workflows,
  type Demo,
} from "@/content/site";
import { structuredData } from "@/content/structured-data";
import {
  formatLength,
  PLAYLIST_URL,
  tutorialForWorkflow,
  tutorialPath,
  tutorials,
  tutorialsBySlug,
} from "@/content/tutorials";
import { formatReleaseDate, getLatestRelease, getStars } from "@/lib/github";
import type { ClickLocation } from "@/lib/track";

const buttonBase = "inline-flex h-12 items-center gap-2 rounded-md px-5 text-[15px] font-semibold transition-colors";
const installButton = `${buttonBase} bg-accent text-accent-fg hover:bg-accent-hover`;
const starButton = `${buttonBase} bg-fg text-bg hover:opacity-90`;
// The closing section is always near-black, in either theme.
const starButtonOnScreen = `${buttonBase} bg-screen-fg text-screen hover:opacity-90`;

// The homepage shows four; /tutorials has them all.
const FEATURED_TUTORIALS = ["character-swap", "voice-swap", "music-video", "text-to-video"];

function WorkflowTutorialLink({ slug }: { slug: string }) {
  const t = tutorialsBySlug.get(slug);
  if (!t) return null;
  return (
    <Link
      href={tutorialPath(t)}
      className="mt-1 inline-block font-mono text-xs text-fg-subtle underline decoration-border-strong underline-offset-4 hover:text-fg hover:decoration-accent"
    >
      Tutorial, {formatLength(t.seconds)}
    </Link>
  );
}

function PrimaryActions({
  stars,
  location,
  onScreen,
}: {
  stars: number | null;
  location: ClickLocation;
  onScreen?: boolean;
}) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <TrackedLink href="#install" event={{ name: "install-click", location }} className={installButton}>
        <Download aria-hidden="true" className="size-4" />
        Install
      </TrackedLink>
      <TrackedLink href={links.repo} event={{ name: "github-click", location }} className={onScreen ? starButtonOnScreen : starButton}>
        <Star aria-hidden="true" className="size-4" />
        Star on GitHub
        {stars !== null ? (
          <span className="ml-1 border-l border-current/30 pl-2.5 font-mono text-sm tabular-nums">
            {stars.toLocaleString("en-US")}
            <span className="sr-only"> stars</span>
          </span>
        ) : null}
      </TrackedLink>
    </div>
  );
}

function DemoCard({ demo, wide }: { demo: Demo; wide?: boolean }) {
  return (
    <figure className={wide ? "lg:col-span-2" : undefined}>
      <div className="overflow-hidden rounded-sm bg-screen">
        <DemoVideo demo={demo} />
      </div>
      <figcaption className="mt-4">
        <p className="label-caps text-fg-subtle">{demo.workflow}</p>
        <h3 className="display-tight mt-1 text-xl font-semibold">{demo.title}</h3>
        <p className="mt-2 max-w-[62ch] text-[15px] leading-relaxed text-fg-muted">{demo.summary}</p>
        {demo.prompt ? (
          <blockquote className="mt-3 max-w-[62ch] border-l-2 border-accent pl-3 text-[15px] leading-relaxed text-fg">
            <span className="sr-only">The prompt: </span>“{demo.prompt}”
          </blockquote>
        ) : null}
        {demo.beforeAfter ? (
          <div className="mt-4 grid max-w-2xl grid-cols-2 gap-2">
            {[
              { label: "Original", still: demo.beforeAfter.before },
              { label: NAME, still: demo.beforeAfter.after },
            ].map(({ label, still }) => (
              <div key={label}>
                <Image
                  src={still.src}
                  alt={still.alt}
                  width={800}
                  height={334}
                  sizes="(min-width: 1024px) 336px, 50vw"
                  className="h-auto w-full rounded-sm"
                />
                <p className="mt-1.5 font-mono text-xs text-fg-subtle">{label}</p>
              </div>
            ))}
          </div>
        ) : (
          <p className="mt-2 font-mono text-xs text-fg-subtle">{demo.detail}</p>
        )}
      </figcaption>
    </figure>
  );
}

function CodeBlock({
  code,
  copyLabel,
  what,
}: {
  code: string;
  copyLabel: string;
  what: "clone" | "agent-prompt" | "local-commands";
}) {
  return (
    <div className="mt-3 flex flex-col-reverse gap-3 rounded-md border border-border-default bg-surface p-3 sm:flex-row sm:items-start">
      <pre className="min-w-0 flex-1 overflow-x-auto whitespace-pre-wrap break-words font-mono text-[13px] leading-relaxed text-fg">
        <code>{code}</code>
      </pre>
      <CopyButton text={code} label={copyLabel} what={what} />
    </div>
  );
}

export default async function Home() {
  // The hero poster is the largest thing on a phone's first screen; without
  // this the browser finds it only when it reaches the video tag.
  preload(heroDemo.poster, { as: "image", fetchPriority: "high" });
  const [stars, release] = await Promise.all([getStars(), getLatestRelease()]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData(release)).replace(/</g, "\\u003c"),
        }}
      />

      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-raised focus:px-4 focus:py-2"
      >
        Skip to content
      </a>

      <SiteHeader stars={stars} home />

      <main id="main">
        <section aria-labelledby="hero-title" className="mx-auto max-w-7xl px-5 pb-20 pt-12 sm:px-8 lg:pt-20">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5 lg:pt-6">
              <h1 id="hero-title" className="display-condensed text-[clamp(3.5rem,9vw,6.75rem)] font-extrabold">
                {hero.headline}
              </h1>
              <p className="mt-6 max-w-[34rem] text-lg leading-relaxed text-fg-muted sm:text-xl">{hero.lead}</p>
              <div className="mt-8">
                <PrimaryActions stars={stars} location="hero" />
              </div>
              <p className="mt-6 flex max-w-[34rem] gap-3 border-t border-border-default pt-5 text-sm leading-relaxed text-fg-muted">
                <Cpu aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-fg-subtle" />
                <span>
                  {hero.qualifier}{" "}
                  <TrackedLink
                    href="#requirements"
                    event={{ name: "requirements-click", location: "hero" }}
                    className={textLink}
                  >
                    Requirements
                  </TrackedLink>
                </span>
              </p>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-md border border-border-default bg-surface p-3 sm:p-4">
                <div className="flex items-baseline justify-between gap-4 px-1 pb-3">
                  <div>
                    <p className="label-caps text-fg-muted">{heroDemo.workflow}</p>
                    <p className="text-sm text-fg-subtle">Finished.</p>
                  </div>
                  <p className="font-mono text-xs text-fg-subtle">made with {NAME}</p>
                </div>
                <HeroVideo demo={heroDemo} />
                <div className="px-1 pt-4">
                  <h2 className="display-tight text-lg font-semibold">{heroDemo.title}</h2>
                  <p className="mt-1 text-[15px] leading-relaxed text-fg-muted">{heroDemo.summary}</p>
                  <p className="mt-2 font-mono text-xs leading-relaxed text-fg-subtle">{heroDemo.detail}</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="demos" aria-labelledby="demos-title" className="border-t border-border-default">
          <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
            <SectionHeading id="demos" title="More from the same 3090" />
            <div className="mt-12 grid gap-x-8 gap-y-14 lg:grid-cols-2">
              {demos.map((demo, i) => (
                <DemoCard key={demo.id} demo={demo} wide={i === 0} />
              ))}
              <div>
                <TrackedLink
                  href={trailer.href}
                  event={{ name: "trailer-click", location: "demos" }}
                  className="group block"
                >
                  <div className="overflow-hidden rounded-sm bg-screen">
                    <Image
                      src={trailer.thumbnail}
                      alt={trailer.alt}
                      width={trailer.width}
                      height={trailer.height}
                      sizes="(min-width: 1024px) 592px, 100vw"
                      className="h-auto w-full transition-opacity group-hover:opacity-90"
                    />
                  </div>
                  <div className="mt-4">
                    <p className="label-caps text-fg-subtle">{trailer.label}</p>
                    <h3 className="display-tight mt-1 text-xl font-semibold group-hover:underline group-hover:decoration-accent group-hover:underline-offset-4">
                      {trailer.title}
                    </h3>
                    <p className="mt-2 font-mono text-xs text-fg-subtle">YouTube</p>
                  </div>
                </TrackedLink>
              </div>
            </div>
            <p className="mt-12 text-[15px] text-fg-muted">
              <TrackedLink href="#install" event={{ name: "install-click", location: "demos" }} className={textLink}>
                Install it
              </TrackedLink>
            </p>
          </div>
        </section>

        <section id="tutorials" aria-labelledby="tutorials-title" className="border-t border-border-default">
          <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
            <SectionHeading id="tutorials" title="Learn a workflow in a minute">
              {tutorials.length} short tutorials, one per workflow: what to attach, what to write, and what comes out.
            </SectionHeading>
            <div className="mt-10 grid grid-cols-2 gap-x-6 gap-y-8 lg:grid-cols-4">
              {FEATURED_TUTORIALS.map((slug) => {
                const t = tutorialsBySlug.get(slug);
                return t ? <TutorialCard key={slug} tutorial={t} compact /> : null;
              })}
            </div>
            <p className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-[15px] text-fg-muted">
              <TrackedLink href="/tutorials" event={{ name: "tutorials-click", location: "tutorials" }} className={textLink}>
                All {tutorials.length} tutorials
              </TrackedLink>
              <TrackedLink href={PLAYLIST_URL} event={{ name: "playlist-click", location: "demos" }} className={textLink}>
                The YouTube playlist
              </TrackedLink>
            </p>
          </div>
        </section>

        <section id="app" aria-labelledby="app-title" className="border-t border-border-default">
          <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
            <SectionHeading id="app" title={app.title} />
            <figure className="mt-10">
              <Image
                src={app.screenshot.jpg}
                alt={app.screenshot.alt}
                width={app.screenshot.width}
                height={app.screenshot.height}
                sizes="(min-width: 1280px) 1216px, 100vw"
                className="h-auto w-full rounded-md border border-border-default"
              />
              <figcaption className="mt-4 flex flex-col gap-2 text-[15px] text-fg-muted md:flex-row md:items-baseline md:justify-between">
                <span>{app.caption}</span>
                <span className="font-mono text-xs text-fg-subtle">{app.path.join(" → ")}</span>
              </figcaption>
            </figure>

            <div className="mt-16 grid grid-cols-1 gap-12 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <h3 className="display-tight text-2xl font-semibold">{handles.title}</h3>
                <p className="mt-2 text-[15px] text-fg-muted">{handles.intro}</p>
                <dl className="mt-6 space-y-5">
                  {handles.items.map((item) => (
                    <div key={item.title}>
                      <dt className="font-semibold">{item.title}</dt>
                      <dd className="mt-1 text-[15px] leading-relaxed text-fg-muted">{item.body}</dd>
                    </div>
                  ))}
                </dl>
              </div>
              <div className="lg:col-span-7">
                <h3 className="label-caps text-fg-subtle">Workflows</h3>
                <ul className="mt-3 grid border-t border-border-default sm:grid-cols-2 sm:gap-x-8">
                  {workflows.map((w) => (
                    <li key={w.name} className="flex gap-3 border-b border-border-default py-3">
                      <WorkflowIcon name={w.icon} className="mt-0.5 size-[18px] shrink-0 text-accent" />
                      <span className="text-[15px] leading-snug">
                        <span className="font-semibold">{w.name}</span>
                        <span className="block text-fg-muted">{w.does}</span>
                        {tutorialForWorkflow[w.name] ? (
                          <WorkflowTutorialLink slug={tutorialForWorkflow[w.name]} />
                        ) : null}
                      </span>
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-sm text-fg-muted">
                  Details in the{" "}
                  <a href={links.workflowsDoc} className={textLink}>
                    workflow docs
                  </a>
                  .
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="requirements" aria-labelledby="requirements-title" className="border-t border-border-default bg-surface">
          <ViewTracker event={{ name: "requirements-view" }}>
            <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
              <SectionHeading id="requirements" title="What you need" />
              <table className="mt-10 w-full text-left">
                <caption className="sr-only">Minimum and recommended hardware</caption>
                <thead>
                  <tr className="border-b border-border-strong">
                    <th scope="col" className="label-caps py-2 pr-4 font-semibold text-fg-subtle">
                      <span className="sr-only">Component</span>
                    </th>
                    <th scope="col" className="label-caps py-2 pr-4 font-semibold text-fg-subtle">Minimum</th>
                    <th scope="col" className="label-caps py-2 pr-4 font-semibold text-fg-subtle">Recommended</th>
                    <th scope="col" className="label-caps hidden py-2 font-semibold text-fg-subtle md:table-cell">Notes</th>
                  </tr>
                </thead>
                <tbody>
                  {requirements.map((r) => (
                    <tr key={r.label} className="border-b border-border-default align-top">
                      <th scope="row" className="label-caps py-4 pr-4 pt-5 font-semibold text-fg-subtle">{r.label}</th>
                      <td className="display-tight py-4 pr-4 text-lg font-semibold sm:text-xl">{r.minimum}</td>
                      <td className="display-tight py-4 pr-4 text-lg font-semibold text-accent sm:text-xl">{r.recommended}</td>
                      <td className="hidden py-4 text-[15px] leading-relaxed text-fg-muted md:table-cell">{r.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <ul className="mt-4 space-y-2 text-[15px] leading-relaxed text-fg-muted md:hidden">
                {requirements.map((r) => (
                  <li key={r.label}>
                    <span className="font-semibold text-fg">{r.label}:</span> {r.note}
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-[15px] text-fg-muted">{requirementsNote}</p>

              <div className="mt-12 grid gap-10 lg:grid-cols-2">
                <table className="w-full text-left text-[15px]">
                  <caption className="mb-3 text-left font-semibold text-fg">How long a run takes</caption>
                  <tbody>
                    {timings.map((t) => (
                      <tr key={t.what} className="border-b border-border-default">
                        <th scope="row" className="py-3 pr-4 font-normal text-fg-muted">{t.what}</th>
                        <td className="py-3 font-mono text-sm text-fg">{t.time}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <div className="text-[15px] leading-relaxed text-fg-muted">
                  <p>
                    {licenceNote}{" "}
                    <a href={links.licenceSection} className={textLink}>
                      Read the licences
                    </a>
                    .
                  </p>
                  <p className="mt-6">
                    <TrackedLink
                      href="#install"
                      event={{ name: "install-click", location: "requirements" }}
                      className={textLink}
                    >
                      Got the hardware? Install it
                    </TrackedLink>
                    , or check your card in the{" "}
                    <TrackedLink
                      href={links.vram}
                      event={{ name: "requirements-click", location: "requirements" }}
                      className={textLink}
                    >
                      VRAM guide
                    </TrackedLink>
                    .
                  </p>
                </div>
              </div>
            </div>
          </ViewTracker>
        </section>

        <section id="install" aria-labelledby="install-title" className="border-t border-border-default">
          <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-5 py-20 sm:px-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <SectionHeading id="install" title="Install">
                {install.intro}
              </SectionHeading>
              <p className="mt-6 text-[15px] text-fg-muted">
                <TrackedLink href={links.quickStart} event={{ name: "install-click", location: "install" }} className={textLink}>
                  Full instructions
                </TrackedLink>
              </p>
            </div>
            <div className="lg:col-span-8">
              <InstallTabs
                agent={
                  <ol className="space-y-8">
                    {install.agentSteps.map((step, i) => (
                      <li key={step} className="grid grid-cols-[2rem_minmax(0,1fr)]">
                        <span className="font-mono text-sm text-fg-subtle">{i + 1}</span>
                        <div>
                          <p className="text-[15px] leading-relaxed">{step}</p>
                          {i === 0 ? <CodeBlock code={install.clone} copyLabel="Copy" what="clone" /> : null}
                          {i === 1 ? (
                            <CodeBlock code={install.agentPrompt} copyLabel="Copy prompt" what="agent-prompt" />
                          ) : null}
                        </div>
                      </li>
                    ))}
                  </ol>
                }
                hand={
                  <div>
                    <ol className="space-y-4">
                      {install.handSteps.map((step, i) => (
                        <li key={step.title} className="grid grid-cols-[2rem_minmax(0,1fr)]">
                          <span className="font-mono text-sm text-fg-subtle">{i + 1}</span>
                          <p className="text-[15px] leading-relaxed">
                            <a href={step.href} className={textLink}>
                              {step.title}
                            </a>
                            <span className="text-fg-muted">: {step.body}</span>
                          </p>
                        </li>
                      ))}
                    </ol>
                    <CodeBlock code={install.localCommands} copyLabel="Copy" what="local-commands" />
                  </div>
                }
              />
            </div>
          </div>
        </section>

        <section id="faq" aria-labelledby="faq-title" className="border-t border-border-default">
          <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-5 py-20 sm:px-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <SectionHeading id="faq" title="Questions" />
              <h3 className="mt-10 font-semibold">Known limits</h3>
              <ul className="mt-3 space-y-2 text-[15px] leading-relaxed text-fg-muted">
                {limits.map((l) => (
                  <li key={l} className="flex gap-3">
                    <span aria-hidden="true" className="mt-2.5 h-px w-3 shrink-0 bg-fg-subtle" />
                    {l}
                  </li>
                ))}
              </ul>
            </div>
            <div className="lg:col-span-8">
              <FaqList items={faqs} />
            </div>
          </div>
        </section>

        <section
          aria-labelledby="cta-title"
          className="closing-fallback relative overflow-hidden border-t border-border-default bg-screen text-screen-fg"
        >
          <ClosingGlow />
          <div className="relative mx-auto max-w-7xl px-5 py-20 sm:px-8">
            <h2 id="cta-title" className="display-condensed max-w-3xl text-[clamp(2.5rem,6vw,4.5rem)] font-extrabold">
              Got the card? Make something.
            </h2>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
              <PrimaryActions stars={stars} location="closing" onScreen />
              <TrackedLink
                href={links.discord}
                event={{ name: "discord-click", location: "closing" }}
                className="inline-flex items-center gap-1.5 text-[15px] font-medium text-screen-fg underline decoration-white/30 underline-offset-4 hover:decoration-white"
              >
                Show us on Discord
                <ArrowUpRight aria-hidden="true" className="size-4" />
              </TrackedLink>
            </div>
            {release ? (
              <p className="mt-8 font-mono text-xs text-screen-muted">
                Latest release{" "}
                <TrackedLink
                  href={release.url}
                  event={{ name: "release-click", location: "closing" }}
                  className="text-screen-fg underline underline-offset-4"
                >
                  {release.tag}
                </TrackedLink>
                , {formatReleaseDate(release.publishedAt)}
              </p>
            ) : null}
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}

import { ArrowUpRight, Cpu, Star } from "lucide-react";
import type { ReactNode } from "react";
import { CopyButton } from "@/components/copy-button";
import { DemoVideo } from "@/components/demo-video";
import { FaqList } from "@/components/faq";
import { HeroVideo } from "@/components/hero-video";
import { InstallTabs } from "@/components/install-tabs";
import { SorantMark } from "@/components/sorant-mark";
import { WorkflowIcon } from "@/components/workflow-icon";
import {
  architecture,
  demos,
  extras,
  faqs,
  hero,
  heroDemo,
  install,
  licenceNote,
  limits,
  links,
  NAME,
  requirements,
  timings,
  workflowGroups,
  type Demo,
} from "@/content/site";
import { structuredData } from "@/content/structured-data";
import { formatReleaseDate, getRepoStats, type RepoStats } from "@/lib/github";
import { eventName } from "@/lib/track";

const nav = [
  { href: "#demos", label: "Demos" },
  { href: "#requirements", label: "Requirements" },
  { href: "#install", label: "Install" },
  { href: "#faq", label: "FAQ" },
];

function External({
  href,
  event,
  location,
  className,
  children,
}: {
  href: string;
  event?: string;
  location?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      className={className}
      data-goatcounter-click={event ? eventName(event, location ? { location } : undefined) : undefined}
    >
      {children}
    </a>
  );
}

const primaryButton =
  "inline-flex h-12 items-center gap-2 rounded-md bg-accent px-5 text-[15px] font-semibold text-accent-fg transition-colors hover:bg-accent-hover";
const secondaryButton =
  "inline-flex h-12 items-center gap-2 rounded-md border border-border-strong px-5 text-[15px] font-medium text-fg transition-colors hover:bg-surface-hover";
const textLink =
  "font-medium text-fg underline decoration-border-strong underline-offset-4 transition-colors hover:decoration-accent";

function StarButton({ stats, location }: { stats: RepoStats | null; location: string }) {
  return (
    <External href={links.repo} event="github-click" location={location} className={primaryButton}>
      <Star aria-hidden="true" className="size-4" />
      Star on GitHub
      {stats ? (
        <span className="ml-1 border-l border-accent-fg/30 pl-2.5 font-mono text-sm tabular-nums">
          {stats.stars.toLocaleString("en-US")}
          <span className="sr-only"> stars</span>
        </span>
      ) : null}
    </External>
  );
}

function SectionHeading({ id, title, children }: { id: string; title: string; children?: ReactNode }) {
  return (
    <div className="max-w-2xl">
      <h2 id={`${id}-title`} className="display-condensed text-[clamp(2.25rem,5vw,3.5rem)] font-bold">
        {title}
      </h2>
      {children ? <p className="mt-4 text-lg leading-relaxed text-fg-muted">{children}</p> : null}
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
        <p className="mt-2 font-mono text-xs text-fg-subtle">{demo.detail}</p>
      </figcaption>
    </figure>
  );
}

function CodeBlock({ code, copyLabel, event }: { code: string; copyLabel: string; event: string }) {
  return (
    <div className="mt-3 flex flex-col-reverse gap-3 rounded-md border border-border-default bg-surface p-3 sm:flex-row sm:items-start">
      <pre className="min-w-0 flex-1 overflow-x-auto whitespace-pre-wrap break-words font-mono text-[13px] leading-relaxed text-fg">
        <code>{code}</code>
      </pre>
      <CopyButton text={code} label={copyLabel} event={event} />
    </div>
  );
}

export default async function Home() {
  const stats = await getRepoStats();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData(stats)).replace(/</g, "\\u003c"),
        }}
      />

      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-raised focus:px-4 focus:py-2"
      >
        Skip to content
      </a>

      <header className="sticky top-0 z-40 border-b border-border-default bg-bg/85 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-7xl items-center gap-6 px-5 sm:px-8">
          <a href="#main" className="flex items-center gap-2 text-[17px] font-semibold" aria-label={`${NAME}, top of page`}>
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
          <External
            href={links.repo}
            event="github-click"
            location="header"
            className="ml-auto inline-flex h-9 items-center gap-2 rounded-md border border-border-default bg-surface px-3 text-sm font-medium transition-colors hover:bg-surface-hover md:ml-0"
          >
            <Star aria-hidden="true" className="size-3.5" />
            GitHub
            {stats ? (
              <span className="font-mono text-xs tabular-nums text-fg-muted">
                {stats.stars.toLocaleString("en-US")}
                <span className="sr-only"> stars</span>
              </span>
            ) : null}
          </External>
        </div>
      </header>

      <main id="main">
        {/* Hero */}
        <section aria-labelledby="hero-title" className="mx-auto max-w-7xl px-5 pb-20 pt-12 sm:px-8 lg:pt-20">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5 lg:pt-6">
              <h1 id="hero-title" className="display-condensed text-[clamp(3.5rem,9vw,6.75rem)] font-extrabold">
                {hero.headline}
              </h1>
              <p className="mt-6 max-w-[34rem] text-lg leading-relaxed text-fg-muted sm:text-xl">{hero.lead}</p>
              <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-1 text-sm font-medium text-fg">
                {hero.facts.map((fact) => (
                  <li key={fact} className="flex items-center gap-2">
                    <span aria-hidden="true" className="size-1.5 rounded-full bg-accent" />
                    {fact}
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <StarButton stats={stats} location="hero" />
                <External href={links.quickStart} event="install-click" location="hero" className={secondaryButton}>
                  Install guide
                </External>
              </div>
              <p className="mt-6 flex max-w-[34rem] gap-3 border-t border-border-default pt-5 text-sm leading-relaxed text-fg-muted">
                <Cpu aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-fg-subtle" />
                <span>
                  {hero.qualifier}{" "}
                  <a href="#requirements" className={textLink} data-goatcounter-click="requirements-click-hero">
                    Check the requirements
                  </a>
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
                <div className="rounded-sm bg-screen p-2 pb-3 sm:p-3">
                  <HeroVideo demo={heroDemo} />
                </div>
                <div aria-hidden="true" className="sweep mt-3 h-0.5 rounded-full bg-accent" />
                <div className="px-1 pt-3">
                  <h2 className="display-tight text-lg font-semibold">{heroDemo.title}</h2>
                  <p className="mt-1 text-[15px] leading-relaxed text-fg-muted">{heroDemo.summary}</p>
                  <p className="mt-2 font-mono text-xs leading-relaxed text-fg-subtle">{heroDemo.detail}</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Demos */}
        <section id="demos" aria-labelledby="demos-title" className="border-t border-border-default">
          <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
            <SectionHeading id="demos" title="More from the same RTX 3090">
              Unedited output from {NAME}, with the sound it was made with. Each clip loads only when you press play.
            </SectionHeading>
            <div className="mt-12 grid gap-x-8 gap-y-14 lg:grid-cols-2">
              {demos.map((demo, i) => (
                <DemoCard key={demo.id} demo={demo} wide={i === 0} />
              ))}
            </div>
            <p className="mt-12 text-[15px] text-fg-muted">
              Every workflow in 90 seconds:{" "}
              <External href={links.trailer} event="trailer-click" location="demos" className={textLink}>
                watch the trailer on YouTube
              </External>
              .
            </p>
          </div>
        </section>

        {/* Workflows */}
        <section id="workflows" aria-labelledby="workflows-title" className="border-t border-border-default">
          <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-5 py-20 sm:px-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <div className="lg:sticky lg:top-24">
                <SectionHeading id="workflows" title="Video, music and pictures in one place">
                  Video on MiniMax H3, pictures on H3 Image, songs on Music 3, upscaling on RTX Video or SeedVR2.
                  Every result can be replayed, downloaded, rerun, or handed to another workflow.
                </SectionHeading>
              </div>
            </div>
            <div className="lg:col-span-8">
              {workflowGroups.map((group) => (
                <div key={group.title} className="mb-10 last:mb-0">
                  <h3 className="label-caps text-fg-subtle">{group.title}</h3>
                  <ul className="mt-3 border-t border-border-default">
                    {group.items.map((w) => (
                      <li key={w.name} className="grid grid-cols-[1.75rem_1fr] gap-x-3 border-b border-border-default py-4 sm:grid-cols-[1.75rem_12rem_1fr]">
                        <WorkflowIcon name={w.icon} className="mt-0.5 size-[18px] text-accent" />
                        <span className="font-semibold">{w.name}</span>
                        <span className="col-start-2 mt-1 text-[15px] leading-relaxed text-fg-muted sm:col-start-3 sm:mt-0">
                          {w.does}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
              <div className="mt-14 grid gap-8 sm:grid-cols-3">
                {extras.map((e) => (
                  <div key={e.title}>
                    <h3 className="font-semibold">{e.title}</h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-fg-muted">{e.body}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Architecture */}
        <section id="how-it-works" aria-labelledby="how-it-works-title" className="border-t border-border-default">
          <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
            <SectionHeading id="how-it-works" title={architecture.title}>
              {architecture.body}
            </SectionHeading>
            <ol className="mt-12 grid gap-px overflow-hidden rounded-md border border-border-default bg-border-default sm:grid-cols-2 lg:grid-cols-4">
              {architecture.steps.map((step, i) => (
                <li key={step.name} className={i === 3 ? "bg-screen p-5 text-screen-fg" : "bg-surface p-5"}>
                  <p className={`font-mono text-xs ${i === 3 ? "text-screen-muted" : "text-fg-subtle"}`}>
                    {i + 1}
                  </p>
                  <p className="display-tight mt-3 text-xl font-semibold">{step.name}</p>
                  <p className={`mt-1 text-[15px] leading-relaxed ${i === 3 ? "text-screen-muted" : "text-fg-muted"}`}>
                    {step.note}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Requirements */}
        <section id="requirements" aria-labelledby="requirements-title" className="border-t border-border-default bg-surface">
          <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
            <SectionHeading id="requirements" title="What you need">
              Local video is heavy. Check your machine before you install: this is what it takes, measured on an RTX 3090
              with 64 GB of RAM.
            </SectionHeading>
            <dl className="mt-12 border-t border-border-strong">
              {requirements.map((r) => (
                <div key={r.label} className="grid gap-x-8 gap-y-1 border-b border-border-default py-5 md:grid-cols-[10rem_16rem_1fr]">
                  <dt className="label-caps pt-1 text-fg-subtle">{r.label}</dt>
                  <dd className="display-tight text-xl font-semibold">{r.value}</dd>
                  <dd className="text-[15px] leading-relaxed text-fg-muted">{r.note}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-14 grid gap-10 lg:grid-cols-2">
              <div>
                <h3 className="display-tight text-2xl font-semibold">How long a run takes</h3>
                <table className="mt-4 w-full text-left text-[15px]">
                  <caption className="sr-only">Typical run times</caption>
                  <thead>
                    <tr className="border-b border-border-strong text-fg-subtle">
                      <th scope="col" className="label-caps py-2 pr-4 font-semibold">Run</th>
                      <th scope="col" className="label-caps py-2 font-semibold">Time</th>
                    </tr>
                  </thead>
                  <tbody>
                    {timings.map((t) => (
                      <tr key={t.what} className="border-b border-border-default">
                        <td className="py-3 pr-4 text-fg-muted">{t.what}</td>
                        <td className="py-3 font-mono text-sm text-fg">{t.time}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <p className="mt-4 text-sm text-fg-muted">
                  More on cards and sizes in the{" "}
                  <External href={links.vram} event="requirements-click" location="vram-guide" className={textLink}>
                    VRAM guide
                  </External>
                  .
                </p>
              </div>
              <div className="self-start rounded-md border border-border-default border-l-warning bg-bg p-6 [border-left-width:3px]">
                <h3 className="display-tight text-2xl font-semibold">{licenceNote.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-fg-muted">{licenceNote.body}</p>
                <p className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm">
                  <External href={links.h3Licence} className={textLink}>MiniMax H3 licence</External>
                  <External href={links.h3ImageLicence} className={textLink}>H3 Image licence</External>
                  <External href={links.music3Licence} className={textLink}>Music 3 licence</External>
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Install */}
        <section id="install" aria-labelledby="install-title" className="border-t border-border-default">
          <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-5 py-20 sm:px-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <SectionHeading id="install" title="Install">
                Most of the setup happens on your ComfyUI machine: node packs, model downloads, a password. A coding agent
                can do it for you and check each step.
              </SectionHeading>
              <p className="mt-6 text-[15px] text-fg-muted">
                <External href={links.quickStart} event="install-click" location="install" className={textLink}>
                  Full instructions in the README
                </External>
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
                          {i === 0 ? <CodeBlock code={install.clone} copyLabel="Copy" event="clone" /> : null}
                          {i === 1 ? (
                            <CodeBlock code={install.agentPrompt} copyLabel="Copy prompt" event="agent-prompt" />
                          ) : null}
                        </div>
                      </li>
                    ))}
                  </ol>
                }
                hand={
                  <div>
                    <ol className="space-y-5">
                      {install.handSteps.map((step, i) => (
                        <li key={step.title} className="grid grid-cols-[2rem_minmax(0,1fr)]">
                          <span className="font-mono text-sm text-fg-subtle">{i + 1}</span>
                          <p className="text-[15px] leading-relaxed">
                            <External href={step.href} event="install-click" location={`by-hand-${i + 1}`} className={textLink}>
                              {step.title}
                            </External>
                            <span className="text-fg-muted">: {step.body}</span>
                          </p>
                        </li>
                      ))}
                    </ol>
                    <CodeBlock code={install.localCommands} copyLabel="Copy" event="local-commands" />
                  </div>
                }
              />
            </div>
          </div>
        </section>

        {/* FAQ */}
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

        {/* Closing call to action */}
        <section aria-labelledby="cta-title" className="border-t border-border-default bg-screen text-screen-fg">
          <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
            <h2 id="cta-title" className="display-condensed max-w-3xl text-[clamp(2.5rem,6vw,4.5rem)] font-extrabold">
              Got the card? Make something.
            </h2>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-screen-muted">
              A star helps other ComfyUI users find the project. The Discord is where to show what you made, ask for help
              and say what broke.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <StarButton stats={stats} location="footer-cta" />
              <External
                href={links.discord}
                event="discord-click"
                location="footer-cta"
                className="inline-flex h-12 items-center gap-2 rounded-md border border-white/25 px-5 text-[15px] font-medium text-screen-fg transition-colors hover:bg-white/10"
              >
                Join the Discord
                <ArrowUpRight aria-hidden="true" className="size-4" />
              </External>
            </div>
            {stats?.release ? (
              <p className="mt-8 font-mono text-xs text-screen-muted">
                Latest release{" "}
                <External href={stats.release.url} event="release-click" location="footer-cta" className="text-screen-fg underline underline-offset-4">
                  {stats.release.tag}
                </External>
                , {formatReleaseDate(stats.release.publishedAt)}
              </p>
            ) : null}
          </div>
        </section>
      </main>

      <footer className="border-t border-border-default">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 py-10 text-sm text-fg-muted sm:px-8 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-2">
            <SorantMark className="size-5 text-fg" />
            <span>{NAME} is MIT licensed. Not affiliated with OpenAI, MiniMax or ComfyUI.</span>
          </div>
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            <li><External href={links.repo} event="github-click" location="footer" className="hover:text-fg">GitHub</External></li>
            <li><External href={links.discord} event="discord-click" location="footer" className="hover:text-fg">Discord</External></li>
            <li><External href={links.releases} className="hover:text-fg">Releases</External></li>
            <li><External href={links.setupGuide} event="install-click" location="footer" className="hover:text-fg">Setup guide</External></li>
            <li><a href="/index.md" className="hover:text-fg">Markdown</a></li>
            <li><a href="/llms.txt" className="hover:text-fg">llms.txt</a></li>
          </ul>
        </div>
      </footer>
    </>
  );
}

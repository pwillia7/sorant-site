import { formatReleaseDate, type Release } from "@/lib/github";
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
  meta,
  NAME,
  requirements,
  requirementsNote,
  SITE_URL,
  timings,
  trailer,
  workflows,
  type Demo,
} from "./site";
import { formatLength, PLAYLIST_URL, tutorialPath, tutorials } from "./tutorials";

const demoBlock = (d: Demo) =>
  [
    `### ${d.title} (${d.workflow})`,
    "",
    d.summary,
    d.prompt ? `\nPrompt: "${d.prompt}"` : null,
    d.beforeAfter ? `\nBefore and after, same frame: ${SITE_URL}${d.beforeAfter.before.src} and ${SITE_URL}${d.beforeAfter.after.src}` : null,
    "",
    `- ${d.detail}`,
    `- Video: ${SITE_URL}${d.src} (${d.seconds} s, captions ${SITE_URL}${d.captions})`,
  ]
    .filter((line) => line !== null)
    .join("\n");

export function buildMarkdown(stars: number | null, release: Release | null): string {
  const repoLine = [
    `GitHub: ${links.repo}`,
    stars !== null ? `${stars} stars` : null,
    release ? `latest release [${release.tag}](${release.url}), ${formatReleaseDate(release.publishedAt)}` : null,
  ]
    .filter(Boolean)
    .join(", ");

  return `# ${NAME}: ${hero.headline}

> ${meta.description}

${hero.lead}

${hero.qualifier}

- Install: ${SITE_URL}/#install (full instructions: ${links.quickStart})
- ${repoLine}
- Discord: ${links.discord}

## Demo

${demoBlock(heroDemo)}

## More from the same 3090

${demos.map(demoBlock).join("\n\n")}

${trailer.title}: ${trailer.href}

## Tutorials

One short video per workflow (playlist: ${PLAYLIST_URL}).

${tutorials.map((t) => `- [${t.workflow}](${SITE_URL}${tutorialPath(t)}) (${formatLength(t.seconds)}): ${t.summary}`).join("\n")}

## ${app.title}

![${app.screenshot.alt}](${SITE_URL}${app.screenshot.jpg})

${app.caption}

How it runs: ${app.path.join(" → ")}.

### ${handles.title}

${handles.intro}

${handles.items.map((i) => `- **${i.title}.** ${i.body}`).join("\n")}

### Workflows

${workflows.map((w) => `- **${w.name}**: ${w.does}`).join("\n")}

Details: ${links.workflowsDoc}

## What you need

| | Minimum | Recommended | Notes |
| --- | --- | --- | --- |
${requirements.map((r) => `| ${r.label} | ${r.minimum} | ${r.recommended} | ${r.note} |`).join("\n")}

${requirementsNote}

| How long a run takes | |
| --- | --- |
${timings.map((t) => `| ${t.what} | ${t.time} |`).join("\n")}

${licenceNote} Licences: ${links.licenceSection}. VRAM guide: ${links.vram}

## Install

${install.intro}

### With a coding agent

${install.agentSteps.map((s, i) => `${i + 1}. ${s}`).join("\n")}

\`\`\`bash
${install.clone}
\`\`\`

\`\`\`text
${install.agentPrompt}
\`\`\`

### By hand

${install.handSteps.map((s, i) => `${i + 1}. [${s.title}](${s.href}): ${s.body}`).join("\n")}

\`\`\`bash
${install.localCommands}
\`\`\`

## Known limits

${limits.map((l) => `- ${l}`).join("\n")}

## Questions

${faqs.map((f) => `### ${f.q}\n\n${f.a}${f.link ? ` [${f.link.label}](${f.link.href})` : ""}`).join("\n\n")}
`;
}

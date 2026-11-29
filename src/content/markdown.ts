import { formatReleaseDate, type RepoStats } from "@/lib/github";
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
  meta,
  models,
  NAME,
  requirements,
  SITE_URL,
  timings,
  workflowGroups,
  type Demo,
} from "./site";

const demoBlock = (d: Demo) =>
  [
    `### ${d.title} (${d.workflow})`,
    "",
    d.summary,
    "",
    `- ${d.detail}`,
    d.prompt ? `- Prompt: "${d.prompt}"` : null,
    `- Video: ${SITE_URL}${d.src} (${d.seconds} s, ${d.width}×${d.height}, captions: ${SITE_URL}${d.captions})`,
  ]
    .filter((line) => line !== null)
    .join("\n");

export function buildMarkdown(stats: RepoStats | null): string {
  const release = stats?.release
    ? `Latest release: [${stats.release.tag}](${stats.release.url}), ${formatReleaseDate(stats.release.publishedAt)}.`
    : `Releases: ${links.releases}`;

  return `# ${NAME}: ${hero.headline}

> ${meta.description}

${hero.lead}

- ${hero.facts.join("\n- ")}
- Repository: ${links.repo} (MIT)
- ${release}
- Community: [Discord](${links.discord})

**Who it is for:** people who run ComfyUI, or can install it, on an NVIDIA GPU. ${hero.qualifier}

## Demo

${demoBlock(heroDemo)}

## More output

All made with ${NAME} on one RTX 3090.

${demos.map(demoBlock).join("\n\n")}

Trailer, a 90-second tour of every workflow: ${links.trailer}

## What it does

${workflowGroups
  .map(
    (g) =>
      `### ${g.title}\n\n${g.items.map((w) => `- **${w.name}**: ${w.does}`).join("\n")}`,
  )
  .join("\n\n")}

${extras.map((e) => `- **${e.title}.** ${e.body}`).join("\n")}

Models: ${models.join("; ")}.

## ${architecture.title}

${architecture.steps.map((s, i) => `${i + 1}. **${s.name}**: ${s.note}`).join("\n")}

${architecture.body}

## What you need

Check this before installing. Full details: ${links.vram}

| | Requirement | Notes |
| --- | --- | --- |
${requirements.map((r) => `| ${r.label} | ${r.value} | ${r.note} |`).join("\n")}

### How long it takes

| Run | Time |
| --- | --- |
${timings.map((t) => `| ${t.what} | ${t.time} |`).join("\n")}

### ${licenceNote.title}

${licenceNote.body} MiniMax H3: ${links.h3Licence}. H3 Image: ${links.h3ImageLicence}. Music 3: ${links.music3Licence}.

## Install

Full instructions: ${links.quickStart}

### With a coding agent (recommended)

${install.agentSteps.map((s, i) => `${i + 1}. ${s}`).join("\n")}

\`\`\`bash
${install.clone}
\`\`\`

Setup prompt to paste:

\`\`\`text
${install.agentPrompt}
\`\`\`

The agent works from ${links.agentRunbook}.

### By hand

${install.handSteps.map((s, i) => `${i + 1}. **[${s.title}](${s.href})**: ${s.body}`).join("\n")}

\`\`\`bash
${install.localCommands}
\`\`\`

## Known limits

${limits.map((l) => `- ${l}`).join("\n")}

## Questions

${faqs.map((f) => `### ${f.q}\n\n${f.a}`).join("\n\n")}

## Links

- Star or clone on GitHub: ${links.repo}
- Setup guide: ${links.setupGuide}
- Workflows: ${links.workflowsDoc}
- Troubleshooting: ${links.troubleshooting}
- Releases: ${links.releases}
- Discord: ${links.discord}
- This page as HTML: ${SITE_URL}/
`;
}

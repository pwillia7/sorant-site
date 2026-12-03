import { hero, licenceNote, links, meta, NAME, SITE_URL } from "@/content/site";
import { PLAYLIST_URL, tutorialPath, tutorials } from "@/content/tutorials";

const body = `# ${NAME}

> ${meta.description}

${hero.qualifier}

Licences: ${licenceNote} MiniMax asks people in those places to contact them for a licence. Details: ${links.licenceSection}

The full page as Markdown, with demos, requirements, install steps and FAQ: ${SITE_URL}/index.md

## Docs

- [Quick start](${links.quickStart})
- [Setup guide](${links.setupGuide}): VRAM, model files, troubleshooting
- [Agent runbook](${links.agentRunbook}): for coding agents setting it up on a ComfyUI machine
- [Workflows](${links.workflowsDoc})
- [Prompt rewrite](${links.rewriteDoc})

## Tutorials

One short video per workflow, each on its own page with its steps written out ([all of them](${SITE_URL}/tutorials), [YouTube playlist](${PLAYLIST_URL})):

${tutorials.map((t) => `- [${t.workflow}](${SITE_URL}${tutorialPath(t)}): how to ${t.task}`).join("\n")}

## Optional

- [Releases](${links.releases})
- [Licences](${links.licenceSection})
- [Discord](${links.discord})
`;

export function GET() {
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}

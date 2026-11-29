import { hero, links, meta, NAME, SITE_URL } from "@/content/site";

const body = `# ${NAME}

> ${meta.description}

${hero.lead} ${hero.qualifier}

The whole page as Markdown, with requirements, demos, install steps and answers to common questions: ${SITE_URL}/index.md (also served from ${SITE_URL}/ to requests that send \`Accept: text/markdown\`).

## Docs

- [README and quick start](${links.quickStart}): what it does, what you need, how to install
- [Setup guide](${links.setupGuide}): installing by hand, VRAM, model files, troubleshooting
- [Agent runbook](${links.agentRunbook}): for coding agents setting it up on a ComfyUI machine
- [Workflows](${links.workflowsDoc}): what each workflow does with your inputs
- [Prompt rewrite](${links.rewriteDoc}): choosing a local or hosted rewrite model

## Optional

- [Releases](${links.releases})
- [Licence and model licences](${links.licenceSection})
- [Discord](${links.discord})
- [Trailer](${links.trailer})
`;

export function GET() {
  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}

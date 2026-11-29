import { buildMarkdown } from "@/content/markdown";
import { getRepoStats } from "@/lib/github";

export async function GET() {
  const stats = await getRepoStats();
  return new Response(buildMarkdown(stats), {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      Vary: "Accept",
      Link: '<https://sorant.dev/>; rel="canonical"',
    },
  });
}

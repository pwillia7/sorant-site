import { buildMarkdown } from "@/content/markdown";
import { getLatestRelease, getStars } from "@/lib/github";

export async function GET() {
  const [stars, release] = await Promise.all([getStars(), getLatestRelease()]);
  return new Response(buildMarkdown(stars, release), {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      Vary: "Accept",
      Link: '<https://sorant.dev/>; rel="canonical"',
    },
  });
}

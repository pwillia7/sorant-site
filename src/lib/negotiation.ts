// Content negotiation for `/`, evaluated by Vercel's routing layer before the
// cache, so it costs no function invocation. The patterns are whole-value
// regexes, as Next.js and Vercel match `has` and `missing` header values.
//
// Markdown is served when the Accept header names text/markdown, except when:
// - it rejects Markdown outright (text/markdown;q=0), or
// - it lists text/html with no q-value (q=1) and Markdown with a fractional
//   one, so HTML is clearly preferred.
// Not covered: comparing two fractional q-values (text/html;q=0.9,
// text/markdown;q=0.5 still gets Markdown). Doing that needs code per request.

export const ACCEPTS_MARKDOWN = ".*text/markdown.*";

export const REJECTS_MARKDOWN = String.raw`.*text/markdown\s*;\s*q=0(\.0{0,3})?\s*(,.*)?`;

export const PREFERS_HTML = String.raw`.*text/html\s*(,.*)?text/markdown\s*;\s*q=0\.\d+.*|.*text/markdown\s*;\s*q=0\.\d+.*text/html\s*(,.*)?`;

export const markdownHas = [{ type: "header" as const, key: "accept", value: ACCEPTS_MARKDOWN }];

export const markdownMissing = [
  { type: "header" as const, key: "accept", value: REJECTS_MARKDOWN },
  { type: "header" as const, key: "accept", value: PREFERS_HTML },
];

const whole = (pattern: string) => new RegExp(`^(?:${pattern})$`, "i");

export function servesMarkdown(accept: string | undefined): boolean {
  if (!accept) return false;
  return whole(ACCEPTS_MARKDOWN).test(accept) && !markdownMissing.some((m) => whole(m.value).test(accept));
}

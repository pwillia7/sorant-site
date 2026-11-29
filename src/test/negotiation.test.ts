import { expect, test } from "vitest";
import { htmlConditionsMatched, servesMarkdown } from "@/lib/negotiation";

const cases: [string | undefined, boolean][] = [
  [undefined, false],
  ["*/*", false],
  ["text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8", false],
  ["text/markdown", true],
  ["text/markdown, text/html;q=0.9, */*;q=0.8", true],
  ["text/plain, text/markdown", true],
  ["text/html, text/markdown", true],
  ["text/markdown;q=0", false],
  ["text/markdown; q=0.0", false],
  ["text/html, text/markdown;q=0", false],
  ["text/markdown;q=0, text/html", false],
  ["text/html, text/markdown;q=0.5", false],
  ["text/markdown;q=0.5, text/html", false],
  ["text/markdown;q=0.5, */*;q=0.1", true],
  ["text/html;q=0.1, text/markdown;q=0.5", true],
];

test.each(cases)("Accept %s serves Markdown: %s", (accept, markdown) => {
  expect(servesMarkdown(accept)).toBe(markdown);
});

test.each(cases)("Accept %s gets the alternate Link exactly when it gets HTML", (accept, markdown) => {
  expect(htmlConditionsMatched(accept)).toBe(markdown ? 0 : 1);
});

import { existsSync } from "node:fs";
import { join } from "node:path";
import { expect, test } from "vitest";
import { workflows } from "@/content/site";
import { tutorialForWorkflow, tutorialGroups, tutorials, tutorialsBySlug, tutorialsPage } from "@/content/tutorials";

test("slugs and YouTube ids are unique", () => {
  expect(new Set(tutorials.map((t) => t.slug)).size).toBe(tutorials.length);
  expect(new Set(tutorials.map((t) => t.youtubeId)).size).toBe(tutorials.length);
  for (const t of tutorials) expect(t.youtubeId).toMatch(/^[\w-]{11}$/);
});

test("every workflow on the homepage has a tutorial", () => {
  for (const w of workflows) expect(tutorialsBySlug.get(tutorialForWorkflow[w.name]), w.name).toBeDefined();
});

test("every tutorial is in a group and has its poster", () => {
  const groups = new Set(tutorialGroups.map((g) => g.id));
  for (const t of tutorials) {
    expect(groups.has(t.group), t.slug).toBe(true);
    expect(existsSync(join(process.cwd(), "public", t.poster)), t.poster).toBe(true);
  }
});

test("no em dashes in tutorial copy", () => {
  expect(JSON.stringify({ tutorials, tutorialGroups, tutorialsPage })).not.toContain("—");
});

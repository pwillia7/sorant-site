import { render, screen } from "@testing-library/react";
import { createAgent } from "@ui-sdk/react/agent";
import { expect, test } from "vitest";
import { CopyButton } from "@/components/copy-button";
import { FaqList } from "@/components/faq";
import { HeroVideo } from "@/components/hero-video";
import { InstallTabs } from "@/components/install-tabs";
import { faqs, heroDemo } from "@/content/site";

test("an agent can find and use every control on the page", async () => {
  const agent = createAgent();
  render(
    <>
      <HeroVideo demo={heroDemo} />
      <InstallTabs agent={<CopyButton text="git clone" label="Copy" event="clone" />} hand={<p>By hand steps</p>} />
      <FaqList items={faqs} />
    </>,
  );

  const components = agent.snapshot().filter((e) => !e.offPage && e.component !== "more" && e.component !== "closed");
  for (const entry of components) {
    expect(entry.label, `${entry.component} ${entry.ref} has no name`).toBeTruthy();
  }
  const labels = components.map((e) => e.label);
  for (const label of ["Play", "With sound", "Captions", "Full screen", "Ways to install", "Copy", "Questions"]) {
    expect(labels, `${label} is missing from the snapshot`).toContain(label);
  }

  const result = await agent.act({
    steps: [
      { ref: "Ways to install", action: "setValue", args: ["By hand"] },
      { ref: "Captions", action: "setPressed", args: [false] },
    ],
  });
  expect(result.ok, result.error?.message).toBe(true);
  expect(screen.getByRole("tab", { name: "By hand" }).getAttribute("aria-selected")).toBe("true");
  expect(screen.getByRole("button", { name: "Captions" }).getAttribute("aria-pressed")).toBe("false");
});

test("every FAQ answer and both install paths are in the markup before anything opens", () => {
  render(
    <>
      <InstallTabs agent={<p>Agent steps</p>} hand={<p>By hand steps</p>} />
      <FaqList items={faqs} />
    </>,
  );
  expect(screen.getByText("By hand steps", { selector: "p" })).toBeTruthy();
  for (const f of faqs) expect(document.body.textContent).toContain(f.a);
});

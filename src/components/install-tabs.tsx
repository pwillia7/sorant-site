"use client";

import { Tabs, TabsList, TabsPanel, TabsTab } from "@ui-sdk/react/tabs";
import type { ReactNode } from "react";
import { track } from "@/lib/track";

const tabClass =
  "relative -mb-px h-11 border-b-2 border-transparent px-1 text-sm font-medium text-fg-muted transition-colors hover:text-fg data-selected:border-accent data-selected:text-fg";

export function InstallTabs({ agent, hand }: { agent: ReactNode; hand: ReactNode }) {
  return (
    <Tabs
      defaultValue="agent"
      hiddenUntilFound
      onValueChange={(value) => {
        if (value === "agent" || value === "hand") track({ name: "install-tab", tab: value });
      }}
    >
      <TabsList aria-label="Ways to install" className="flex gap-6 border-b border-border-default">
        <TabsTab value="agent" className={tabClass}>
          With a coding agent
        </TabsTab>
        <TabsTab value="hand" className={tabClass}>
          By hand
        </TabsTab>
      </TabsList>
      <TabsPanel value="agent">
        <div className="pt-6">{agent}</div>
      </TabsPanel>
      <TabsPanel value="hand">
        <div className="pt-6">{hand}</div>
      </TabsPanel>
    </Tabs>
  );
}

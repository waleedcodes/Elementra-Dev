"use client";

import React from "react";
import { Timeline } from "@/src/components/ui/timeline";
import {
  DocPage,
  DocHeader,
  DocSection,
  InstallCommand,
  ComponentPreview,
  PropsTable,
} from "@/components/docs";

const milestones = [
  {
    title: "Developer Tools, Collaboration & Analytics",
    date: "Dec 2026",
    active: true,
    description: "Added 12 new components across 3 new categories.",
  },
  {
    title: "AI & Agents component suite",
    date: "Dec 2026",
    description: "Shipped 24 components for chat, reasoning traces, MCP, and RAG workflows.",
  },
  {
    title: "Editorial docs redesign",
    date: "Dec 2026",
    description: "Unified all docs pages and home page around calm semantic tokens.",
  },
];

const defaultCode = `import { Timeline } from "@/components/ui/timeline";

const items = [
  { title: "New categories added", date: "Dec 2026", active: true, description: "Added Developer Tools, Collaboration, and Analytics." },
  { title: "AI & Agents suite", date: "Dec 2026", description: "Shipped 24 components for agentic apps." },
  { title: "Docs redesign", date: "Dec 2026", description: "Unified around calm semantic tokens." },
];

export default function TimelineDemo() {
  return <Timeline items={items} className="max-w-md" />;
}`;

const variantsCode = `import { Timeline } from "@/components/ui/timeline";

export default function TimelineVariants() {
  return (
    <div className="space-y-6">
      <Timeline variant="compact" items={items} />
      <Timeline variant="card" items={items} />
      <Timeline variant="horizontal" items={items} />
    </div>
  );
}`;

const propsRows = [
  { prop: "items", type: "{ id?, title, date?, description?, active?: boolean }[]", default: "[]", description: "Chronological milestone entries." },
  { prop: "variant", type: '"default" | "compact" | "card" | "horizontal"', default: '"default"', description: "Orientation and framing style for milestones." },
];

export default function TimelineDocPage() {
  return (
    <DocPage>
      <DocHeader
        category="Data & Analytics"
        title="Timeline"
        description="Vertical or horizontal sequence for changelogs, release histories, and project milestones."
      />

      <ComponentPreview code={defaultCode}>
        <Timeline items={milestones} className="max-w-md" />
      </ComponentPreview>

      <DocSection title="Installation">
        <InstallCommand command="npx elementra-ui add timeline" />
      </DocSection>

      <DocSection title="Variants">
        <ComponentPreview code={variantsCode}>
          <div className="w-full max-w-xl space-y-8">
            <div className="space-y-2">
              <p className="font-mono text-[11px] text-muted-foreground">compact</p>
              <Timeline variant="compact" items={milestones} className="max-w-md" />
            </div>
            <div className="space-y-2">
              <p className="font-mono text-[11px] text-muted-foreground">card</p>
              <Timeline variant="card" items={milestones} className="max-w-md" />
            </div>
            <div className="space-y-2">
              <p className="font-mono text-[11px] text-muted-foreground">horizontal</p>
              <Timeline variant="horizontal" items={milestones} />
            </div>
          </div>
        </ComponentPreview>
      </DocSection>

      <DocSection title="API Reference">
        <PropsTable rows={propsRows} />
      </DocSection>
    </DocPage>
  );
}

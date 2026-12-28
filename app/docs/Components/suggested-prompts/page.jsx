"use client";

import React from "react";
import { toast } from "sonner";
import { SuggestedPrompts } from "@/src/components/ui/suggested-prompts";
import {
  DocPage,
  DocHeader,
  DocSection,
  InstallCommand,
  ComponentPreview,
  PropsTable,
} from "@/components/docs";

const prompts = [
  {
    category: "Debug",
    title: "Find failing test causes",
    description: "Trace the stack error and suggest a minimal patch.",
  },
  {
    category: "Refactor",
    title: "Split a large component",
    description: "Extract reusable hooks and keep props typed.",
  },
  {
    category: "Docs",
    title: "Write an API reference table",
    description: "Document component props and default values.",
  },
  {
    category: "Review",
    title: "Check accessibility issues",
    description: "Audit keyboard focus, labels, and contrast.",
  },
];

const defaultCode = `import { SuggestedPrompts } from "@/components/ui/suggested-prompts";

export default function SuggestedPromptsDemo() {
  return <SuggestedPrompts prompts={prompts} columns={2} onSelect={(p) => console.log(p)} />;
}`;

const variantsCode = `import { SuggestedPrompts } from "@/components/ui/suggested-prompts";

export default function SuggestedPromptsVariants() {
  return (
    <div className="space-y-6">
      <SuggestedPrompts variant="compact" prompts={prompts} columns={2} />
      <SuggestedPrompts variant="pills" prompts={prompts} />
      <SuggestedPrompts variant="minimal" prompts={prompts} />
    </div>
  );
}`;

const propsRows = [
  { prop: "prompts", type: "(string | { title, description?, category?, value? })[]", default: "[]", description: "List of starter prompt cards." },
  { prop: "variant", type: '"default" | "compact" | "pills" | "minimal"', default: '"default"', description: "Card grid, dense cards, pill strip, or clean list." },
  { prop: "onSelect", type: "(value: string, item) => void", default: "undefined", description: "Called when a suggestion is clicked." },
  { prop: "columns", type: "1 | 2 | 3", default: "2", description: "Grid column count for card variants." },
];

export default function SuggestedPromptsDocPage() {
  return (
    <DocPage>
      <DocHeader
        category="AI & Agents"
        title="Suggested Prompts"
        description="Grid, pill strip, or list of starter prompt suggestions for empty AI chat and copilot screens."
      />

      <ComponentPreview code={defaultCode}>
        <SuggestedPrompts
          prompts={prompts}
          columns={2}
          onSelect={(value) => toast(`Prompt selected: ${value}`)}
          className="max-w-xl"
        />
      </ComponentPreview>

      <DocSection title="Installation">
        <InstallCommand command="npx elementra-ui add suggested-prompts" />
      </DocSection>

      <DocSection title="Variants">
        <ComponentPreview code={variantsCode}>
          <div className="w-full max-w-xl space-y-6">
            <div className="space-y-2">
              <p className="font-mono text-[11px] text-muted-foreground">compact</p>
              <SuggestedPrompts variant="compact" prompts={prompts} columns={2} onSelect={(v) => toast(v)} />
            </div>
            <div className="space-y-2">
              <p className="font-mono text-[11px] text-muted-foreground">pills</p>
              <SuggestedPrompts variant="pills" prompts={prompts} onSelect={(v) => toast(v)} />
            </div>
            <div className="space-y-2">
              <p className="font-mono text-[11px] text-muted-foreground">minimal</p>
              <SuggestedPrompts variant="minimal" prompts={prompts} onSelect={(v) => toast(v)} />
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

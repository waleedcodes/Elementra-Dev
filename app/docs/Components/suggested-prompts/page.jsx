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

const prompts = [
  { category: "Debug", title: "Find failing test causes", description: "Trace the stack error and suggest a minimal patch." },
  { category: "Refactor", title: "Split a large component", description: "Extract reusable hooks and keep props typed." },
  { category: "Docs", title: "Write an API reference table", description: "Document component props and defaults." },
  { category: "Review", title: "Check accessibility issues", description: "Audit keyboard focus, labels, and contrast." },
];

export default function SuggestedPromptsDemo() {
  return (
    <SuggestedPrompts
      prompts={prompts}
      columns={2}
      onSelect={(prompt) => console.log("Selected:", prompt)}
    />
  );
}`;

const propsRows = [
  { prop: "prompts", type: "(string | { title, description?, category?, value? })[]", default: "[]", description: "List of starter prompt cards." },
  { prop: "onSelect", type: "(value: string, item) => void", default: "undefined", description: "Called when a suggestion is clicked." },
  { prop: "columns", type: "1 | 2 | 3", default: "2", description: "Grid column count on larger screens." },
];

export default function SuggestedPromptsDocPage() {
  return (
    <DocPage>
      <DocHeader
        category="AI & Agents"
        title="Suggested Prompts"
        description="Grid of starter prompt cards designed for empty AI chat and copilot screens."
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

      <DocSection title="API Reference">
        <PropsTable rows={propsRows} />
      </DocSection>
    </DocPage>
  );
}

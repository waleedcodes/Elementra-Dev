"use client";

import React, { useState } from "react";
import { ModelSelector } from "@/src/components/ui/model-selector";
import {
  DocPage,
  DocHeader,
  DocSection,
  InstallCommand,
  ComponentPreview,
  PropsTable,
} from "@/components/docs";

const models = [
  { id: "balanced", name: "Core Balanced", provider: "Default", description: "General coding & chat", context: "200k", badge: "Auto" },
  { id: "reasoning", name: "Deep Reasoning", provider: "Pro", description: "Complex planning & debugging", context: "1M", badge: "Think" },
  { id: "fast", name: "Fast Mini", provider: "Low latency", description: "Instant edits & triage", context: "128k", badge: "Fast" },
];

const defaultCode = `import { useState } from "react";
import { ModelSelector } from "@/components/ui/model-selector";

const models = [
  { id: "balanced", name: "Core Balanced", provider: "Default", description: "General coding & chat", context: "200k", badge: "Auto" },
  { id: "reasoning", name: "Deep Reasoning", provider: "Pro", description: "Complex planning", context: "1M", badge: "Think" },
  { id: "fast", name: "Fast Mini", provider: "Low latency", description: "Instant edits", context: "128k", badge: "Fast" },
];

export default function ModelSelectorDemo() {
  const [model, setModel] = useState("balanced");
  return <ModelSelector models={models} value={model} onValueChange={setModel} />;
}`;

const variantsCode = `import { ModelSelector } from "@/components/ui/model-selector";

export default function ModelSelectorVariants() {
  return (
    <div className="flex flex-wrap items-center gap-4">
      <ModelSelector variant="default" models={models} defaultValue="balanced" />
      <ModelSelector variant="ghost" models={models} defaultValue="reasoning" />
      <ModelSelector variant="pill" models={models} defaultValue="fast" />
      <ModelSelector variant="minimal" models={models} defaultValue="balanced" />
    </div>
  );
}`;

const sizesCode = `import { ModelSelector } from "@/components/ui/model-selector";

export default function ModelSelectorSizes() {
  return (
    <div className="flex flex-wrap items-center gap-4">
      <ModelSelector size="sm" models={models} defaultValue="balanced" />
      <ModelSelector size="md" models={models} defaultValue="balanced" />
      <ModelSelector size="lg" models={models} defaultValue="balanced" />
    </div>
  );
}`;

const propsRows = [
  { prop: "models", type: "{ id, name, provider?, description?, context?, badge? }[]", default: "[]", description: "List of selectable model definitions." },
  { prop: "value / defaultValue", type: "string", default: "models[0]?.id", description: "Controlled or initial selected model id." },
  { prop: "onValueChange", type: "(id: string) => void", default: "undefined", description: "Fired when a model is selected." },
  { prop: "variant", type: '"default" | "ghost" | "pill" | "minimal"', default: '"default"', description: "Trigger button appearance." },
  { prop: "size", type: '"sm" | "md" | "lg"', default: '"md"', description: "Trigger height, padding, and text scale." },
  { prop: "align", type: '"left" | "right"', default: '"left"', description: "Horizontal alignment of the popover menu." },
  { prop: "disabled", type: "boolean", default: "false", description: "Prevents opening the dropdown." },
];

export default function ModelSelectorDocPage() {
  const [model, setModel] = useState("balanced");

  return (
    <DocPage>
      <DocHeader
        category="AI & Agents"
        title="Model Selector"
        description="Compact dropdown switcher for LLM models with provider metadata, context size, and capability badges."
      />

      <ComponentPreview code={defaultCode} className="[&>div]:overflow-visible">
        <div className="flex flex-col items-center gap-3">
          <ModelSelector models={models} value={model} onValueChange={setModel} />
          <p className="font-mono text-xs text-muted-foreground">
            Selected: <span className="text-foreground">{model}</span>
          </p>
        </div>
      </ComponentPreview>

      <DocSection title="Installation">
        <InstallCommand command="npx elementra-ui add model-selector" />
      </DocSection>

      <DocSection title="Variants">
        <ComponentPreview code={variantsCode} className="[&>div]:overflow-visible">
          <div className="flex flex-wrap items-center justify-center gap-4">
            <ModelSelector variant="default" models={models} defaultValue="balanced" />
            <ModelSelector variant="ghost" models={models} defaultValue="reasoning" />
            <ModelSelector variant="pill" models={models} defaultValue="fast" />
            <ModelSelector variant="minimal" models={models} defaultValue="balanced" />
          </div>
        </ComponentPreview>
      </DocSection>

      <DocSection title="Sizes">
        <ComponentPreview code={sizesCode} className="[&>div]:overflow-visible">
          <div className="flex flex-wrap items-center justify-center gap-4">
            <ModelSelector size="sm" models={models} defaultValue="balanced" />
            <ModelSelector size="md" models={models} defaultValue="balanced" />
            <ModelSelector size="lg" models={models} defaultValue="balanced" />
          </div>
        </ComponentPreview>
      </DocSection>

      <DocSection title="API Reference">
        <PropsTable rows={propsRows} />
      </DocSection>
    </DocPage>
  );
}

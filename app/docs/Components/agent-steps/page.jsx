"use client";

import React from "react";
import { AgentSteps } from "@/src/components/ui/agent-steps";
import {
  DocPage,
  DocHeader,
  DocSection,
  InstallCommand,
  ComponentPreview,
  PropsTable,
} from "@/components/docs";

const steps = [
  {
    title: "Inspect repository structure",
    description: "Mapped 105 components under src/components/ui.",
    status: "completed",
    duration: "0.4s",
  },
  {
    title: "Update documentation routes",
    description: "Generated preview and API pages using shared primitives.",
    status: "completed",
    duration: "1.8s",
  },
  {
    title: "Run production build",
    description: "Compiling static routes and verifying prerender output.",
    status: "active",
  },
  {
    title: "Publish release summary",
    description: "Prepare changelog entry and open pull request.",
    status: "pending",
  },
];

const shortSteps = [
  { title: "Plan", status: "completed", duration: "0.3s" },
  { title: "Edit", status: "completed", duration: "1.4s" },
  { title: "Build", status: "active" },
  { title: "Ship", status: "pending" },
];

const defaultCode = `import { AgentSteps } from "@/components/ui/agent-steps";

const steps = [
  { title: "Inspect repository", description: "Mapped 105 components.", status: "completed", duration: "0.4s" },
  { title: "Update docs", description: "Generated API pages.", status: "completed", duration: "1.8s" },
  { title: "Run build", description: "Verifying static output.", status: "active" },
  { title: "Publish summary", description: "Prepare changelog.", status: "pending" },
];

export default function AgentStepsDemo() {
  return <AgentSteps steps={steps} className="max-w-md" />;
}`;

const variantsCode = `import { AgentSteps } from "@/components/ui/agent-steps";

export default function AgentStepsVariants() {
  return (
    <div className="space-y-6">
      <AgentSteps steps={steps} variant="compact" />
      <AgentSteps steps={steps} variant="bordered" />
      <AgentSteps steps={shortSteps} variant="horizontal" />
    </div>
  );
}`;

const sizesCode = `import { AgentSteps } from "@/components/ui/agent-steps";

export default function AgentStepsSizes() {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      <AgentSteps steps={shortSteps} size="sm" />
      <AgentSteps steps={shortSteps} size="md" />
    </div>
  );
}`;

const propsRows = [
  { prop: "steps", type: "{ title: string; description?: string; status?: string; duration?: string }[]", default: "[]", description: "Ordered execution plan items." },
  { prop: "step.status", type: '"pending" | "active" | "completed" | "failed"', default: '"pending"', description: "Visual state indicator for each step." },
  { prop: "variant", type: '"default" | "compact" | "bordered" | "horizontal"', default: '"default"', description: "Layout and visual density style." },
  { prop: "size", type: '"sm" | "md"', default: '"md"', description: "Controls icon and label scale." },
  { prop: "className", type: "string", default: "undefined", description: "Additional Tailwind utility classes." },
];

export default function AgentStepsDocPage() {
  return (
    <DocPage>
      <DocHeader
        category="AI & Agents"
        title="Agent Steps"
        description="Vertical or horizontal timeline displaying a multi-step plan or execution trace from an AI agent."
      />

      <ComponentPreview code={defaultCode}>
        <AgentSteps steps={steps} className="w-full max-w-md" />
      </ComponentPreview>

      <DocSection title="Installation">
        <InstallCommand command="npx elementra-ui add agent-steps" />
      </DocSection>

      <DocSection title="Variants">
        <ComponentPreview code={variantsCode}>
          <div className="w-full max-w-xl space-y-8">
            <div className="space-y-2">
              <p className="font-mono text-[11px] text-muted-foreground">compact</p>
              <AgentSteps steps={steps} variant="compact" className="max-w-md" />
            </div>
            <div className="space-y-2">
              <p className="font-mono text-[11px] text-muted-foreground">bordered</p>
              <AgentSteps steps={steps} variant="bordered" className="max-w-md" />
            </div>
            <div className="space-y-2">
              <p className="font-mono text-[11px] text-muted-foreground">horizontal</p>
              <AgentSteps steps={shortSteps} variant="horizontal" />
            </div>
          </div>
        </ComponentPreview>
      </DocSection>

      <DocSection title="Sizes">
        <ComponentPreview code={sizesCode}>
          <div className="grid w-full max-w-xl gap-6 md:grid-cols-2">
            <div className="space-y-2">
              <p className="font-mono text-[11px] text-muted-foreground">sm</p>
              <AgentSteps steps={shortSteps} size="sm" />
            </div>
            <div className="space-y-2">
              <p className="font-mono text-[11px] text-muted-foreground">md</p>
              <AgentSteps steps={shortSteps} size="md" />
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

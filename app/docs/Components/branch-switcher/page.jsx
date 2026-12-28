"use client";

import React, { useState } from "react";
import { BranchSwitcher } from "@/src/components/ui/branch-switcher";
import {
  DocPage,
  DocHeader,
  DocSection,
  InstallCommand,
  ComponentPreview,
  PropsTable,
} from "@/components/docs";

const branches = [
  "Concise summary focusing on the breaking config change.",
  "Step-by-step migration checklist with file paths.",
  "Minimal code-only diff with zero surrounding prose.",
];

const defaultCode = `import { useState } from "react";
import { BranchSwitcher } from "@/components/ui/branch-switcher";

export default function BranchSwitcherDemo() {
  const [branch, setBranch] = useState(1);

  return (
    <BranchSwitcher
      current={branch}
      total={3}
      onChange={setBranch}
      label="Regenerated"
    />
  );
}`;

const variantsCode = `import { BranchSwitcher } from "@/components/ui/branch-switcher";

export default function BranchSwitcherVariants() {
  return (
    <div className="flex flex-wrap items-center gap-4">
      <BranchSwitcher variant="default" current={1} total={3} />
      <BranchSwitcher variant="pill" current={2} total={4} />
      <BranchSwitcher variant="ghost" current={1} total={3} />
      <BranchSwitcher variant="minimal" current={3} total={5} size="sm" />
    </div>
  );
}`;

const propsRows = [
  { prop: "current", type: "number", default: "1", description: "1-indexed active branch number." },
  { prop: "total", type: "number", default: "1", description: "Total number of available branches." },
  { prop: "onChange", type: "(next: number) => void", default: "undefined", description: "Called when clicking previous or next." },
  { prop: "variant", type: '"default" | "pill" | "ghost" | "minimal"', default: '"default"', description: "Container border and shape style." },
  { prop: "size", type: '"sm" | "md"', default: '"md"', description: "Button and counter sizing." },
  { prop: "label", type: "string", default: "undefined", description: "Optional trailing metadata label." },
  { prop: "showIcon", type: "boolean", default: "true", description: "Displays the leading branch icon." },
];

export default function BranchSwitcherDocPage() {
  const [branch, setBranch] = useState(1);

  return (
    <DocPage>
      <DocHeader
        category="AI & Agents"
        title="Branch Switcher"
        description="Compact version navigator for cycling between regenerated assistant responses or edited prompt branches."
      />

      <ComponentPreview code={defaultCode}>
        <div className="flex w-full max-w-md flex-col items-start gap-3">
          <div className="w-full rounded-lg border border-border bg-muted/25 p-4 text-sm text-foreground">
            {branches[branch - 1]}
          </div>
          <BranchSwitcher
            current={branch}
            total={branches.length}
            onChange={setBranch}
            label="Regenerated"
          />
        </div>
      </ComponentPreview>

      <DocSection title="Installation">
        <InstallCommand command="npx elementra-ui add branch-switcher" />
      </DocSection>

      <DocSection title="Variants">
        <ComponentPreview code={variantsCode}>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <BranchSwitcher variant="default" current={branch} total={3} onChange={setBranch} />
            <BranchSwitcher variant="pill" current={branch} total={3} onChange={setBranch} />
            <BranchSwitcher variant="ghost" current={branch} total={3} onChange={setBranch} />
            <BranchSwitcher variant="minimal" current={branch} total={3} size="sm" onChange={setBranch} />
          </div>
        </ComponentPreview>
      </DocSection>

      <DocSection title="API Reference">
        <PropsTable rows={propsRows} />
      </DocSection>
    </DocPage>
  );
}

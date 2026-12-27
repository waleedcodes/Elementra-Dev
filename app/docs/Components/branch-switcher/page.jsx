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

const propsRows = [
  { prop: "current", type: "number", default: "1", description: "1-indexed active branch number." },
  { prop: "total", type: "number", default: "1", description: "Total number of available branches." },
  { prop: "onChange", type: "(next: number) => void", default: "undefined", description: "Called when clicking previous or next." },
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

      <DocSection title="API Reference">
        <PropsTable rows={propsRows} />
      </DocSection>
    </DocPage>
  );
}

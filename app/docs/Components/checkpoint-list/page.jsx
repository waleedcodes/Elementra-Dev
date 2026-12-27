"use client";

import React, { useState } from "react";
import { toast } from "sonner";
import { CheckpointList } from "@/src/components/ui/checkpoint-list";
import {
  DocPage,
  DocHeader,
  DocSection,
  InstallCommand,
  ComponentPreview,
  PropsTable,
} from "@/components/docs";

const checkpoints = [
  { id: "cp-3", label: "Wire theme playground bar", filesChanged: 3, timestamp: "2m ago" },
  { id: "cp-2", label: "Add AI & Agents doc pages", filesChanged: 8, timestamp: "14m ago" },
  { id: "cp-1", label: "Rebuild docs layout shell", filesChanged: 5, timestamp: "1h ago" },
];

const defaultCode = `import { useState } from "react";
import { CheckpointList } from "@/components/ui/checkpoint-list";

const checkpoints = [
  { id: "cp-3", label: "Wire theme playground bar", filesChanged: 3, timestamp: "2m ago" },
  { id: "cp-2", label: "Add AI & Agents doc pages", filesChanged: 8, timestamp: "14m ago" },
  { id: "cp-1", label: "Rebuild docs layout shell", filesChanged: 5, timestamp: "1h ago" },
];

export default function CheckpointListDemo() {
  const [activeId, setActiveId] = useState("cp-3");
  return (
    <CheckpointList
      checkpoints={checkpoints}
      activeId={activeId}
      onRestore={(id) => setActiveId(id)}
    />
  );
}`;

const variantsCode = `import { CheckpointList } from "@/components/ui/checkpoint-list";

export default function CheckpointListVariants() {
  return (
    <div className="space-y-6">
      <CheckpointList variant="compact" checkpoints={checkpoints} activeId="cp-3" onRestore={() => {}} />
      <CheckpointList variant="timeline" checkpoints={checkpoints} activeId="cp-3" onRestore={() => {}} />
    </div>
  );
}`;

const propsRows = [
  { prop: "checkpoints", type: "{ id, label, filesChanged?, timestamp? }[]", default: "[]", description: "Ordered list of saved workspace snapshots." },
  { prop: "activeId", type: "string", default: "undefined", description: "Marks the currently restored checkpoint." },
  { prop: "variant", type: '"default" | "compact" | "timeline"', default: '"default"', description: "Panel, slim list, or open timeline presentation." },
  { prop: "onRestore", type: "(id, checkpoint) => void", default: "undefined", description: "Fired when the user clicks Restore." },
];

export default function CheckpointListDocPage() {
  const [activeId, setActiveId] = useState("cp-3");

  return (
    <DocPage>
      <DocHeader
        category="AI & Agents"
        title="Checkpoint List"
        description="Snapshot restore-point timeline for coding agents showing changed file counts and one-click rollback."
      />

      <ComponentPreview code={defaultCode}>
        <CheckpointList
          checkpoints={checkpoints}
          activeId={activeId}
          onRestore={(id, cp) => {
            setActiveId(id);
            toast.success(`Restored "${cp.label}"`);
          }}
          className="max-w-md"
        />
      </ComponentPreview>

      <DocSection title="Installation">
        <InstallCommand command="npx elementra-ui add checkpoint-list" />
      </DocSection>

      <DocSection title="Variants">
        <ComponentPreview code={variantsCode}>
          <div className="w-full max-w-md space-y-6">
            <div className="space-y-2">
              <p className="font-mono text-[11px] text-muted-foreground">compact</p>
              <CheckpointList
                variant="compact"
                checkpoints={checkpoints}
                activeId={activeId}
                onRestore={(id, cp) => {
                  setActiveId(id);
                  toast.success(`Restored "${cp.label}"`);
                }}
              />
            </div>
            <div className="space-y-2">
              <p className="font-mono text-[11px] text-muted-foreground">timeline</p>
              <CheckpointList
                variant="timeline"
                checkpoints={checkpoints}
                activeId={activeId}
                onRestore={(id, cp) => {
                  setActiveId(id);
                  toast.success(`Restored "${cp.label}"`);
                }}
              />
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

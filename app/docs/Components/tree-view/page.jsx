"use client";

import React, { useState } from "react";
import { TreeView } from "@/src/components/ui/tree-view";
import {
  DocPage,
  DocHeader,
  DocSection,
  InstallCommand,
  ComponentPreview,
  PropsTable,
} from "@/components/docs";

const defaultCode = `import { TreeView } from "@/components/ui/tree-view";

export default function TreeViewDemo() {
  return <TreeView onSelect={(node) => console.log("Selected:", node.name)} />;
}`;

const variantsCode = `import { TreeView } from "@/components/ui/tree-view";

export default function TreeViewVariants() {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <TreeView variant="compact" showSearch={false} />
      <TreeView variant="bordered" />
    </div>
  );
}`;

const propsRows = [
  { prop: "data", type: "{ id, name, type, extension?, children? }[]", default: "sample", description: "Nested folder and file tree nodes." },
  { prop: "variant", type: '"default" | "compact" | "bordered" | "minimal"', default: '"default"', description: "Container framing and row density." },
  { prop: "showSearch", type: "boolean", default: "true", description: "Displays a live filename filter input." },
  { prop: "onSelect", type: "(node) => void", default: "undefined", description: "Fired when any file or folder is clicked." },
];

export default function TreeViewDocPage() {
  const [selected, setSelected] = useState(null);

  return (
    <DocPage>
      <DocHeader
        category="Layout & Data"
        title="Tree View"
        description="Searchable hierarchical explorer for files, folders, and nested navigation trees."
      />

      <ComponentPreview code={defaultCode}>
        <div className="flex w-full flex-col items-center gap-3">
          <TreeView onSelect={(node) => setSelected(node.name)} />
          {selected && (
            <p className="font-mono text-xs text-muted-foreground">
              Selected: <span className="text-foreground">{selected}</span>
            </p>
          )}
        </div>
      </ComponentPreview>

      <DocSection title="Installation">
        <InstallCommand command="npx elementra-ui add tree-view" />
      </DocSection>

      <DocSection title="Variants">
        <ComponentPreview code={variantsCode}>
          <div className="grid w-full max-w-xl gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <p className="font-mono text-[11px] text-muted-foreground">compact</p>
              <TreeView variant="compact" showSearch={false} />
            </div>
            <div className="space-y-2">
              <p className="font-mono text-[11px] text-muted-foreground">bordered</p>
              <TreeView variant="bordered" />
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

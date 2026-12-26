"use client";

import React from "react";
import {
  DocPage,
  DocHeader,
  DocSection,
  InstallCommand,
  ComponentPreview,
  PropsTable,
} from "@/components/docs";

const defaultCode = `import {
  ResizableGroup,
  ResizablePanel,
  ResizableHandle,
} from "@/components/ui/resizable";

export default function ResizableDemo() {
  return (
    <ResizableGroup direction="horizontal" className="h-44 w-full max-w-lg rounded-lg border border-border">
      <ResizablePanel defaultSize={35}>
        <div className="flex h-full items-center justify-center text-sm text-muted-foreground">
          Sidebar
        </div>
      </ResizablePanel>
      <ResizableHandle />
      <ResizablePanel defaultSize={65}>
        <div className="flex h-full items-center justify-center text-sm text-muted-foreground">
          Content
        </div>
      </ResizablePanel>
    </ResizableGroup>
  );
}`;

const propsRows = [
  { prop: "direction", type: '"horizontal" | "vertical"', default: '"horizontal"', description: "Axis along which panels split." },
  { prop: "defaultSize", type: "number", default: "50", description: "Initial percentage size of a panel." },
  { prop: "minSize", type: "number", default: "10", description: "Minimum allowed percentage size." },
];

export default function ResizableDocPage() {
  return (
    <DocPage>
      <DocHeader
        category="Layout & Data"
        title="Resizable"
        description="Split-pane layout containers with draggable divider handles."
      />

      <ComponentPreview code={defaultCode}>
        <div className="flex h-44 w-full max-w-lg overflow-hidden rounded-lg border border-border">
          <div className="flex w-1/3 items-center justify-center bg-muted/30 text-sm text-muted-foreground">
            Sidebar
          </div>
          <div className="w-px cursor-col-resize bg-border hover:bg-primary" />
          <div className="flex flex-1 items-center justify-center bg-background text-sm text-muted-foreground">
            Content
          </div>
        </div>
      </ComponentPreview>

      <DocSection title="Installation">
        <InstallCommand command="npx elementra-ui add resizable" />
      </DocSection>

      <DocSection title="API Reference">
        <PropsTable rows={propsRows} />
      </DocSection>
    </DocPage>
  );
}

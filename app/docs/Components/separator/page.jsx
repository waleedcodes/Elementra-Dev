"use client";

import React from "react";
import { Separator } from "@/src/components/ui/separator";
import {
  DocPage,
  DocHeader,
  DocSection,
  InstallCommand,
  ComponentPreview,
  PropsTable,
} from "@/components/docs";

const defaultCode = `import { Separator } from "@/components/ui/separator";

export default function SeparatorDemo() {
  return (
    <div className="w-full max-w-sm">
      <div className="space-y-1">
        <h4 className="text-sm font-medium leading-none">Elementra UI</h4>
        <p className="text-xs text-muted-foreground">
          An open-source React component collection.
        </p>
      </div>
      <Separator className="my-4" />
      <div className="flex h-5 items-center space-x-4 text-xs">
        <span>Docs</span>
        <Separator orientation="vertical" />
        <span>Components</span>
        <Separator orientation="vertical" />
        <span>Source</span>
      </div>
    </div>
  );
}`;

const propsRows = [
  { prop: "orientation", type: '"horizontal" | "vertical"', default: '"horizontal"', description: "Direction of the divider line." },
  { prop: "decorative", type: "boolean", default: "true", description: "Excludes purely visual separators from the accessibility tree." },
];

export default function SeparatorDocPage() {
  return (
    <DocPage>
      <DocHeader
        category="Layout & Data"
        title="Separator"
        description="Visually or semantically divides adjacent sections of content."
      />

      <ComponentPreview code={defaultCode}>
        <div className="w-full max-w-sm">
          <div className="space-y-1">
            <h4 className="text-sm font-medium leading-none text-foreground">
              Elementra UI
            </h4>
            <p className="text-xs text-muted-foreground">
              An open-source React component collection.
            </p>
          </div>
          <Separator className="my-4" />
          <div className="flex h-5 items-center space-x-4 text-xs text-foreground">
            <span>Docs</span>
            <Separator orientation="vertical" />
            <span>Components</span>
            <Separator orientation="vertical" />
            <span>Source</span>
          </div>
        </div>
      </ComponentPreview>

      <DocSection title="Installation">
        <InstallCommand command="npx elementra-ui add separator" />
      </DocSection>

      <DocSection title="API Reference">
        <PropsTable rows={propsRows} />
      </DocSection>
    </DocPage>
  );
}

"use client";

import React from "react";
import { ScrollArea } from "@/src/components/ui/scroll-area";
import {
  DocPage,
  DocHeader,
  DocSection,
  InstallCommand,
  ComponentPreview,
  PropsTable,
} from "@/components/docs";

const tags = Array.from({ length: 30 }, (_, i) => `v0.1.${30 - i}`);

const defaultCode = `import { ScrollArea } from "@/components/ui/scroll-area";

const tags = Array.from({ length: 30 }, (_, i) => \`v0.1.\${30 - i}\`);

export default function ScrollAreaDemo() {
  return (
    <ScrollArea className="h-64 w-56 rounded-lg border border-border p-4">
      <h4 className="mb-3 text-sm font-medium">Tags</h4>
      <div className="divide-y divide-border">
        {tags.map((tag) => (
          <div key={tag} className="py-2 font-mono text-xs text-muted-foreground">
            {tag}
          </div>
        ))}
      </div>
    </ScrollArea>
  );
}`;

const propsRows = [
  { prop: "orientation", type: '"vertical" | "horizontal" | "both"', default: '"vertical"', description: "Scrollable axis for the viewport." },
  { prop: "type", type: '"auto" | "always" | "scroll" | "hover"', default: '"hover"', description: "When custom scrollbars are visible." },
  { prop: "className", type: "string", default: "undefined", description: "Additional Tailwind utility classes." },
];

export default function ScrollAreaDocPage() {
  return (
    <DocPage>
      <DocHeader
        category="Layout & Data"
        title="Scroll Area"
        description="Augments native scroll behavior with consistent, theme-aware scrollbars across browsers."
      />

      <ComponentPreview code={defaultCode}>
        <ScrollArea className="h-64 w-56 rounded-lg border border-border bg-background p-4">
          <h4 className="mb-3 text-sm font-medium text-foreground">Tags</h4>
          <div className="divide-y divide-border">
            {tags.map((tag) => (
              <div key={tag} className="py-2 font-mono text-xs text-muted-foreground">
                {tag}
              </div>
            ))}
          </div>
        </ScrollArea>
      </ComponentPreview>

      <DocSection title="Installation">
        <InstallCommand command="npx elementra-ui add scroll-area" />
      </DocSection>

      <DocSection title="API Reference">
        <PropsTable rows={propsRows} />
      </DocSection>
    </DocPage>
  );
}

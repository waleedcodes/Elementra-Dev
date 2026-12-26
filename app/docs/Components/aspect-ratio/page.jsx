"use client";

import React, { useState } from "react";
import { AspectRatio } from "@/src/components/ui/aspect-ratio";
import { cn } from "@/lib/utils";
import {
  DocPage,
  DocHeader,
  DocSection,
  InstallCommand,
  ComponentPreview,
  PropsTable,
} from "@/components/docs";

const ratios = [
  { label: "16:9", value: 16 / 9 },
  { label: "4:3", value: 4 / 3 },
  { label: "1:1", value: 1 },
];

const defaultCode = `import { AspectRatio } from "@/components/ui/aspect-ratio";

export default function AspectRatioDemo() {
  return (
    <div className="w-full max-w-md overflow-hidden rounded-lg border border-border">
      <AspectRatio ratio={16 / 9}>
        <div className="flex h-full w-full items-center justify-center bg-muted text-sm text-muted-foreground">
          16 : 9
        </div>
      </AspectRatio>
    </div>
  );
}`;

const propsRows = [
  { prop: "ratio", type: "number", default: "1", description: "Desired width-to-height ratio (for example, 16 / 9)." },
  { prop: "className", type: "string", default: "undefined", description: "Additional Tailwind utility classes." },
];

export default function AspectRatioDocPage() {
  const [active, setActive] = useState(ratios[0]);

  return (
    <DocPage>
      <DocHeader
        category="Layout & Data"
        title="Aspect Ratio"
        description="Displays media and content within a fixed width-to-height proportion to prevent layout shift."
      />

      <ComponentPreview code={defaultCode}>
        <div className="w-full max-w-md space-y-4">
          <div className="flex justify-center gap-1.5">
            {ratios.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => setActive(item)}
                className={cn(
                  "rounded-md border px-2.5 py-1 font-mono text-xs transition-colors",
                  active.label === item.label
                    ? "border-foreground bg-foreground text-background"
                    : "border-border text-muted-foreground hover:text-foreground"
                )}
              >
                {item.label}
              </button>
            ))}
          </div>
          <div className="overflow-hidden rounded-lg border border-border bg-muted/50">
            <AspectRatio ratio={active.value}>
              <div className="flex h-full w-full items-center justify-center font-mono text-sm text-muted-foreground">
                {active.label}
              </div>
            </AspectRatio>
          </div>
        </div>
      </ComponentPreview>

      <DocSection title="Installation">
        <InstallCommand command="npx elementra-ui add aspect-ratio" />
      </DocSection>

      <DocSection title="API Reference">
        <PropsTable rows={propsRows} />
      </DocSection>
    </DocPage>
  );
}

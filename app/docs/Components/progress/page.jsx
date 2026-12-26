"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/src/components/ui/progress";
import {
  DocPage,
  DocHeader,
  DocSection,
  InstallCommand,
  ComponentPreview,
  PropsTable,
} from "@/components/docs";

const defaultCode = `import { Progress } from "@/components/ui/progress";

export default function ProgressDemo() {
  return (
    <div className="w-full max-w-sm space-y-2">
      <div className="flex justify-between text-xs text-muted-foreground">
        <span>Uploading assets</span>
        <span className="font-mono">64%</span>
      </div>
      <Progress value={64} variant="primary" />
    </div>
  );
}`;

const variantsCode = `import { Progress } from "@/components/ui/progress";

export default function ProgressVariants() {
  return (
    <div className="w-full max-w-sm space-y-4">
      <Progress value={60} variant="default" />
      <Progress value={72} variant="primary" />
      <Progress value={90} variant="success" />
      <Progress value={55} variant="warning" />
      <Progress value={32} variant="danger" />
    </div>
  );
}`;

const sizesCode = `import { Progress } from "@/components/ui/progress";

export default function ProgressSizes() {
  return (
    <div className="w-full max-w-sm space-y-4">
      <Progress value={50} size="xs" variant="default" />
      <Progress value={65} size="sm" variant="default" />
      <Progress value={80} size="md" variant="default" />
      <Progress value={92} size="lg" variant="default" />
    </div>
  );
}`;

const propsRows = [
  { prop: "value", type: "number", default: "0", description: "Current completion value." },
  { prop: "max", type: "number", default: "100", description: "Maximum value representing 100% completion." },
  { prop: "variant", type: '"default" | "primary" | "secondary" | "success" | "warning" | "danger" | "info"', default: '"default"', description: "Color tone of the indicator fill." },
  { prop: "size", type: '"xs" | "sm" | "md" | "lg" | "xl"', default: '"md"', description: "Bar height scale." },
  { prop: "showValue", type: "boolean", default: "false", description: "Renders the numeric percentage below the bar." },
];

export default function ProgressDocPage() {
  const [value, setValue] = useState(64);

  const cycle = () => {
    setValue((prev) => (prev >= 100 ? 15 : Math.min(100, prev + 20)));
  };

  return (
    <DocPage>
      <DocHeader
        category="Overlays & Feedback"
        title="Progress"
        description="Displays an indicator showing the completion progress of a task or metric."
      />

      <ComponentPreview code={defaultCode}>
        <div className="w-full max-w-sm space-y-4">
          <div className="space-y-2">
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>Uploading assets</span>
              <span className="font-mono">{value}%</span>
            </div>
            <Progress value={value} variant="default" />
          </div>
          <Button variant="outline" size="sm" onClick={cycle}>
            Advance progress
          </Button>
        </div>
      </ComponentPreview>

      <DocSection title="Installation">
        <InstallCommand command="npx elementra-ui add progress" />
      </DocSection>

      <DocSection title="Examples" className="space-y-8">
        <ComponentPreview
          title="Variants"
          description="Use semantic colors to reflect status or thresholds."
          code={variantsCode}
        >
          <div className="w-full max-w-sm space-y-4">
            <Progress value={60} variant="default" />
            <Progress value={72} variant="primary" />
            <Progress value={90} variant="success" />
            <Progress value={55} variant="warning" />
            <Progress value={32} variant="danger" />
          </div>
        </ComponentPreview>

        <ComponentPreview
          title="Sizes"
          description="Adjust bar height from hairline to prominent meters."
          code={sizesCode}
        >
          <div className="w-full max-w-sm space-y-4">
            <Progress value={50} size="xs" variant="default" />
            <Progress value={65} size="sm" variant="default" />
            <Progress value={80} size="md" variant="default" />
            <Progress value={92} size="lg" variant="default" />
          </div>
        </ComponentPreview>
      </DocSection>

      <DocSection title="API Reference">
        <PropsTable rows={propsRows} />
      </DocSection>
    </DocPage>
  );
}

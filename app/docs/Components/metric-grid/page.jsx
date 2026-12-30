"use client";

import React from "react";
import { MetricGrid } from "@/src/components/ui/metric-grid";
import {
  DocPage,
  DocHeader,
  DocSection,
  InstallCommand,
  ComponentPreview,
  PropsTable,
} from "@/components/docs";

const items = [
  { label: "Components", value: "105", hint: "9 categories" },
  { label: "Static pages", value: "123", hint: "Prerendered" },
  { label: "P95 latency", value: "212ms", hint: "Last 7 days" },
  { label: "Error rate", value: "0.08%", hint: "HTTP 5xx" },
];

const defaultCode = `import { MetricGrid } from "@/components/ui/metric-grid";

const items = [
  { label: "Components", value: "105", hint: "9 categories" },
  { label: "Static pages", value: "123", hint: "Prerendered" },
  { label: "P95 latency", value: "212ms", hint: "Last 7 days" },
  { label: "Error rate", value: "0.08%", hint: "HTTP 5xx" },
];

export default function MetricGridDemo() {
  return <MetricGrid items={items} columns={4} />;
}`;

const variantsCode = `import { MetricGrid } from "@/components/ui/metric-grid";

export default function MetricGridVariants() {
  return (
    <div className="space-y-6">
      <MetricGrid variant="cards" items={items} columns={4} />
      <MetricGrid variant="minimal" items={items} columns={4} />
      <MetricGrid variant="compact" items={items} columns={4} />
    </div>
  );
}`;

const propsRows = [
  { prop: "items", type: "{ label, value, hint? }[]", default: "[]", description: "Metrics displayed in grid cells." },
  { prop: "columns", type: "2 | 3 | 4", default: "4", description: "Maximum column count on desktop screens." },
  { prop: "variant", type: '"default" | "cards" | "minimal" | "compact"', default: '"default"', description: "Hairline table, separate cards, borderless strip, or dense grid." },
];

export default function MetricGridDocPage() {
  return (
    <DocPage>
      <DocHeader
        category="Data & Analytics"
        title="Metric Grid"
        description="Hairline-bordered responsive strip for presenting multiple operational metrics side by side."
      />

      <ComponentPreview code={defaultCode}>
        <MetricGrid items={items} columns={4} />
      </ComponentPreview>

      <DocSection title="Installation">
        <InstallCommand command="npx elementra-ui add metric-grid" />
      </DocSection>

      <DocSection title="Variants">
        <ComponentPreview code={variantsCode}>
          <div className="w-full space-y-6">
            <div className="space-y-2">
              <p className="font-mono text-[11px] text-muted-foreground">cards</p>
              <MetricGrid variant="cards" items={items} columns={4} />
            </div>
            <div className="space-y-2">
              <p className="font-mono text-[11px] text-muted-foreground">minimal</p>
              <MetricGrid variant="minimal" items={items} columns={4} />
            </div>
            <div className="space-y-2">
              <p className="font-mono text-[11px] text-muted-foreground">compact</p>
              <MetricGrid variant="compact" items={items} columns={4} />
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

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
  { label: "Components", value: "86", hint: "9 categories" },
  { label: "Static pages", value: "100", hint: "Prerendered" },
  { label: "P95 latency", value: "212ms", hint: "Last 7 days" },
  { label: "Error rate", value: "0.08%", hint: "HTTP 5xx" },
];

const defaultCode = `import { MetricGrid } from "@/components/ui/metric-grid";

const items = [
  { label: "Components", value: "86", hint: "9 categories" },
  { label: "Static pages", value: "100", hint: "Prerendered" },
  { label: "P95 latency", value: "212ms", hint: "Last 7 days" },
  { label: "Error rate", value: "0.08%", hint: "HTTP 5xx" },
];

export default function MetricGridDemo() {
  return <MetricGrid items={items} columns={4} />;
}`;

const propsRows = [
  { prop: "items", type: "{ label, value, hint? }[]", default: "[]", description: "Metrics displayed in hairline-divided cells." },
  { prop: "columns", type: "2 | 3 | 4", default: "4", description: "Maximum column count on desktop screens." },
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

      <DocSection title="API Reference">
        <PropsTable rows={propsRows} />
      </DocSection>
    </DocPage>
  );
}

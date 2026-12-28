"use client";

import React from "react";
import { UsageChart } from "@/src/components/ui/usage-chart";
import {
  DocPage,
  DocHeader,
  DocSection,
  InstallCommand,
  ComponentPreview,
  PropsTable,
} from "@/components/docs";

const data = [
  { label: "Monday", shortLabel: "Mon", value: 18400 },
  { label: "Tuesday", shortLabel: "Tue", value: 24900 },
  { label: "Wednesday", shortLabel: "Wed", value: 31200 },
  { label: "Thursday", shortLabel: "Thu", value: 27600 },
  { label: "Friday", shortLabel: "Fri", value: 42100 },
  { label: "Saturday", shortLabel: "Sat", value: 15800 },
  { label: "Sunday", shortLabel: "Sun", value: 19300 },
];

const defaultCode = `import { UsageChart } from "@/components/ui/usage-chart";

export default function UsageChartDemo() {
  return <UsageChart title="Weekly tokens" data={data} className="max-w-lg" />;
}`;

const variantsCode = `import { UsageChart } from "@/components/ui/usage-chart";

export default function UsageChartVariants() {
  return (
    <div className="space-y-6">
      <UsageChart variant="flat" title="Flat surface" data={data} />
      <UsageChart variant="minimal" title="Minimal" data={data} />
      <UsageChart variant="compact" title="Spark bar" data={data} />
    </div>
  );
}`;

const propsRows = [
  { prop: "data", type: "{ label: string; shortLabel?: string; value: number }[]", default: "[]", description: "Bars rendered in chronological order." },
  { prop: "variant", type: '"default" | "flat" | "minimal" | "compact"', default: '"default"', description: "Card framing and chart height." },
  { prop: "title", type: "string", default: '"Token usage"', description: "Header title shown when no bar is hovered." },
  { prop: "total", type: "string | number", default: "sum(data)", description: "Optional override for the summary total." },
  { prop: "unit", type: "string", default: '""', description: "Suffix appended to displayed numbers (e.g. ms)." },
];

export default function UsageChartDocPage() {
  return (
    <DocPage>
      <DocHeader
        category="AI & Agents"
        title="Usage Chart"
        description="Lightweight, dependency-free bar chart card for tracking token usage, request volume, or latency."
      />

      <ComponentPreview code={defaultCode}>
        <UsageChart title="Weekly tokens" data={data} className="max-w-lg" />
      </ComponentPreview>

      <DocSection title="Installation">
        <InstallCommand command="npx elementra-ui add usage-chart" />
      </DocSection>

      <DocSection title="Variants">
        <ComponentPreview code={variantsCode}>
          <div className="w-full max-w-lg space-y-6">
            <UsageChart variant="flat" title="Flat surface" data={data} />
            <UsageChart variant="minimal" title="Minimal" data={data} />
            <UsageChart variant="compact" title="Spark bar" data={data} />
          </div>
        </ComponentPreview>
      </DocSection>

      <DocSection title="API Reference">
        <PropsTable rows={propsRows} />
      </DocSection>
    </DocPage>
  );
}

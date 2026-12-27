"use client";

import React from "react";
import { StatCard } from "@/src/components/ui/stat-card";
import {
  DocPage,
  DocHeader,
  DocSection,
  InstallCommand,
  ComponentPreview,
  PropsTable,
} from "@/components/docs";

const defaultCode = `import { StatCard } from "@/components/ui/stat-card";

export default function StatCardDemo() {
  return (
    <div className="grid w-full max-w-xl gap-3 sm:grid-cols-2">
      <StatCard
        label="Requests (24h)"
        value="48,291"
        delta="+12.4%"
        trend="up"
        sparkline={[22, 28, 25, 34, 30, 42, 48]}
      />
      <StatCard
        label="Median latency"
        value="184ms"
        delta="-6.2%"
        trend="down"
        sparkline={[44, 40, 38, 36, 32, 30, 28]}
      />
    </div>
  );
}`;

const variantsCode = `import { StatCard } from "@/components/ui/stat-card";

export default function StatCardVariants() {
  return (
    <div className="grid w-full max-w-2xl gap-3 sm:grid-cols-3">
      <StatCard variant="flat" size="sm" label="Flat" value="1,204" delta="+3.1%" />
      <StatCard variant="bordered" size="sm" label="Bordered" value="98.4%" />
      <StatCard variant="accent" size="sm" label="Accent" value="$4,812" delta="+8.9%" />
    </div>
  );
}`;

const propsRows = [
  { prop: "variant", type: '"default" | "flat" | "bordered" | "accent"', default: '"default"', description: "Card surface and border treatment." },
  { prop: "size", type: '"sm" | "md" | "lg"', default: '"md"', description: "Padding and numeric value scale." },
  { prop: "label", type: "string", default: "—", description: "Metric label above the headline value." },
  { prop: "value", type: "string | number", default: "—", description: "Primary numeric readout rendered with tabular figures." },
  { prop: "delta", type: "string", default: "undefined", description: "Change indicator chip." },
  { prop: "trend", type: '"up" | "down"', default: '"up"', description: "Controls delta arrow direction and badge tone." },
  { prop: "sparkline", type: "number[]", default: "[]", description: "Optional inline bar sparkline values." },
];

export default function StatCardDocPage() {
  return (
    <DocPage>
      <DocHeader
        category="Data & Analytics"
        title="Stat Card"
        description="Clean KPI card with four surface variants, three sizes, trend delta chips, and inline bar sparklines."
      />

      <ComponentPreview code={defaultCode}>
        <div className="grid w-full max-w-xl gap-3 sm:grid-cols-2">
          <StatCard
            label="Requests (24h)"
            value="48,291"
            delta="+12.4%"
            trend="up"
            sparkline={[22, 28, 25, 34, 30, 42, 48]}
          />
          <StatCard
            label="Median latency"
            value="184ms"
            delta="-6.2%"
            trend="down"
            sparkline={[44, 40, 38, 36, 32, 30, 28]}
          />
        </div>
      </ComponentPreview>

      <DocSection title="Installation">
        <InstallCommand command="npx elementra-ui add stat-card" />
      </DocSection>

      <DocSection title="Variants">
        <ComponentPreview code={variantsCode}>
          <div className="grid w-full max-w-2xl gap-3 sm:grid-cols-3">
            <StatCard variant="flat" size="sm" label="Flat" value="1,204" delta="+3.1%" />
            <StatCard variant="bordered" size="sm" label="Bordered" value="98.4%" />
            <StatCard variant="accent" size="sm" label="Accent" value="$4,812" delta="+8.9%" />
          </div>
        </ComponentPreview>
      </DocSection>

      <DocSection title="API Reference">
        <PropsTable rows={propsRows} />
      </DocSection>
    </DocPage>
  );
}

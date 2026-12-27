"use client";

import React from "react";
import { TokenMeter } from "@/src/components/ui/token-meter";
import {
  DocPage,
  DocHeader,
  DocSection,
  InstallCommand,
  ComponentPreview,
  PropsTable,
} from "@/components/docs";

const sampleSegments = [
  { label: "System", value: 4200 },
  { label: "Files", value: 38400 },
  { label: "Messages", value: 19600 },
  { label: "Output", value: 3200 },
];

const defaultCode = `import { TokenMeter } from "@/components/ui/token-meter";

export default function TokenMeterDemo() {
  return (
    <TokenMeter
      label="Context window"
      limit={128000}
      cost="$0.14"
      segments={[
        { label: "System", value: 4200 },
        { label: "Files", value: 38400 },
        { label: "Messages", value: 19600 },
        { label: "Output", value: 3200 },
      ]}
      className="max-w-lg"
    />
  );
}`;

const variantsCode = `import { TokenMeter } from "@/components/ui/token-meter";

export default function TokenMeterVariants() {
  return (
    <div className="w-full max-w-lg space-y-6">
      <TokenMeter variant="flat" label="Flat surface" limit={128000} segments={segments} />
      <TokenMeter variant="minimal" label="Minimal" limit={128000} segments={segments} />
      <TokenMeter variant="compact" label="Context" used={65400} limit={128000} />
    </div>
  );
}`;

const sizesCode = `import { TokenMeter } from "@/components/ui/token-meter";

export default function TokenMeterSizes() {
  return (
    <div className="w-full max-w-lg space-y-4">
      <TokenMeter size="sm" label="Small" used={42000} limit={128000} />
      <TokenMeter size="md" label="Medium" used={64000} limit={128000} />
      <TokenMeter size="lg" label="Large" used={98000} limit={128000} />
    </div>
  );
}`;

const propsRows = [
  { prop: "used", type: "number", default: "sum(segments)", description: "Total tokens consumed when not using segments." },
  { prop: "limit", type: "number", default: "128000", description: "Maximum context window capacity." },
  { prop: "segments", type: "{ label: string; value: number; color?: string }[]", default: "[]", description: "Optional breakdown segments shown in the bar and legend." },
  { prop: "variant", type: '"default" | "flat" | "minimal" | "compact"', default: '"default"', description: "Container surface and inline layout option." },
  { prop: "size", type: '"sm" | "md" | "lg"', default: '"md"', description: "Bar thickness and container padding." },
  { prop: "cost", type: "string", default: "undefined", description: "Optional formatted cost chip." },
  { prop: "label", type: "string", default: '"Context window"', description: "Heading label on the left." },
];

export default function TokenMeterDocPage() {
  return (
    <DocPage>
      <DocHeader
        category="AI & Agents"
        title="Token Meter"
        description="Context window usage meter with segmented token breakdown, percentage fill, and optional cost readout."
      />

      <ComponentPreview code={defaultCode}>
        <div className="w-full max-w-lg space-y-4">
          <TokenMeter
            label="Context window"
            limit={128000}
            cost="$0.14"
            segments={sampleSegments}
          />
          <TokenMeter label="Near limit" used={114500} limit={128000} />
        </div>
      </ComponentPreview>

      <DocSection title="Installation">
        <InstallCommand command="npx elementra-ui add token-meter" />
      </DocSection>

      <DocSection title="Variants">
        <ComponentPreview code={variantsCode}>
          <div className="w-full max-w-lg space-y-6">
            <TokenMeter variant="flat" label="Flat surface" limit={128000} segments={sampleSegments} />
            <TokenMeter variant="minimal" label="Minimal" limit={128000} segments={sampleSegments} />
            <TokenMeter variant="compact" label="Context" used={65400} limit={128000} />
          </div>
        </ComponentPreview>
      </DocSection>

      <DocSection title="Sizes">
        <ComponentPreview code={sizesCode}>
          <div className="w-full max-w-lg space-y-4">
            <TokenMeter size="sm" label="Small" used={42000} limit={128000} />
            <TokenMeter size="md" label="Medium" used={64000} limit={128000} />
            <TokenMeter size="lg" label="Large" used={98000} limit={128000} />
          </div>
        </ComponentPreview>
      </DocSection>

      <DocSection title="API Reference">
        <PropsTable rows={propsRows} />
      </DocSection>
    </DocPage>
  );
}

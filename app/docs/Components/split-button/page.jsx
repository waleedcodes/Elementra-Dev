"use client";

import React from "react";
import { toast } from "sonner";
import { SplitButton } from "@/src/components/ui/split-button";
import {
  DocPage,
  DocHeader,
  DocSection,
  InstallCommand,
  ComponentPreview,
  PropsTable,
} from "@/components/docs";

const deployOptions = [
  {
    value: "preview",
    label: "Deploy preview",
    description: "Publish only to staging URL",
    onSelect: () => toast("Deploying preview environment"),
  },
  {
    value: "schedule",
    label: "Schedule release",
    description: "Queue for tonight at 00:00 UTC",
    onSelect: () => toast("Release scheduled"),
  },
  {
    value: "rollback",
    label: "Rollback previous",
    description: "Revert to v1.1.0 snapshot",
    onSelect: () => toast("Rolling back to v1.1.0"),
  },
];

const defaultCode = `import { SplitButton } from "@/components/ui/split-button";

export default function DeploySplitButton() {
  return (
    <SplitButton
      label="Deploy production"
      onClick={() => console.log("Deploy")}
      options={options}
    />
  );
}`;

const propsRows = [
  { prop: "label / onClick", type: "string / fn", default: '"Save"', description: "Primary button label and action." },
  { prop: "options", type: "Array<{ value?, label, description?, disabled?, onSelect? }>", default: "[]", description: "Secondary actions opened via chevron button." },
  { prop: "variant", type: '"default" | "outline" | "secondary"', default: '"default"', description: "Button group style." },
  { prop: "size", type: '"sm" | "md" | "lg"', default: '"md"', description: "Control height and padding." },
];

export default function SplitButtonDocPage() {
  return (
    <DocPage>
      <DocHeader
        category="Inputs & Forms"
        title="Split Button"
        description="Primary CTA button paired with an attached dropdown menu of secondary actions."
      />

      <ComponentPreview code={defaultCode} minHeight="min-h-[280px]">
        <div className="flex flex-wrap items-center justify-center gap-4">
          <SplitButton
            label="Deploy production"
            onClick={() => toast.success("Deploying to production")}
            options={deployOptions}
          />
          <SplitButton
            variant="outline"
            label="Export CSV"
            onClick={() => toast("Exporting CSV")}
            options={deployOptions}
          />
        </div>
      </ComponentPreview>

      <DocSection title="Installation">
        <InstallCommand command="npx elementra-ui add split-button" />
      </DocSection>

      <DocSection title="Props">
        <PropsTable rows={propsRows} />
      </DocSection>
    </DocPage>
  );
}

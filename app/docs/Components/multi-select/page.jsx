"use client";

import React, { useState } from "react";
import { MultiSelect } from "@/src/components/ui/multi-select";
import {
  DocPage,
  DocHeader,
  DocSection,
  InstallCommand,
  ComponentPreview,
  PropsTable,
} from "@/components/docs";

const frameworks = [
  { value: "nextjs", label: "Next.js 16" },
  { value: "react", label: "React 19" },
  { value: "tailwind", label: "Tailwind CSS v4" },
  { value: "typescript", label: "TypeScript" },
  { value: "nodejs", label: "Node.js" },
  { value: "postgres", label: "PostgreSQL" },
];

const defaultCode = `import { MultiSelect } from "@/components/ui/multi-select";

export default function MultiSelectDemo() {
  return (
    <MultiSelect
      options={[
        { value: "nextjs", label: "Next.js 16" },
        { value: "react", label: "React 19" },
        { value: "tailwind", label: "Tailwind CSS v4" },
      ]}
      defaultValue={["nextjs", "tailwind"]}
      maxSelected={4}
    />
  );
}`;

const propsRows = [
  { prop: "options", type: "Array<{ value: string, label: string }>", default: "[]", description: "Selectable items." },
  { prop: "value / defaultValue", type: "string[]", default: "[]", description: "Controlled or uncontrolled selected values." },
  { prop: "onChange", type: "(values: string[]) => void", default: "undefined", description: "Triggered when selection changes." },
  { prop: "maxSelected", type: "number", default: "undefined", description: "Maximum allowed selections." },
];

export default function MultiSelectDocPage() {
  const [selected, setSelected] = useState(["nextjs", "tailwind"]);

  return (
    <DocPage>
      <DocHeader
        category="Inputs & Forms"
        title="Multi Select"
        description="Searchable multi-option dropdown with removable chips, select-all/clear controls, and optional selection limits."
      />

      <ComponentPreview code={defaultCode} minHeight="min-h-[280px]">
        <div className="w-full max-w-md">
          <MultiSelect
            options={frameworks}
            value={selected}
            onChange={setSelected}
            maxSelected={4}
            placeholder="Choose stack..."
          />
        </div>
      </ComponentPreview>

      <DocSection title="Installation">
        <InstallCommand command="npx elementra-ui add multi-select" />
      </DocSection>

      <DocSection title="Props">
        <PropsTable rows={propsRows} />
      </DocSection>
    </DocPage>
  );
}

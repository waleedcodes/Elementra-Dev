"use client";

import React, { useState } from "react";
import {
  DocPage,
  DocHeader,
  DocSection,
  InstallCommand,
  ComponentPreview,
  PropsTable,
} from "@/components/docs";

const options = [
  { value: "default", label: "Default", desc: "Balanced spacing for general interfaces." },
  { value: "comfortable", label: "Comfortable", desc: "Extra breathing room for reading views." },
  { value: "compact", label: "Compact", desc: "Denser layout for data-heavy tools." },
];

const defaultCode = `import { useState } from "react";
import { RadioGroup, Radio } from "@/components/ui/radio";

export default function RadioDemo() {
  const [value, setValue] = useState("default");

  return (
    <RadioGroup value={value} onValueChange={setValue}>
      <Radio value="default" label="Default" />
      <Radio value="comfortable" label="Comfortable" />
      <Radio value="compact" label="Compact" />
    </RadioGroup>
  );
}`;

const propsRows = [
  { prop: "value", type: "string", default: "undefined", description: "Currently selected option value." },
  { prop: "onValueChange", type: "(value: string) => void", default: "undefined", description: "Fired when the selected radio changes." },
  { prop: "disabled", type: "boolean", default: "false", description: "Disables the entire radio group." },
];

export default function RadioDocPage() {
  const [value, setValue] = useState("default");

  return (
    <DocPage>
      <DocHeader
        category="Inputs & Forms"
        title="Radio"
        description="A set of mutually exclusive options where only one item can be selected at a time."
      />

      <ComponentPreview code={defaultCode}>
        <div className="w-full max-w-xs space-y-2.5">
          {options.map((opt) => (
            <label key={opt.value} className="flex cursor-pointer items-start gap-2.5">
              <input
                type="radio"
                name="density"
                value={opt.value}
                checked={value === opt.value}
                onChange={() => setValue(opt.value)}
                className="mt-0.5 h-4 w-4 accent-primary"
              />
              <span className="space-y-0.5">
                <span className="block text-sm font-medium text-foreground">{opt.label}</span>
                <span className="block text-xs text-muted-foreground">{opt.desc}</span>
              </span>
            </label>
          ))}
        </div>
      </ComponentPreview>

      <DocSection title="Installation">
        <InstallCommand command="npx elementra-ui add radio" />
      </DocSection>

      <DocSection title="API Reference">
        <PropsTable rows={propsRows} />
      </DocSection>
    </DocPage>
  );
}

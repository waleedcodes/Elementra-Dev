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

const defaultCode = `import { useState } from "react";
import { Checkbox } from "@/components/ui/checkbox";

export default function CheckboxDemo() {
  const [agree, setAgree] = useState(true);

  return (
    <Checkbox
      checked={agree}
      onChange={setAgree}
      label="Accept terms and conditions"
      description="You agree to our Terms of Service and Privacy Policy."
    />
  );
}`;

const propsRows = [
  { prop: "checked", type: "boolean", default: "false", description: "Controlled checked state." },
  { prop: "onChange", type: "(checked: boolean) => void", default: "undefined", description: "Called when the checkbox state changes." },
  { prop: "label", type: "string", default: "undefined", description: "Primary label rendered next to the control." },
  { prop: "description", type: "string", default: "undefined", description: "Optional helper text below the label." },
  { prop: "disabled", type: "boolean", default: "false", description: "Disables interaction when true." },
];

export default function CheckboxDocPage() {
  const [checked, setChecked] = useState(true);

  return (
    <DocPage>
      <DocHeader
        category="Inputs & Forms"
        title="Checkbox"
        description="A control that allows the user to toggle between checked and unchecked states."
      />

      <ComponentPreview code={defaultCode}>
        <label className="flex cursor-pointer items-start gap-3">
          <input
            type="checkbox"
            checked={checked}
            onChange={(e) => setChecked(e.target.checked)}
            className="mt-0.5 h-4 w-4 rounded border-border accent-primary"
          />
          <span className="space-y-0.5">
            <span className="block text-sm font-medium text-foreground">
              Accept terms and conditions
            </span>
            <span className="block text-xs text-muted-foreground">
              You agree to our Terms of Service and Privacy Policy.
            </span>
          </span>
        </label>
      </ComponentPreview>

      <DocSection title="Installation">
        <InstallCommand command="npx elementra-ui add checkbox" />
      </DocSection>

      <DocSection title="API Reference">
        <PropsTable rows={propsRows} />
      </DocSection>
    </DocPage>
  );
}

"use client";

import React from "react";
import { PasswordStrength } from "@/src/components/ui/password-strength";
import {
  DocPage,
  DocHeader,
  DocSection,
  InstallCommand,
  ComponentPreview,
  PropsTable,
} from "@/components/docs";

const defaultCode = `import { PasswordStrength } from "@/components/ui/password-strength";

export default function SignupPassword() {
  return (
    <PasswordStrength
      placeholder="Create a strong password"
      onChange={(value, score) => console.log({ value, score })}
    />
  );
}`;

const propsRows = [
  { prop: "value / defaultValue", type: "string", default: '""', description: "Controlled or uncontrolled password string." },
  { prop: "onChange", type: "(value: string, score: number) => void", default: "undefined", description: "Fires with value and computed score (0–4)." },
  { prop: "rules", type: "Array<{ id, label, test: (v) => boolean }>", default: "DEFAULT_RULES", description: "Custom password validation rules." },
  { prop: "showChecklist", type: "boolean", default: "true", description: "Renders the live pass/fail requirement checklist." },
];

export default function PasswordStrengthDocPage() {
  return (
    <DocPage>
      <DocHeader
        category="Inputs & Forms"
        title="Password Strength"
        description="Real-time password field with visibility toggle, 4-segment strength meter, and customizable rule checklist."
      />

      <ComponentPreview code={defaultCode}>
        <div className="w-full max-w-md">
          <PasswordStrength defaultValue="Elementra2026" />
        </div>
      </ComponentPreview>

      <DocSection title="Installation">
        <InstallCommand command="npx elementra-ui add password-strength" />
      </DocSection>

      <DocSection title="Props">
        <PropsTable rows={propsRows} />
      </DocSection>
    </DocPage>
  );
}

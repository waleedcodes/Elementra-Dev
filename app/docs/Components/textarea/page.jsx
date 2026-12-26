"use client";

import React from "react";
import { Textarea } from "@/src/components/ui/textarea";
import {
  DocPage,
  DocHeader,
  DocSection,
  InstallCommand,
  ComponentPreview,
  PropsTable,
} from "@/components/docs";

const defaultCode = `import { Textarea } from "@/components/ui/textarea";

export default function TextareaDemo() {
  return (
    <Textarea
      placeholder="Write your message here..."
      className="max-w-md"
    />
  );
}`;

const propsRows = [
  { prop: "placeholder", type: "string", default: "undefined", description: "Hint text shown when empty." },
  { prop: "rows", type: "number", default: "3", description: "Initial visible text rows." },
  { prop: "disabled", type: "boolean", default: "false", description: "Disables editing when true." },
  { prop: "className", type: "string", default: "undefined", description: "Additional Tailwind utility classes." },
];

export default function TextareaDocPage() {
  return (
    <DocPage>
      <DocHeader
        category="Inputs & Forms"
        title="Textarea"
        description="A multi-line text input field for longer notes, comments, and descriptions."
      />

      <ComponentPreview code={defaultCode}>
        <Textarea
          placeholder="Write your message here..."
          className="w-full max-w-md"
        />
      </ComponentPreview>

      <DocSection title="Installation">
        <InstallCommand command="npx elementra-ui add textarea" />
      </DocSection>

      <DocSection title="API Reference">
        <PropsTable rows={propsRows} />
      </DocSection>
    </DocPage>
  );
}

"use client";

import React from "react";
import { Label } from "@/src/components/ui/label";
import {
  DocPage,
  DocHeader,
  DocSection,
  InstallCommand,
  ComponentPreview,
  PropsTable,
} from "@/components/docs";

const defaultCode = `import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";

export default function LabelDemo() {
  return (
    <div className="w-full max-w-xs space-y-1.5">
      <Label htmlFor="email">Email address</Label>
      <Input id="email" type="email" placeholder="you@example.com" />
    </div>
  );
}`;

const propsRows = [
  { prop: "htmlFor", type: "string", default: "undefined", description: "Associates the label with a matching input id." },
  { prop: "required", type: "boolean", default: "false", description: "Optional flag to mark required fields." },
  { prop: "className", type: "string", default: "undefined", description: "Additional Tailwind utility classes." },
];

export default function LabelDocPage() {
  return (
    <DocPage>
      <DocHeader
        category="Inputs & Forms"
        title="Label"
        description="Renders an accessible label associated with a form control."
      />

      <ComponentPreview code={defaultCode}>
        <div className="w-full max-w-xs space-y-1.5">
          <Label htmlFor="demo-email">Email address</Label>
          <input
            id="demo-email"
            type="email"
            placeholder="you@example.com"
            className="h-9 w-full rounded-md border border-border bg-background px-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-ring"
          />
        </div>
      </ComponentPreview>

      <DocSection title="Installation">
        <InstallCommand command="npx elementra-ui add label" />
      </DocSection>

      <DocSection title="API Reference">
        <PropsTable rows={propsRows} />
      </DocSection>
    </DocPage>
  );
}

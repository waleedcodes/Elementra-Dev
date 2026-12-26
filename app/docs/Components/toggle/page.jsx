"use client";

import React, { useState } from "react";
import { Bold, Italic, Underline } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  DocPage,
  DocHeader,
  DocSection,
  InstallCommand,
  ComponentPreview,
  PropsTable,
} from "@/components/docs";

const defaultCode = `import { Bold, Italic, Underline } from "lucide-react";
import { Toggle } from "@/components/ui/toggle";

export default function ToggleDemo() {
  return (
    <div className="flex items-center gap-1">
      <Toggle aria-label="Toggle bold">
        <Bold className="h-4 w-4" />
      </Toggle>
      <Toggle aria-label="Toggle italic">
        <Italic className="h-4 w-4" />
      </Toggle>
      <Toggle aria-label="Toggle underline">
        <Underline className="h-4 w-4" />
      </Toggle>
    </div>
  );
}`;

const propsRows = [
  { prop: "pressed", type: "boolean", default: "undefined", description: "Controlled pressed state." },
  { prop: "defaultPressed", type: "boolean", default: "false", description: "Initial pressed state when uncontrolled." },
  { prop: "onPressedChange", type: "(pressed: boolean) => void", default: "undefined", description: "Called when the toggle state changes." },
  { prop: "disabled", type: "boolean", default: "false", description: "Disables toggling when true." },
];

export default function ToggleDocPage() {
  const [active, setActive] = useState({ bold: true, italic: false, underline: false });

  const items = [
    { key: "bold", label: "Toggle bold", Icon: Bold },
    { key: "italic", label: "Toggle italic", Icon: Italic },
    { key: "underline", label: "Toggle underline", Icon: Underline },
  ];

  return (
    <DocPage>
      <DocHeader
        category="Inputs & Forms"
        title="Toggle"
        description="A two-state button that can be either on or off, ideal for formatting toolbars."
      />

      <ComponentPreview code={defaultCode}>
        <div className="flex items-center gap-1">
          {items.map(({ key, label, Icon }) => (
            <button
              key={key}
              type="button"
              aria-label={label}
              aria-pressed={active[key]}
              onClick={() => setActive((prev) => ({ ...prev, [key]: !prev[key] }))}
              className={cn(
                "inline-flex h-9 w-9 items-center justify-center rounded-md border text-sm transition-colors",
                active[key]
                  ? "border-border bg-muted text-foreground"
                  : "border-transparent text-muted-foreground hover:bg-muted/60 hover:text-foreground"
              )}
            >
              <Icon className="h-4 w-4" />
            </button>
          ))}
        </div>
      </ComponentPreview>

      <DocSection title="Installation">
        <InstallCommand command="npx elementra-ui add toggle" />
      </DocSection>

      <DocSection title="API Reference">
        <PropsTable rows={propsRows} />
      </DocSection>
    </DocPage>
  );
}

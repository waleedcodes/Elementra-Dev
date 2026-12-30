"use client";

import React, { useState } from "react";
import { toast } from "sonner";
import { InlineEdit } from "@/src/components/ui/inline-edit";
import {
  DocPage,
  DocHeader,
  DocSection,
  InstallCommand,
  ComponentPreview,
  PropsTable,
} from "@/components/docs";

const defaultCode = `import { InlineEdit } from "@/components/ui/inline-edit";

export default function InlineEditDemo() {
  return (
    <InlineEdit
      defaultValue="Q1 Product Roadmap"
      validate={(val) => (!val ? "Title cannot be empty" : null)}
      onSave={(next) => console.log("Saved:", next)}
    />
  );
}`;

const propsRows = [
  { prop: "value / defaultValue", type: "string", default: '""', description: "Controlled or uncontrolled text value." },
  { prop: "onSave", type: "(value: string) => void | Promise<void>", default: "undefined", description: "Invoked when confirmed with Enter or Save." },
  { prop: "multiline", type: "boolean", default: "false", description: "Renders a textarea (Cmd/Ctrl+Enter to save)." },
  { prop: "validate", type: "(value: string) => string | null", default: "undefined", description: "Returns an inline error message to block saving." },
  { prop: "showActions", type: "boolean", default: "true", description: "Displays Save / Cancel icon buttons; hides & saves on blur when false." },
];

export default function InlineEditDocPage() {
  const [title, setTitle] = useState("Q1 Product Roadmap");
  const [note, setNote] = useState("Ship v1.2.0 components, update docs, and record release demos.");

  return (
    <DocPage>
      <DocHeader
        category="Inputs & Forms"
        title="Inline Edit"
        description="Click-to-edit title and description control with Enter save, Escape cancel, and inline validation."
      />

      <ComponentPreview code={defaultCode}>
        <div className="w-full max-w-md space-y-5 rounded-xl border border-border bg-card p-5">
          <div className="space-y-1">
            <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
              Project title (click to edit)
            </span>
            <InlineEdit
              value={title}
              validate={(val) => (!val ? "Title cannot be empty" : null)}
              onSave={(next) => {
                setTitle(next);
                toast("Title updated");
              }}
              className="text-base font-semibold"
            />
          </div>
          <div className="space-y-1">
            <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
              Notes (Cmd/Ctrl+Enter saves)
            </span>
            <InlineEdit
              multiline
              value={note}
              onSave={(next) => {
                setNote(next);
                toast("Notes saved");
              }}
            />
          </div>
        </div>
      </ComponentPreview>

      <DocSection title="Installation">
        <InstallCommand command="npx elementra-ui add inline-edit" />
      </DocSection>

      <DocSection title="Props">
        <PropsTable rows={propsRows} />
      </DocSection>
    </DocPage>
  );
}

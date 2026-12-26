"use client";

import React, { useState } from "react";
import { ChevronsUpDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Collapsible,
  CollapsibleTrigger,
  CollapsibleContent,
} from "@/src/components/ui/collapsible";
import {
  DocPage,
  DocHeader,
  DocSection,
  InstallCommand,
  ComponentPreview,
  PropsTable,
} from "@/components/docs";

const defaultCode = `import { useState } from "react";
import { ChevronsUpDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Collapsible,
  CollapsibleTrigger,
  CollapsibleContent,
} from "@/components/ui/collapsible";

export default function CollapsibleDemo() {
  const [open, setOpen] = useState(false);

  return (
    <Collapsible open={open} onOpenChange={setOpen} className="w-full max-w-sm space-y-2">
      <div className="flex items-center justify-between px-1">
        <h4 className="text-sm font-medium">3 packages installed</h4>
        <CollapsibleTrigger asChild>
          <Button variant="ghost" size="icon" className="h-8 w-8">
            <ChevronsUpDown className="h-4 w-4" />
            <span className="sr-only">Toggle</span>
          </Button>
        </CollapsibleTrigger>
      </div>
      <div className="rounded-md border border-border px-3 py-2 font-mono text-xs">
        elementra-ui
      </div>
      <CollapsibleContent className="space-y-2">
        <div className="rounded-md border border-border px-3 py-2 font-mono text-xs">
          lucide-react
        </div>
        <div className="rounded-md border border-border px-3 py-2 font-mono text-xs">
          tailwind-merge
        </div>
      </CollapsibleContent>
    </Collapsible>
  );
}`;

const propsRows = [
  { prop: "open", type: "boolean", default: "undefined", description: "Controlled expanded state." },
  { prop: "onOpenChange", type: "(open: boolean) => void", default: "undefined", description: "Called when the collapsible toggles." },
  { prop: "defaultOpen", type: "boolean", default: "false", description: "Initial open state when uncontrolled." },
  { prop: "disabled", type: "boolean", default: "false", description: "Prevents toggling when true." },
];

export default function CollapsibleDocPage() {
  const [open, setOpen] = useState(false);

  return (
    <DocPage>
      <DocHeader
        category="Layout & Data"
        title="Collapsible"
        description="An interactive disclosure component that expands and collapses a single panel of content."
      />

      <ComponentPreview code={defaultCode}>
        <Collapsible open={open} onOpenChange={setOpen} className="w-full max-w-sm space-y-2">
          <div className="flex items-center justify-between px-1">
            <h4 className="text-sm font-medium text-foreground">3 packages installed</h4>
            <CollapsibleTrigger asChild>
              <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                <ChevronsUpDown className="h-4 w-4" />
                <span className="sr-only">Toggle</span>
              </Button>
            </CollapsibleTrigger>
          </div>
          <div className="rounded-md border border-border px-3 py-2 font-mono text-xs text-foreground">
            elementra-ui
          </div>
          <CollapsibleContent className="space-y-2">
            <div className="rounded-md border border-border px-3 py-2 font-mono text-xs text-foreground">
              lucide-react
            </div>
            <div className="rounded-md border border-border px-3 py-2 font-mono text-xs text-foreground">
              tailwind-merge
            </div>
          </CollapsibleContent>
        </Collapsible>
      </ComponentPreview>

      <DocSection title="Installation">
        <InstallCommand command="npx elementra-ui add collapsible" />
      </DocSection>

      <DocSection title="API Reference">
        <PropsTable rows={propsRows} />
      </DocSection>
    </DocPage>
  );
}

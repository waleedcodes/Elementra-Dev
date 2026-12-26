"use client";

import React, { useState } from "react";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DocPage,
  DocHeader,
  DocSection,
  InstallCommand,
  ComponentPreview,
  PropsTable,
} from "@/components/docs";

const defaultCode = `import {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";

export default function SheetDemo() {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline">Open sheet</Button>
      </SheetTrigger>
      <SheetContent side="right">
        <SheetHeader>
          <SheetTitle>Settings</SheetTitle>
          <SheetDescription>
            Update workspace preferences without leaving the page.
          </SheetDescription>
        </SheetHeader>
      </SheetContent>
    </Sheet>
  );
}`;

const propsRows = [
  { prop: "side", type: '"top" | "right" | "bottom" | "left"', default: '"right"', description: "Edge from which the sheet slides in." },
  { prop: "open", type: "boolean", default: "undefined", description: "Controlled open state." },
  { prop: "onOpenChange", type: "(open: boolean) => void", default: "undefined", description: "Fired when the sheet opens or closes." },
];

export default function SheetDocPage() {
  const [open, setOpen] = useState(false);

  return (
    <DocPage>
      <DocHeader
        category="Overlays & Feedback"
        title="Sheet"
        description="A slide-over overlay panel that complements the main screen content."
      />

      <ComponentPreview code={defaultCode} previewClassName="relative overflow-hidden">
        <Button variant="outline" size="sm" onClick={() => setOpen(true)}>
          Open sheet
        </Button>
        {open && (
          <div className="absolute inset-0 z-20 flex justify-end bg-black/30">
            <div className="relative h-full w-64 border-l border-border bg-background p-5 shadow-lg">
              <button
                type="button"
                aria-label="Close sheet"
                onClick={() => setOpen(false)}
                className="absolute right-3 top-3 rounded p-1 text-muted-foreground hover:bg-muted hover:text-foreground"
              >
                <X className="h-4 w-4" />
              </button>
              <h4 className="text-sm font-medium text-foreground">Settings</h4>
              <p className="mt-1.5 text-xs leading-5 text-muted-foreground">
                Update workspace preferences without leaving the page.
              </p>
            </div>
          </div>
        )}
      </ComponentPreview>

      <DocSection title="Installation">
        <InstallCommand command="npx elementra-ui add sheet" />
      </DocSection>

      <DocSection title="API Reference">
        <PropsTable rows={propsRows} />
      </DocSection>
    </DocPage>
  );
}

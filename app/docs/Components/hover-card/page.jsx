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

const defaultCode = `import {
  HoverCard,
  HoverCardTrigger,
  HoverCardContent,
} from "@/components/ui/hover-card";

export default function HoverCardDemo() {
  return (
    <HoverCard>
      <HoverCardTrigger asChild>
        <button className="text-sm font-medium underline underline-offset-4">
          @elementra-ui
        </button>
      </HoverCardTrigger>
      <HoverCardContent className="w-72 p-4">
        <div className="space-y-1">
          <h4 className="text-sm font-medium">Elementra UI</h4>
          <p className="text-xs text-muted-foreground">
            Open-source React components built with Tailwind CSS.
          </p>
        </div>
      </HoverCardContent>
    </HoverCard>
  );
}`;

const propsRows = [
  { prop: "openDelay", type: "number", default: "200", description: "Milliseconds before the card opens on hover." },
  { prop: "closeDelay", type: "number", default: "150", description: "Milliseconds before the card closes after leaving." },
  { prop: "side", type: '"top" | "bottom" | "left" | "right"', default: '"bottom"', description: "Preferred side relative to the trigger." },
];

export default function HoverCardDocPage() {
  const [open, setOpen] = useState(false);

  return (
    <DocPage>
      <DocHeader
        category="Overlays & Feedback"
        title="Hover Card"
        description="Shows a contextual preview card when a user hovers over or focuses a link or trigger."
      />

      <ComponentPreview code={defaultCode} className="[&>div]:overflow-visible">
        <div
          className="relative inline-block"
          onMouseEnter={() => setOpen(true)}
          onMouseLeave={() => setOpen(false)}
        >
          <button
            type="button"
            onFocus={() => setOpen(true)}
            onBlur={() => setOpen(false)}
            className="text-sm font-medium text-foreground underline underline-offset-4"
          >
            @elementra-ui
          </button>
          {open && (
            <div className="absolute left-1/2 top-full z-20 mt-2 w-64 -translate-x-1/2 rounded-lg border border-border bg-background p-4 text-left shadow-md">
              <h4 className="text-sm font-medium text-foreground">Elementra UI</h4>
              <p className="mt-1 text-xs leading-5 text-muted-foreground">
                Open-source React components built with Tailwind CSS.
              </p>
            </div>
          )}
        </div>
      </ComponentPreview>

      <DocSection title="Installation">
        <InstallCommand command="npx elementra-ui add hover-card" />
      </DocSection>

      <DocSection title="API Reference">
        <PropsTable rows={propsRows} />
      </DocSection>
    </DocPage>
  );
}

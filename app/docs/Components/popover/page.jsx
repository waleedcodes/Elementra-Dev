"use client";

import React from "react";
import { Copy } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverTrigger,
  PopoverContent,
} from "@/src/components/ui/popover";
import {
  DocPage,
  DocHeader,
  DocSection,
  InstallCommand,
  ComponentPreview,
  PropsTable,
} from "@/components/docs";

const defaultCode = `import { Popover, PopoverTrigger, PopoverContent } from "@/components/ui/popover";
import { Button } from "@/components/ui/button";

export default function PopoverDemo() {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline">Dimensions</Button>
      </PopoverTrigger>
      <PopoverContent className="w-72 p-4 space-y-3">
        <div>
          <h4 className="text-sm font-medium">Dimensions</h4>
          <p className="text-xs text-muted-foreground">Set dimensions for the layer.</p>
        </div>
        <div className="grid grid-cols-2 gap-2 text-xs">
          <label className="space-y-1">
            <span className="font-medium">Width</span>
            <input defaultValue="100%" className="h-8 w-full rounded-md border border-border bg-background px-2" />
          </label>
          <label className="space-y-1">
            <span className="font-medium">Height</span>
            <input defaultValue="320px" className="h-8 w-full rounded-md border border-border bg-background px-2" />
          </label>
        </div>
      </PopoverContent>
    </Popover>
  );
}`;

const shareCode = `import { Popover, PopoverTrigger, PopoverContent } from "@/components/ui/popover";
import { Button } from "@/components/ui/button";

export default function SharePopover() {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline">Share link</Button>
      </PopoverTrigger>
      <PopoverContent className="w-80 p-4 space-y-3">
        <p className="text-sm font-medium">Copy link</p>
        <div className="flex gap-2">
          <input
            readOnly
            value="https://elementra-ui.vercel.app/docs"
            className="h-8 flex-1 rounded-md border border-border bg-muted px-2 font-mono text-xs"
          />
          <Button size="sm">Copy</Button>
        </div>
      </PopoverContent>
    </Popover>
  );
}`;

const propsRows = [
  { prop: "open", type: "boolean", default: "undefined", description: "Controlled open state of the popover." },
  { prop: "onOpenChange", type: "(open: boolean) => void", default: "undefined", description: "Called when the popover opens or closes." },
  { prop: "side", type: '"top" | "right" | "bottom" | "left"', default: '"bottom"', description: "Preferred side relative to the trigger." },
  { prop: "align", type: '"start" | "center" | "end"', default: '"center"', description: "Alignment along the trigger axis." },
  { prop: "offset", type: "number", default: "8", description: "Pixel gap between trigger and popover content." },
];

export default function PopoverDocPage() {
  return (
    <DocPage>
      <DocHeader
        category="Overlays & Feedback"
        title="Popover"
        description="Displays rich interactive content in a floating panel triggered on click."
      />

      <ComponentPreview code={defaultCode}>
        <Popover>
          <PopoverTrigger asChild>
            <Button variant="outline">Dimensions</Button>
          </PopoverTrigger>
          <PopoverContent className="w-72 space-y-3 p-4">
            <div>
              <h4 className="text-sm font-medium text-foreground">Dimensions</h4>
              <p className="text-xs text-muted-foreground">Set dimensions for the layer.</p>
            </div>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <label className="space-y-1">
                <span className="font-medium text-foreground">Width</span>
                <input
                  defaultValue="100%"
                  className="h-8 w-full rounded-md border border-border bg-background px-2 text-foreground"
                />
              </label>
              <label className="space-y-1">
                <span className="font-medium text-foreground">Height</span>
                <input
                  defaultValue="320px"
                  className="h-8 w-full rounded-md border border-border bg-background px-2 text-foreground"
                />
              </label>
            </div>
          </PopoverContent>
        </Popover>
      </ComponentPreview>

      <DocSection title="Installation">
        <InstallCommand command="npx elementra-ui add popover" />
      </DocSection>

      <DocSection title="Examples">
        <ComponentPreview
          title="Share link"
          description="Combine a read-only input with a quick copy button."
          code={shareCode}
        >
          <Popover>
            <PopoverTrigger asChild>
              <Button variant="outline">Share link</Button>
            </PopoverTrigger>
            <PopoverContent className="w-80 space-y-3 p-4">
              <p className="text-sm font-medium text-foreground">Copy link</p>
              <div className="flex gap-2">
                <input
                  readOnly
                  value="https://elementra-ui.vercel.app/docs"
                  className="h-8 flex-1 rounded-md border border-border bg-muted px-2 font-mono text-xs text-foreground"
                />
                <Button
                  size="sm"
                  onClick={() => {
                    navigator.clipboard?.writeText("https://elementra-ui.vercel.app/docs");
                    toast.success("Link copied");
                  }}
                >
                  <Copy className="h-3.5 w-3.5" />
                </Button>
              </div>
            </PopoverContent>
          </Popover>
        </ComponentPreview>
      </DocSection>

      <DocSection title="API Reference">
        <PropsTable rows={propsRows} />
      </DocSection>
    </DocPage>
  );
}

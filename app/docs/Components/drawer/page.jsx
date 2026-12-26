"use client";

import React from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  Drawer,
  DrawerTrigger,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerDescription,
  DrawerFooter,
  DrawerClose,
} from "@/src/components/ui/drawer";
import {
  DocPage,
  DocHeader,
  DocSection,
  InstallCommand,
  ComponentPreview,
  PropsTable,
} from "@/components/docs";

const defaultCode = `import {
  Drawer,
  DrawerTrigger,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerDescription,
  DrawerFooter,
  DrawerClose,
} from "@/components/ui/drawer";
import { Button } from "@/components/ui/button";

export default function DrawerDemo() {
  return (
    <Drawer position="bottom">
      <DrawerTrigger asChild>
        <Button variant="outline">Open drawer</Button>
      </DrawerTrigger>
      <DrawerContent position="bottom">
        <DrawerHeader>
          <DrawerTitle>Export settings</DrawerTitle>
          <DrawerDescription>Choose a format before downloading.</DrawerDescription>
        </DrawerHeader>
        <div className="p-4 text-sm text-muted-foreground">
          Exports include all visible columns and active filters.
        </div>
        <DrawerFooter>
          <Button size="sm">Export CSV</Button>
          <DrawerClose asChild>
            <Button variant="outline" size="sm">Cancel</Button>
          </DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}`;

const propsRows = [
  { prop: "position", type: '"bottom" | "top" | "left" | "right"', default: '"bottom"', description: "Screen edge from which the drawer enters." },
  { prop: "open", type: "boolean", default: "undefined", description: "Controlled open state." },
  { prop: "onOpenChange", type: "(open: boolean) => void", default: "undefined", description: "Fired when the drawer opens or closes." },
];

export default function DrawerDocPage() {
  return (
    <DocPage>
      <DocHeader
        category="Overlays & Feedback"
        title="Drawer"
        description="A sliding overlay panel anchored to any edge of the viewport."
      />

      <ComponentPreview code={defaultCode}>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Drawer position="bottom">
            <DrawerTrigger asChild>
              <Button variant="outline">Bottom drawer</Button>
            </DrawerTrigger>
            <DrawerContent position="bottom">
              <DrawerHeader>
                <DrawerTitle>Export settings</DrawerTitle>
                <DrawerDescription>
                  Choose a format before downloading.
                </DrawerDescription>
              </DrawerHeader>
              <div className="px-4 py-2 text-sm text-muted-foreground">
                Exports include all visible columns and active filters.
              </div>
              <DrawerFooter>
                <DrawerClose asChild>
                  <Button size="sm" onClick={() => toast.success("Export started")}>
                    Export CSV
                  </Button>
                </DrawerClose>
                <DrawerClose asChild>
                  <Button variant="outline" size="sm">Cancel</Button>
                </DrawerClose>
              </DrawerFooter>
            </DrawerContent>
          </Drawer>

          <Drawer position="right">
            <DrawerTrigger asChild>
              <Button variant="outline">Right drawer</Button>
            </DrawerTrigger>
            <DrawerContent position="right" className="max-w-sm">
              <DrawerHeader>
                <DrawerTitle>Filters</DrawerTitle>
                <DrawerDescription>
                  Narrow down results without leaving the page.
                </DrawerDescription>
              </DrawerHeader>
              <div className="flex-1 p-4 text-sm text-muted-foreground">
                Add filter controls here.
              </div>
              <DrawerFooter>
                <DrawerClose asChild>
                  <Button size="sm" onClick={() => toast.success("Filters applied")}>
                    Apply
                  </Button>
                </DrawerClose>
                <DrawerClose asChild>
                  <Button variant="ghost" size="sm">Close</Button>
                </DrawerClose>
              </DrawerFooter>
            </DrawerContent>
          </Drawer>
        </div>
      </ComponentPreview>

      <DocSection title="Installation">
        <InstallCommand command="npx elementra-ui add drawer" />
      </DocSection>

      <DocSection title="API Reference">
        <PropsTable rows={propsRows} />
      </DocSection>
    </DocPage>
  );
}

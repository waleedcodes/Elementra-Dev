"use client";

import React, { useState } from "react";
import { toast } from "sonner";
import {
  DocPage,
  DocHeader,
  DocSection,
  InstallCommand,
  ComponentPreview,
  PropsTable,
} from "@/components/docs";

const defaultCode = `import {
  ContextMenu,
  ContextMenuTrigger,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSeparator,
} from "@/components/ui/context-menu";

export default function ContextMenuDemo() {
  return (
    <ContextMenu>
      <ContextMenuTrigger className="flex h-36 w-72 items-center justify-center rounded-lg border border-dashed border-border text-sm text-muted-foreground">
        Right-click here
      </ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuItem>Back</ContextMenuItem>
        <ContextMenuItem>Forward</ContextMenuItem>
        <ContextMenuItem>Reload</ContextMenuItem>
        <ContextMenuSeparator />
        <ContextMenuItem>Inspect</ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  );
}`;

const partsRows = [
  { prop: "ContextMenu", type: "component", default: "—", description: "Root provider coordinating menu position and state." },
  { prop: "ContextMenuTrigger", type: "component", default: "—", description: "Target region that listens for contextmenu events." },
  { prop: "ContextMenuContent", type: "component", default: "—", description: "Menu surface rendered at pointer coordinates." },
  { prop: "ContextMenuItem", type: "component", default: "—", description: "Selectable menu action." },
  { prop: "ContextMenuSeparator", type: "component", default: "—", description: "Horizontal divider between item groups." },
];

export default function ContextMenuDocPage() {
  const [pos, setPos] = useState(null);

  return (
    <DocPage>
      <DocHeader
        category="Navigation"
        title="Context Menu"
        description="Displays a contextual menu anchored to the pointer on right-click."
      />

      <ComponentPreview code={defaultCode}>
        <div
          onContextMenu={(e) => {
            e.preventDefault();
            const rect = e.currentTarget.getBoundingClientRect();
            setPos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
          }}
          onClick={() => setPos(null)}
          className="relative flex h-40 w-full max-w-sm select-none items-center justify-center rounded-lg border border-dashed border-border text-sm text-muted-foreground"
        >
          Right-click inside this area
          {pos && (
            <div
              style={{ left: pos.x, top: pos.y }}
              className="absolute z-20 w-44 rounded-md border border-border bg-background p-1 text-left text-xs shadow-md"
            >
              {["Back", "Forward", "Reload"].map((label) => (
                <button
                  key={label}
                  type="button"
                  onClick={() => {
                    toast(label);
                    setPos(null);
                  }}
                  className="block w-full rounded px-2.5 py-1.5 text-left text-foreground hover:bg-muted"
                >
                  {label}
                </button>
              ))}
              <div className="my-1 h-px bg-border" />
              <button
                type="button"
                onClick={() => {
                  toast("Inspect");
                  setPos(null);
                }}
                className="block w-full rounded px-2.5 py-1.5 text-left text-foreground hover:bg-muted"
              >
                Inspect
              </button>
            </div>
          )}
        </div>
      </ComponentPreview>

      <DocSection title="Installation">
        <InstallCommand command="npx elementra-ui add context-menu" />
      </DocSection>

      <DocSection title="API Reference">
        <PropsTable title="Subcomponents" rows={partsRows} />
      </DocSection>
    </DocPage>
  );
}

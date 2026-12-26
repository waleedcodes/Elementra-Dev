"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { toast } from "sonner";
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
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuItem,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";

export default function DropdownMenuDemo() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuLabel>Account</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem>Profile</DropdownMenuItem>
        <DropdownMenuItem>Billing</DropdownMenuItem>
        <DropdownMenuItem>Settings</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}`;

const partsRows = [
  { prop: "DropdownMenu", type: "component", default: "—", description: "Root controller for menu open state." },
  { prop: "DropdownMenuTrigger", type: "component", default: "—", description: "Button or element that toggles the menu." },
  { prop: "DropdownMenuContent", type: "component", default: "—", description: "Floating container for items and separators." },
  { prop: "DropdownMenuItem", type: "component", default: "—", description: "Individual clickable action." },
  { prop: "DropdownMenuLabel", type: "component", default: "—", description: "Non-interactive heading for a group of items." },
];

export default function DropdownMenuDocPage() {
  const [open, setOpen] = useState(false);

  return (
    <DocPage>
      <DocHeader
        category="Navigation"
        title="Dropdown Menu"
        description="Displays a list of actions or options revealed by clicking a trigger button."
      />

      <ComponentPreview code={defaultCode} className="[&>div]:overflow-visible">
        <div className="relative inline-block">
          <Button variant="outline" size="sm" onClick={() => setOpen((o) => !o)}>
            Account menu
            <ChevronDown className="ml-1.5 h-3.5 w-3.5" />
          </Button>
          {open && (
            <div className="absolute left-0 top-full z-20 mt-1.5 w-44 rounded-md border border-border bg-background p-1 text-xs shadow-md">
              <div className="px-2.5 py-1.5 text-[11px] font-medium text-muted-foreground">
                Account
              </div>
              <div className="my-1 h-px bg-border" />
              {["Profile", "Billing", "Settings"].map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => {
                    toast(item);
                    setOpen(false);
                  }}
                  className="block w-full rounded px-2.5 py-1.5 text-left text-foreground hover:bg-muted"
                >
                  {item}
                </button>
              ))}
            </div>
          )}
        </div>
      </ComponentPreview>

      <DocSection title="Installation">
        <InstallCommand command="npx elementra-ui add dropdown-menu" />
      </DocSection>

      <DocSection title="API Reference">
        <PropsTable title="Subcomponents" rows={partsRows} />
      </DocSection>
    </DocPage>
  );
}

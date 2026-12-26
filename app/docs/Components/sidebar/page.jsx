"use client";

import React from "react";
import { Home, FileText, Settings } from "lucide-react";
import {
  DocPage,
  DocHeader,
  DocSection,
  InstallCommand,
  ComponentPreview,
  PropsTable,
} from "@/components/docs";

const defaultCode = `import {
  Sidebar,
  SidebarHeader,
  SidebarBrand,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarFooter,
} from "@/components/ui/sidebar";

export default function SidebarDemo() {
  return (
    <Sidebar>
      <SidebarHeader>
        <SidebarBrand>Workspace</SidebarBrand>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          <SidebarMenuItem>Overview</SidebarMenuItem>
          <SidebarMenuItem>Documents</SidebarMenuItem>
          <SidebarMenuItem>Settings</SidebarMenuItem>
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter>v0.1.7</SidebarFooter>
    </Sidebar>
  );
}`;

const partsRows = [
  { prop: "Sidebar", type: "component", default: "—", description: "Root collapsible navigation shell." },
  { prop: "SidebarHeader", type: "component", default: "—", description: "Top brand or workspace switcher slot." },
  { prop: "SidebarContent", type: "component", default: "—", description: "Scrollable navigation groups container." },
  { prop: "SidebarMenuItem", type: "component", default: "—", description: "Individual link or action row." },
  { prop: "SidebarFooter", type: "component", default: "—", description: "Bottom utility links or profile row." },
];

export default function SidebarDocPage() {
  return (
    <DocPage>
      <DocHeader
        category="Navigation"
        title="Sidebar"
        description="A persistent, collapsible side navigation rail for applications and documentation."
      />

      <ComponentPreview code={defaultCode}>
        <div className="flex h-56 w-52 flex-col justify-between rounded-lg border border-border bg-muted/20 p-3 text-sm">
          <div className="space-y-4">
            <div className="px-2 text-xs font-semibold text-foreground">
              Workspace
            </div>
            <nav className="space-y-1 text-xs">
              <div className="flex items-center gap-2 rounded-md bg-muted px-2 py-1.5 font-medium text-foreground">
                <Home className="h-3.5 w-3.5" /> Overview
              </div>
              <div className="flex items-center gap-2 rounded-md px-2 py-1.5 text-muted-foreground">
                <FileText className="h-3.5 w-3.5" /> Documents
              </div>
              <div className="flex items-center gap-2 rounded-md px-2 py-1.5 text-muted-foreground">
                <Settings className="h-3.5 w-3.5" /> Settings
              </div>
            </nav>
          </div>
          <div className="border-t border-border pt-2 px-2 font-mono text-[11px] text-muted-foreground">
            v0.1.7
          </div>
        </div>
      </ComponentPreview>

      <DocSection title="Installation">
        <InstallCommand command="npx elementra-ui add sidebar" />
      </DocSection>

      <DocSection title="API Reference">
        <PropsTable title="Subcomponents" rows={partsRows} />
      </DocSection>
    </DocPage>
  );
}

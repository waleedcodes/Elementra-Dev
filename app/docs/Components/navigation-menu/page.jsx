"use client";

import React from "react";
import {
  DocPage,
  DocHeader,
  DocSection,
  InstallCommand,
  ComponentPreview,
  PropsTable,
} from "@/components/docs";

const defaultCode = `import {
  NavigationMenu,
  NavigationMenuList,
  NavigationMenuItem,
  NavigationMenuTrigger,
  NavigationMenuContent,
  NavigationMenuLink,
} from "@/components/ui/navigation-menu";

export default function NavigationMenuDemo() {
  return (
    <NavigationMenu>
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuLink href="/docs">Documentation</NavigationMenuLink>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuLink href="/docs/Components/button">Components</NavigationMenuLink>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuLink href="/docs/Installation">Installation</NavigationMenuLink>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  );
}`;

const partsRows = [
  { prop: "NavigationMenu", type: "nav", default: "—", description: "Root accessible navigation landmark." },
  { prop: "NavigationMenuList", type: "ul", default: "—", description: "Horizontal list of top-level items." },
  { prop: "NavigationMenuItem", type: "li", default: "—", description: "Single navigation entry." },
  { prop: "NavigationMenuLink", type: "a", default: "—", description: "Styled navigation anchor." },
];

export default function NavigationMenuDocPage() {
  return (
    <DocPage>
      <DocHeader
        category="Navigation"
        title="Navigation Menu"
        description="A structured collection of links for primary site or application navigation."
      />

      <ComponentPreview code={defaultCode}>
        <nav className="flex items-center gap-1 rounded-lg border border-border bg-background p-1">
          {["Documentation", "Components", "Installation"].map((label) => (
            <span
              key={label}
              className="cursor-pointer rounded-md px-3 py-1.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              {label}
            </span>
          ))}
        </nav>
      </ComponentPreview>

      <DocSection title="Installation">
        <InstallCommand command="npx elementra-ui add navigation-menu" />
      </DocSection>

      <DocSection title="API Reference">
        <PropsTable title="Subcomponents" rows={partsRows} />
      </DocSection>
    </DocPage>
  );
}

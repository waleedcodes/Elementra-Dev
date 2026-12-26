"use client";

import React from "react";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbSeparator,
} from "@/src/components/ui/breadcrumb";
import {
  DocPage,
  DocHeader,
  DocSection,
  InstallCommand,
  ComponentPreview,
  PropsTable,
} from "@/components/docs";

const defaultCode = `import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

export default function BreadcrumbDemo() {
  return (
    <Breadcrumb>
      <BreadcrumbItem>
        <BreadcrumbLink href="/">Home</BreadcrumbLink>
      </BreadcrumbItem>
      <BreadcrumbSeparator />
      <BreadcrumbItem>
        <BreadcrumbLink href="/docs">Docs</BreadcrumbLink>
      </BreadcrumbItem>
      <BreadcrumbSeparator />
      <BreadcrumbItem>
        <span className="font-medium text-foreground">Breadcrumb</span>
      </BreadcrumbItem>
    </Breadcrumb>
  );
}`;

const propsRows = [
  { prop: "Breadcrumb", type: "nav", default: "—", description: "Root landmark container for the path trail." },
  { prop: "BreadcrumbItem", type: "li", default: "—", description: "Wraps an individual path segment." },
  { prop: "BreadcrumbLink", type: "a", default: "—", description: "Interactive link to an ancestor route." },
  { prop: "BreadcrumbSeparator", type: "li", default: "—", description: "Visual delimiter between segments." },
];

export default function BreadcrumbDocPage() {
  return (
    <DocPage>
      <DocHeader
        category="Navigation"
        title="Breadcrumb"
        description="Displays the hierarchical path to the current resource using links and separators."
      />

      <ComponentPreview code={defaultCode}>
        <Breadcrumb>
          <BreadcrumbItem>
            <BreadcrumbLink href="/">Home</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbLink href="/docs">Docs</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <span className="font-medium text-foreground">Breadcrumb</span>
          </BreadcrumbItem>
        </Breadcrumb>
      </ComponentPreview>

      <DocSection title="Installation">
        <InstallCommand command="npx elementra-ui add breadcrumb" />
      </DocSection>

      <DocSection title="API Reference">
        <PropsTable title="Subcomponents" rows={propsRows} />
      </DocSection>
    </DocPage>
  );
}

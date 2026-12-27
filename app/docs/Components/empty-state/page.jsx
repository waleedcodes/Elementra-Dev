"use client";

import React from "react";
import { FolderPlus, Search } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/src/components/ui/empty-state";
import {
  DocPage,
  DocHeader,
  DocSection,
  InstallCommand,
  ComponentPreview,
  PropsTable,
} from "@/components/docs";

const defaultCode = `import { FolderPlus } from "lucide-react";
import { EmptyState } from "@/components/ui/empty-state";
import { Button } from "@/components/ui/button";

export default function EmptyStateDemo() {
  return (
    <EmptyState
      icon={FolderPlus}
      title="No projects yet"
      description="Create your first project to start organizing components and tokens."
      action={<Button size="sm">Create project</Button>}
    />
  );
}`;

const variantsCode = `import { Search } from "lucide-react";
import { EmptyState } from "@/components/ui/empty-state";

export default function EmptyStateVariants() {
  return (
    <div className="grid w-full max-w-2xl gap-4 sm:grid-cols-2">
      <EmptyState variant="solid" size="sm" icon={Search} title="No matches" description="Try a broader search term." />
      <EmptyState variant="plain" size="sm" icon={Search} title="Plain variant" description="Sits directly inside an existing panel." />
    </div>
  );
}`;

const propsRows = [
  { prop: "variant", type: '"dashed" | "solid" | "plain"', default: '"dashed"', description: "Border and background container style." },
  { prop: "size", type: '"sm" | "md" | "lg"', default: '"md"', description: "Vertical padding scale." },
  { prop: "icon", type: "React.ComponentType", default: "Inbox", description: "Optional Lucide icon displayed above the heading." },
  { prop: "title", type: "string", default: '"No items yet"', description: "Primary empty state headline." },
  { prop: "description", type: "string", default: "undefined", description: "Short supporting guidance." },
  { prop: "action", type: "React.ReactNode", default: "undefined", description: "Primary or secondary action elements." },
];

export default function EmptyStateDocPage() {
  return (
    <DocPage>
      <DocHeader
        category="Data & Analytics"
        title="Empty State"
        description="Restrained zero-data placeholder with dashed, solid, and plain variants across three sizes."
      />

      <ComponentPreview code={defaultCode}>
        <EmptyState
          icon={FolderPlus}
          title="No projects yet"
          description="Create your first project to start organizing components and tokens."
          action={
            <Button size="sm" onClick={() => toast.success("Project modal opened")}>
              Create project
            </Button>
          }
          className="max-w-lg"
        />
      </ComponentPreview>

      <DocSection title="Installation">
        <InstallCommand command="npx elementra-ui add empty-state" />
      </DocSection>

      <DocSection title="Variants">
        <ComponentPreview code={variantsCode}>
          <div className="grid w-full max-w-2xl gap-4 sm:grid-cols-2">
            <EmptyState variant="solid" size="sm" icon={Search} title="No matches" description="Try a broader search term." />
            <EmptyState variant="plain" size="sm" icon={Search} title="Plain variant" description="Sits directly inside an existing panel." />
          </div>
        </ComponentPreview>
      </DocSection>

      <DocSection title="API Reference">
        <PropsTable rows={propsRows} />
      </DocSection>
    </DocPage>
  );
}

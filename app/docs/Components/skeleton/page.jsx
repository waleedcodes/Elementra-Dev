"use client";

import React from "react";
import { Skeleton } from "@/src/components/ui/skeleton";
import {
  DocPage,
  DocHeader,
  DocSection,
  InstallCommand,
  ComponentPreview,
  PropsTable,
} from "@/components/docs";

const defaultCode = `import { Skeleton } from "@/components/ui/skeleton";

export default function SkeletonDemo() {
  return (
    <div className="flex items-center space-x-4">
      <Skeleton className="h-11 w-11 rounded-full" />
      <div className="space-y-2">
        <Skeleton className="h-3.5 w-48" />
        <Skeleton className="h-3.5 w-36" />
      </div>
    </div>
  );
}`;

const propsRows = [
  { prop: "className", type: "string", default: "undefined", description: "Controls width, height, and border radius." },
];

export default function SkeletonDocPage() {
  return (
    <DocPage>
      <DocHeader
        category="Overlays & Feedback"
        title="Skeleton"
        description="Placeholder blocks displayed while content is loading to preserve layout stability."
      />

      <ComponentPreview code={defaultCode}>
        <div className="flex items-center space-x-4">
          <Skeleton className="h-11 w-11 rounded-full" />
          <div className="space-y-2">
            <Skeleton className="h-3.5 w-48" />
            <Skeleton className="h-3.5 w-36" />
          </div>
        </div>
      </ComponentPreview>

      <DocSection title="Installation">
        <InstallCommand command="npx elementra-ui add skeleton" />
      </DocSection>

      <DocSection title="API Reference">
        <PropsTable rows={propsRows} />
      </DocSection>
    </DocPage>
  );
}

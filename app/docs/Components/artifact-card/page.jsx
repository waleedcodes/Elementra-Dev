"use client";

import React from "react";
import { toast } from "sonner";
import { ArtifactCard } from "@/src/components/ui/artifact-card";
import {
  DocPage,
  DocHeader,
  DocSection,
  InstallCommand,
  ComponentPreview,
  PropsTable,
} from "@/components/docs";

const defaultCode = `import { ArtifactCard } from "@/components/ui/artifact-card";

export default function ArtifactCardDemo() {
  return (
    <div className="w-full max-w-md space-y-2.5">
      <ArtifactCard
        title="PromptInput.jsx"
        type="code"
        subtitle="148 lines · React component"
        version="v2"
        copyText="export function PromptInput() { /* ... */ }"
        onOpen={() => console.log("open artifact")}
      />
      <ArtifactCard
        title="API Migration Notes"
        type="document"
        subtitle="Markdown · 4 sections"
        version="v1"
        onOpen={() => console.log("open doc")}
      />
      <ArtifactCard
        title="Benchmark Summary"
        type="table"
        subtitle="CSV · 24 rows"
        onOpen={() => console.log("open table")}
      />
    </div>
  );
}`;

const variantsCode = `import { ArtifactCard } from "@/components/ui/artifact-card";

export default function ArtifactCardVariants() {
  return (
    <div className="w-full max-w-md space-y-3">
      <ArtifactCard variant="default" title="Default" subtitle="Card surface" version="v2" type="code" />
      <ArtifactCard variant="compact" title="Compact row" version="v1" type="code" />
      <ArtifactCard variant="bordered" title="Bordered accent" subtitle="Left rail highlight" version="v3" type="document" />
      <ArtifactCard variant="elevated" title="Elevated card" subtitle="Subtle shadow depth" version="v1" type="table" />
    </div>
  );
}`;

const sizesCode = `import { ArtifactCard } from "@/components/ui/artifact-card";

export default function ArtifactCardSizes() {
  return (
    <div className="w-full max-w-md space-y-3">
      <ArtifactCard size="sm" title="Small" subtitle="Dense sidebar row" version="v1" />
      <ArtifactCard size="md" title="Medium" subtitle="Default card sizing" version="v2" />
      <ArtifactCard size="lg" title="Large" subtitle="Featured deliverable preview" version="v3" />
    </div>
  );
}`;

const propsRows = [
  { prop: "title", type: "string", default: "—", description: "Artifact title or filename." },
  { prop: "type", type: '"code" | "document" | "table"', default: '"code"', description: "Determines the leading file-type icon." },
  { prop: "subtitle", type: "string", default: "undefined", description: "Secondary metadata line." },
  { prop: "version", type: "string", default: "undefined", description: "Optional monospace revision tag." },
  { prop: "variant", type: '"default" | "compact" | "bordered" | "elevated"', default: '"default"', description: "Surface styling and row density." },
  { prop: "size", type: '"sm" | "md" | "lg"', default: '"md"', description: "Padding and icon tile scale." },
  { prop: "copyText", type: "string", default: "undefined", description: "Enables a one-click copy button." },
  { prop: "onOpen", type: "() => void", default: "undefined", description: "Opens the artifact viewer or canvas." },
];

export default function ArtifactCardDocPage() {
  return (
    <DocPage>
      <DocHeader
        category="AI & Agents"
        title="Artifact Card"
        description="Compact preview card for AI-generated deliverables such as code files, markdown docs, and structured tables."
      />

      <ComponentPreview code={defaultCode}>
        <div className="w-full max-w-md space-y-2.5">
          <ArtifactCard
            title="PromptInput.jsx"
            type="code"
            subtitle="148 lines · React component"
            version="v2"
            copyText="export function PromptInput() {}"
            onOpen={() => toast("Opened PromptInput.jsx")}
          />
          <ArtifactCard
            title="API Migration Notes"
            type="document"
            subtitle="Markdown · 4 sections"
            version="v1"
            onOpen={() => toast("Opened API Migration Notes")}
          />
          <ArtifactCard
            title="Benchmark Summary"
            type="table"
            subtitle="CSV · 24 rows"
            onOpen={() => toast("Opened Benchmark Summary")}
          />
        </div>
      </ComponentPreview>

      <DocSection title="Installation">
        <InstallCommand command="npx elementra-ui add artifact-card" />
      </DocSection>

      <DocSection title="Variants">
        <ComponentPreview code={variantsCode}>
          <div className="w-full max-w-md space-y-3">
            <ArtifactCard
              variant="default"
              title="Default"
              subtitle="Card surface"
              version="v2"
              type="code"
              onOpen={() => toast("Opened default")}
            />
            <ArtifactCard
              variant="compact"
              title="Compact row"
              version="v1"
              type="code"
              copyText="console.log('compact')"
              onOpen={() => toast("Opened compact")}
            />
            <ArtifactCard
              variant="bordered"
              title="Bordered accent"
              subtitle="Left rail highlight"
              version="v3"
              type="document"
              onOpen={() => toast("Opened bordered")}
            />
            <ArtifactCard
              variant="elevated"
              title="Elevated card"
              subtitle="Subtle shadow depth"
              version="v1"
              type="table"
              onOpen={() => toast("Opened elevated")}
            />
          </div>
        </ComponentPreview>
      </DocSection>

      <DocSection title="Sizes">
        <ComponentPreview code={sizesCode}>
          <div className="w-full max-w-md space-y-3">
            <ArtifactCard size="sm" title="Small" subtitle="Dense sidebar row" version="v1" />
            <ArtifactCard size="md" title="Medium" subtitle="Default card sizing" version="v2" />
            <ArtifactCard size="lg" title="Large" subtitle="Featured deliverable preview" version="v3" />
          </div>
        </ComponentPreview>
      </DocSection>

      <DocSection title="API Reference">
        <PropsTable rows={propsRows} />
      </DocSection>
    </DocPage>
  );
}

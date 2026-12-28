"use client";

import React from "react";
import { SourcePreview } from "@/src/components/ui/source-preview";
import {
  DocPage,
  DocHeader,
  DocSection,
  InstallCommand,
  ComponentPreview,
  PropsTable,
} from "@/components/docs";

const defaultCode = `import { SourcePreview } from "@/components/ui/source-preview";

export default function SourcePreviewDemo() {
  return (
    <SourcePreview
      title="Tailwind Content Configuration"
      source="tailwindcss.com"
      section="Configuring source paths"
      score={0.94}
      excerpt="Include every directory containing template files so utility classes are not removed during production builds."
      href="https://tailwindcss.com/docs/content-configuration"
    />
  );
}`;

const variantsCode = `import { SourcePreview } from "@/components/ui/source-preview";

export default function SourcePreviewVariants() {
  return (
    <div className="space-y-4">
      <SourcePreview variant="compact" title="Compact citation" source="docs/arch.md" score={0.91} />
      <SourcePreview variant="bordered" title="Bordered highlight" source="docs/arch.md" section="2.1" score={0.94} excerpt="Canonical library components live under src/components/ui." />
      <SourcePreview variant="minimal" title="Minimal reference" source="tailwindcss.com" score={0.87} excerpt="Keep utility class paths up to date." />
    </div>
  );
}`;

const propsRows = [
  { prop: "title", type: "string", default: "—", description: "Document or chunk title." },
  { prop: "source", type: "string", default: "undefined", description: "Domain, repository, or file path." },
  { prop: "section", type: "string", default: "undefined", description: "Heading or page number inside the document." },
  { prop: "score", type: "number | string", default: "undefined", description: "Relevance or similarity score badge." },
  { prop: "excerpt", type: "string", default: "undefined", description: "Retrieved text passage." },
  { prop: "variant", type: '"default" | "compact" | "bordered" | "minimal"', default: '"default"', description: "Card density and framing style." },
  { prop: "href", type: "string", default: "undefined", description: "External link to the original document." },
];

export default function SourcePreviewDocPage() {
  return (
    <DocPage>
      <DocHeader
        category="AI & Agents"
        title="Source Preview"
        description="Retrieved RAG document chunk card showing source metadata, similarity score, and excerpt."
      />

      <ComponentPreview code={defaultCode}>
        <div className="w-full max-w-lg space-y-3">
          <SourcePreview
            title="Tailwind Content Configuration"
            source="tailwindcss.com"
            section="Configuring source paths"
            score={0.94}
            excerpt="Include every directory containing template files so utility classes are not removed during production builds."
            href="https://tailwindcss.com/docs/content-configuration"
          />
          <SourcePreview
            title="Docs Architecture Notes"
            source="docs/architecture.md"
            section="Section 2.1"
            score={0.87}
            excerpt="Canonical library components live under src/components/ui while docs primitives stay under components/docs."
          />
        </div>
      </ComponentPreview>

      <DocSection title="Installation">
        <InstallCommand command="npx elementra-ui add source-preview" />
      </DocSection>

      <DocSection title="Variants">
        <ComponentPreview code={variantsCode}>
          <div className="w-full max-w-lg space-y-4">
            <SourcePreview variant="compact" title="Compact citation" source="docs/arch.md" score={0.91} />
            <SourcePreview variant="bordered" title="Bordered highlight" source="docs/arch.md" section="2.1" score={0.94} excerpt="Canonical library components live under src/components/ui." />
            <SourcePreview variant="minimal" title="Minimal reference" source="tailwindcss.com" score={0.87} excerpt="Keep utility class paths up to date." />
          </div>
        </ComponentPreview>
      </DocSection>

      <DocSection title="API Reference">
        <PropsTable rows={propsRows} />
      </DocSection>
    </DocPage>
  );
}

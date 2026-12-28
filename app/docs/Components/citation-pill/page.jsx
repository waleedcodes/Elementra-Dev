"use client";

import React from "react";
import { CitationPill, CitationList } from "@/src/components/ui/citation-pill";
import {
  DocPage,
  DocHeader,
  DocSection,
  InstallCommand,
  ComponentPreview,
  PropsTable,
} from "@/components/docs";

const sources = [
  {
    index: 1,
    title: "Tailwind Content Configuration",
    source: "tailwindcss.com",
    href: "https://tailwindcss.com/docs/content-configuration",
  },
  {
    index: 2,
    title: "Next.js App Router Layouts",
    source: "nextjs.org",
    href: "https://nextjs.org/docs",
  },
];

const defaultCode = `import { CitationPill, CitationList } from "@/components/ui/citation-pill";

export default function CitationDemo() {
  return (
    <div className="max-w-lg space-y-3 text-sm leading-6">
      <p>
        Include every directory containing utility classes in your Tailwind
        content configuration
        <CitationPill index={1} title="Tailwind Content Configuration" source="tailwindcss.com" href="https://tailwindcss.com/docs/content-configuration" />
        so production builds preserve styles across layouts
        <CitationPill index={2} title="Next.js App Router Layouts" source="nextjs.org" href="https://nextjs.org/docs" />.
      </p>
      <CitationList sources={sources} />
    </div>
  );
}`;

const variantsCode = `import { CitationPill, CitationList } from "@/components/ui/citation-pill";

export default function CitationVariants() {
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3 text-sm">
        <CitationPill variant="default" index={1} title="Default" source="docs" />
        <CitationPill variant="pill" index={2} title="Pill" source="docs" />
        <CitationPill variant="subtle" index={3} title="Subtle" source="docs" />
        <CitationPill variant="bordered" index={4} title="Bordered" source="docs" />
      </div>
      <CitationList variant="compact" sources={sources} />
      <CitationList variant="minimal" sources={sources} />
    </div>
  );
}`;

const propsRows = [
  { prop: "index", type: "number | string", default: "—", description: "Numeric marker rendered inside the inline chip." },
  { prop: "title", type: "string", default: "—", description: "Source document title shown in the popover." },
  { prop: "source", type: "string", default: "undefined", description: "Domain or publication label." },
  { prop: "snippet", type: "string", default: "undefined", description: "Short excerpt grounding the citation." },
  { prop: "variant", type: '"default" | "pill" | "subtle" | "bordered"', default: '"default"', description: "Inline chip appearance (CitationList supports default, compact, minimal)." },
  { prop: "href", type: "string", default: "undefined", description: "Optional external URL to the full source." },
];

export default function CitationPillDocPage() {
  return (
    <DocPage>
      <DocHeader
        category="AI & Agents"
        title="Citation Pill"
        description="Inline RAG source reference chips with click-to-preview excerpts and a compact source list footer."
      />

      <ComponentPreview code={defaultCode} className="[&>div]:overflow-visible">
        <div className="max-w-lg space-y-4 text-sm leading-7 text-foreground">
          <p>
            Include every directory containing utility classes in your Tailwind
            content configuration
            <CitationPill
              index={1}
              title="Tailwind Content Configuration"
              source="tailwindcss.com"
              snippet="Configure paths to all of your HTML templates, JS components, and other files."
              href="https://tailwindcss.com/docs/content-configuration"
            />
            so production builds preserve component styles across nested layouts
            <CitationPill
              index={2}
              title="Next.js App Router Layouts"
              source="nextjs.org"
              snippet="Layouts preserve state, remain interactive, and do not re-render."
              href="https://nextjs.org/docs"
            />.
          </p>
          <CitationList sources={sources} />
        </div>
      </ComponentPreview>

      <DocSection title="Installation">
        <InstallCommand command="npx elementra-ui add citation-pill" />
      </DocSection>

      <DocSection title="Variants">
        <ComponentPreview code={variantsCode} className="[&>div]:overflow-visible">
          <div className="w-full max-w-lg space-y-5">
            <div className="flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
              <span>default <CitationPill variant="default" index={1} title="Default" source="docs" /></span>
              <span>pill <CitationPill variant="pill" index={2} title="Pill" source="docs" /></span>
              <span>subtle <CitationPill variant="subtle" index={3} title="Subtle" source="docs" /></span>
              <span>bordered <CitationPill variant="bordered" index={4} title="Bordered" source="docs" /></span>
            </div>
            <div className="space-y-2">
              <p className="font-mono text-[11px] text-muted-foreground">CitationList · compact</p>
              <CitationList variant="compact" sources={sources} />
            </div>
            <div className="space-y-2">
              <p className="font-mono text-[11px] text-muted-foreground">CitationList · minimal</p>
              <CitationList variant="minimal" sources={sources} />
            </div>
          </div>
        </ComponentPreview>
      </DocSection>

      <DocSection title="API Reference">
        <PropsTable title="CitationPill props" rows={propsRows} />
      </DocSection>
    </DocPage>
  );
}

"use client";

import React, { useState } from "react";
import { ContextChips } from "@/src/components/ui/context-chips";
import {
  DocPage,
  DocHeader,
  DocSection,
  InstallCommand,
  ComponentPreview,
  PropsTable,
} from "@/components/docs";

const initialItems = [
  { id: "1", type: "file", label: "app/layout.jsx", tokens: "1.4k" },
  { id: "2", type: "doc", label: "architecture.md", tokens: "820" },
  { id: "3", type: "url", label: "tailwindcss.com/docs", tokens: "3.1k" },
  { id: "4", type: "mcp", label: "github-mcp" },
];

const defaultCode = `import { useState } from "react";
import { ContextChips } from "@/components/ui/context-chips";

export default function ContextChipsDemo() {
  const [items, setItems] = useState([
    { id: "1", type: "file", label: "app/layout.jsx", tokens: "1.4k" },
    { id: "2", type: "doc", label: "architecture.md", tokens: "820" },
    { id: "3", type: "url", label: "tailwindcss.com/docs", tokens: "3.1k" },
    { id: "4", type: "mcp", label: "github-mcp" },
  ]);

  return (
    <ContextChips
      items={items}
      onRemove={(id) => setItems((prev) => prev.filter((item) => item.id !== id))}
      onAdd={() => setItems((prev) => [...prev, { id: String(Date.now()), type: "file", label: "utils.js", tokens: "240" }])}
    />
  );
}`;

const variantsCode = `import { ContextChips } from "@/components/ui/context-chips";

export default function ContextChipsVariants() {
  return (
    <div className="space-y-4">
      <ContextChips variant="pill" items={items} onAdd={() => {}} />
      <ContextChips variant="outline" items={items} />
      <ContextChips variant="compact" items={items} />
    </div>
  );
}`;

const propsRows = [
  { prop: "items", type: "{ id?, type: 'file' | 'doc' | 'url' | 'mcp', label, tokens? }[]", default: "[]", description: "Attached context entries rendered as removable chips." },
  { prop: "variant", type: '"default" | "pill" | "outline" | "compact"', default: '"default"', description: "Chip shape, surface, and density." },
  { prop: "size", type: '"sm" | "md"', default: '"md"', description: "Chip padding and text size." },
  { prop: "onRemove", type: "(idOrIndex) => void", default: "undefined", description: "Called when a chip's remove icon is clicked." },
  { prop: "onAdd", type: "() => void", default: "undefined", description: "Displays a dashed add button after the chips." },
  { prop: "addLabel", type: "string", default: '"Add context"', description: "Text label for the add trigger." },
];

export default function ContextChipsDocPage() {
  const [items, setItems] = useState(initialItems);

  return (
    <DocPage>
      <DocHeader
        category="AI & Agents"
        title="Context Chips"
        description="Manageable chip bar representing files, docs, URLs, and MCP servers attached to an AI session."
      />

      <ComponentPreview code={defaultCode}>
        <ContextChips
          items={items}
          onRemove={(id) => setItems((prev) => prev.filter((item) => item.id !== id))}
          onAdd={() =>
            setItems((prev) => [
              ...prev,
              { id: String(Date.now()), type: "file", label: `module-${prev.length + 1}.js`, tokens: "410" },
            ])
          }
          className="max-w-lg justify-center"
        />
      </ComponentPreview>

      <DocSection title="Installation">
        <InstallCommand command="npx elementra-ui add context-chips" />
      </DocSection>

      <DocSection title="Variants">
        <ComponentPreview code={variantsCode}>
          <div className="w-full max-w-lg space-y-5">
            <div className="space-y-2">
              <p className="font-mono text-[11px] text-muted-foreground">pill</p>
              <ContextChips variant="pill" items={initialItems.slice(0, 3)} onAdd={() => {}} />
            </div>
            <div className="space-y-2">
              <p className="font-mono text-[11px] text-muted-foreground">outline</p>
              <ContextChips variant="outline" items={initialItems.slice(0, 3)} />
            </div>
            <div className="space-y-2">
              <p className="font-mono text-[11px] text-muted-foreground">compact</p>
              <ContextChips variant="compact" items={initialItems} />
            </div>
          </div>
        </ComponentPreview>
      </DocSection>

      <DocSection title="API Reference">
        <PropsTable rows={propsRows} />
      </DocSection>
    </DocPage>
  );
}

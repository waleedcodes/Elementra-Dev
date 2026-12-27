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

const propsRows = [
  { prop: "items", type: "{ id?, type: 'file' | 'doc' | 'url' | 'mcp', label, tokens? }[]", default: "[]", description: "Attached context entries rendered as removable chips." },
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

      <DocSection title="API Reference">
        <PropsTable rows={propsRows} />
      </DocSection>
    </DocPage>
  );
}

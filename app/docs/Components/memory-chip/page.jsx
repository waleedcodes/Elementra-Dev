"use client";

import React, { useState } from "react";
import { MemoryList } from "@/src/components/ui/memory-chip";
import {
  DocPage,
  DocHeader,
  DocSection,
  InstallCommand,
  ComponentPreview,
  PropsTable,
} from "@/components/docs";

const initialMemories = [
  { id: "1", text: "Prefer concise JavaScript examples without unnecessary comments.", scope: "Personal", updatedAt: "Today" },
  { id: "2", text: "Canonical UI library lives in src/components/ui.", scope: "Workspace", updatedAt: "2d ago" },
  { id: "3", text: "Use semantic CSS tokens instead of hardcoded hex values.", scope: "Workspace", updatedAt: "5d ago" },
];

const defaultCode = `import { useState } from "react";
import { MemoryList } from "@/components/ui/memory-chip";

export default function MemoryListDemo() {
  const [items, setItems] = useState([
    { id: "1", text: "Prefer concise JavaScript examples.", scope: "Personal", updatedAt: "Today" },
    { id: "2", text: "Canonical UI library lives in src/components/ui.", scope: "Workspace", updatedAt: "2d ago" },
  ]);

  return (
    <MemoryList
      items={items}
      onDelete={(id) => setItems((prev) => prev.filter((item) => item.id !== id))}
      onClearAll={() => setItems([])}
    />
  );
}`;

const propsRows = [
  { prop: "items", type: "{ id, text, scope?, updatedAt? }[]", default: "[]", description: "Stored memory entries." },
  { prop: "onDelete", type: "(id) => void", default: "undefined", description: "Removes a single memory item." },
  { prop: "onClearAll", type: "() => void", default: "undefined", description: "Clears all saved entries." },
  { prop: "title", type: "string", default: '"Saved memory"', description: "Header title text." },
];

export default function MemoryChipDocPage() {
  const [items, setItems] = useState(initialMemories);

  return (
    <DocPage>
      <DocHeader
        category="AI & Agents"
        title="Memory List"
        description="Manageable panel of remembered user preferences and workspace facts with scope tags and delete controls."
      />

      <ComponentPreview code={defaultCode} resettable>
        <MemoryList
          items={items}
          onDelete={(id) => setItems((prev) => prev.filter((i) => i.id !== id))}
          onClearAll={() => setItems([])}
          className="max-w-lg"
        />
      </ComponentPreview>

      <DocSection title="Installation">
        <InstallCommand command="npx elementra-ui add memory-chip" />
      </DocSection>

      <DocSection title="API Reference">
        <PropsTable rows={propsRows} />
      </DocSection>
    </DocPage>
  );
}

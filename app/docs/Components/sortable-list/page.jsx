"use client";

import React, { useState } from "react";
import { SortableList } from "@/src/components/ui/sortable-list";
import {
  DocPage,
  DocHeader,
  DocSection,
  InstallCommand,
  ComponentPreview,
  PropsTable,
} from "@/components/docs";

const initialTasks = [
  { id: "1", title: "Audit legacy UI components", meta: "Priority 1" },
  { id: "2", title: "Migrate to Tailwind CSS v4.3", meta: "Priority 2" },
  { id: "3", title: "Ship 16 new real-world primitives", meta: "Priority 3" },
  { id: "4", title: "Publish v1.2.0 to npm", meta: "Priority 4" },
];

const defaultCode = `import { SortableList } from "@/components/ui/sortable-list";

export default function PriorityQueue() {
  return <SortableList defaultItems={items} onReorder={(next) => console.log(next)} />;
}`;

const propsRows = [
  { prop: "items / defaultItems", type: "Array<{ id?, title?, label?, meta? }>", default: "[]", description: "Controlled or uncontrolled ordered items." },
  { prop: "onReorder", type: "(nextItems: any[]) => void", default: "undefined", description: "Called after drag-drop or arrow reordering." },
  { prop: "renderItem", type: "(item, index) => ReactNode", default: "undefined", description: "Custom row renderer." },
  { prop: "showMoveControls", type: "boolean", default: "true", description: "Shows accessible move-up / move-down buttons." },
];

export default function SortableListDocPage() {
  const [items, setItems] = useState(initialTasks);

  return (
    <DocPage>
      <DocHeader
        category="Collaboration & Workflow"
        title="Sortable List"
        description="Reorderable list supporting drag-and-drop plus accessible move-up and move-down keyboard controls."
      />

      <ComponentPreview code={defaultCode}>
        <div className="w-full max-w-md space-y-2">
          <SortableList items={items} onReorder={setItems} />
          <p className="text-center font-mono text-[11px] text-muted-foreground">
            Order: {items.map((i) => `#${i.id}`).join(" → ")}
          </p>
        </div>
      </ComponentPreview>

      <DocSection title="Installation">
        <InstallCommand command="npx elementra-ui add sortable-list" />
      </DocSection>

      <DocSection title="Props">
        <PropsTable rows={propsRows} />
      </DocSection>
    </DocPage>
  );
}

"use client";

import React from "react";
import { KanbanBoard } from "@/src/components/ui/kanban-board";
import {
  DocPage,
  DocHeader,
  DocSection,
  InstallCommand,
  ComponentPreview,
  PropsTable,
} from "@/components/docs";

const defaultCode = `import { KanbanBoard } from "@/components/ui/kanban-board";

export default function KanbanBoardDemo() {
  return <KanbanBoard onTaskMove={(info) => console.log(info)} />;
}`;

const variantsCode = `import { KanbanBoard } from "@/components/ui/kanban-board";

export default function KanbanBoardVariants() {
  return (
    <div className="space-y-6">
      <KanbanBoard variant="compact" />
      <KanbanBoard variant="minimal" />
    </div>
  );
}`;

const propsRows = [
  { prop: "initialColumns", type: "{ id, title, tasks[] }[]", default: "sample", description: "Initial columns and task items." },
  { prop: "variant", type: '"default" | "compact" | "minimal"', default: '"default"', description: "Board framing and card density." },
  { prop: "allowAddNew", type: "boolean", default: "true", description: "Shows inline + triggers to create tasks." },
  { prop: "onTaskMove", type: "({ task, fromColumn, toColumn }) => void", default: "undefined", description: "Called when a task is dragged between columns." },
  { prop: "onTaskAdd", type: "(task, colId) => void", default: "undefined", description: "Called when a new task is created." },
  { prop: "onTaskDelete", type: "(taskId, colId) => void", default: "undefined", description: "Called when a task is deleted." },
];

export default function KanbanBoardDocPage() {
  return (
    <DocPage>
      <DocHeader
        category="Collaboration & Workflow"
        title="Kanban Board"
        description="Interactive drag-and-drop task board with column counts, inline task creation, and priority dots."
      />

      <ComponentPreview code={defaultCode}>
        <KanbanBoard />
      </ComponentPreview>

      <DocSection title="Installation">
        <InstallCommand command="npx elementra-ui add kanban-board" />
      </DocSection>

      <DocSection title="Variants">
        <ComponentPreview code={variantsCode}>
          <div className="w-full space-y-6">
            <div className="space-y-2">
              <p className="font-mono text-[11px] text-muted-foreground">compact</p>
              <KanbanBoard variant="compact" />
            </div>
            <div className="space-y-2">
              <p className="font-mono text-[11px] text-muted-foreground">minimal</p>
              <KanbanBoard variant="minimal" />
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

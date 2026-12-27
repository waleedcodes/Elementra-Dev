"use client";

import React from "react";
import { toast } from "sonner";
import { KanbanCard } from "@/src/components/ui/kanban-card";
import {
  DocPage,
  DocHeader,
  DocSection,
  InstallCommand,
  ComponentPreview,
  PropsTable,
} from "@/components/docs";

const defaultCode = `import { KanbanCard } from "@/components/ui/kanban-card";

export default function KanbanCardDemo() {
  return (
    <div className="grid w-full max-w-xl gap-3 sm:grid-cols-2">
      <KanbanCard
        id="EL-42"
        title="Add keyboard shortcuts to PromptInput"
        priority="high"
        tags={["ai", "a11y"]}
        assignee="AR"
        dueDate="Dec 30"
      />
      <KanbanCard
        id="EL-45"
        title="Audit contrast on warning badges"
        priority="medium"
        tags={["design"]}
        assignee="SK"
      />
    </div>
  );
}`;

const variantsCode = `import { KanbanCard } from "@/components/ui/kanban-card";

export default function KanbanCardVariants() {
  return (
    <div className="space-y-4">
      <div className="grid gap-3 sm:grid-cols-2">
        <KanbanCard variant="compact" id="EL-48" title="Compact task card" priority="high" assignee="AR" />
        <KanbanCard variant="priority" id="EL-49" title="Priority left-border card" priority="urgent" tags={["bug"]} assignee="MP" />
      </div>
      <div className="divide-y divide-border">
        <KanbanCard variant="minimal" id="EL-50" title="Ship variant docs for batch 2" priority="medium" assignee="SK" dueDate="Jan 2" />
        <KanbanCard variant="minimal" id="EL-51" title="Mirror templates to CLI" priority="low" assignee="AR" />
      </div>
    </div>
  );
}`;

const propsRows = [
  { prop: "id", type: "string", default: "undefined", description: "Issue key or identifier (for example, EL-42)." },
  { prop: "title", type: "string", default: "—", description: "Concise task headline." },
  { prop: "priority", type: '"low" | "medium" | "high" | "urgent"', default: '"medium"', description: "Color-coded priority indicator." },
  { prop: "variant", type: '"default" | "compact" | "minimal" | "priority"', default: '"default"', description: "Board card, compact, list row, or left-stripe style." },
  { prop: "size", type: '"sm" | "md"', default: '"md"', description: "Card padding and title scale." },
  { prop: "tags", type: "string[]", default: "[]", description: "Compact category labels." },
  { prop: "assignee", type: "string", default: "undefined", description: "Assignee initials badge." },
  { prop: "dueDate", type: "string", default: "undefined", description: "Formatted target date label." },
];

export default function KanbanCardDocPage() {
  return (
    <DocPage>
      <DocHeader
        category="Collaboration & Workflow"
        title="Kanban Card"
        description="Compact issue and task board card with key ID, priority indicator, tags, assignee, and due date."
      />

      <ComponentPreview code={defaultCode}>
        <div className="grid w-full max-w-xl gap-3 sm:grid-cols-2">
          <KanbanCard
            id="EL-42"
            title="Add keyboard shortcuts to PromptInput"
            priority="high"
            tags={["ai", "a11y"]}
            assignee="AR"
            dueDate="Dec 30"
            onClick={() => toast("Opened EL-42")}
          />
          <KanbanCard
            id="EL-45"
            title="Audit contrast on warning badges"
            priority="medium"
            tags={["design"]}
            assignee="SK"
            onClick={() => toast("Opened EL-45")}
          />
        </div>
      </ComponentPreview>

      <DocSection title="Installation">
        <InstallCommand command="npx elementra-ui add kanban-card" />
      </DocSection>

      <DocSection title="Variants">
        <ComponentPreview code={variantsCode}>
          <div className="w-full max-w-xl space-y-5">
            <div className="grid gap-3 sm:grid-cols-2">
              <KanbanCard
                variant="compact"
                id="EL-48"
                title="Compact task card"
                priority="high"
                assignee="AR"
                onClick={() => toast("Opened EL-48")}
              />
              <KanbanCard
                variant="priority"
                id="EL-49"
                title="Priority left-border card"
                priority="urgent"
                tags={["bug"]}
                assignee="MP"
                onClick={() => toast("Opened EL-49")}
              />
            </div>
            <div className="space-y-1">
              <p className="font-mono text-[11px] text-muted-foreground">minimal</p>
              <KanbanCard
                variant="minimal"
                id="EL-50"
                title="Ship variant docs for batch 2"
                priority="medium"
                assignee="SK"
                dueDate="Jan 2"
                onClick={() => toast("Opened EL-50")}
              />
              <KanbanCard
                variant="minimal"
                id="EL-51"
                title="Mirror templates to CLI"
                priority="low"
                assignee="AR"
                onClick={() => toast("Opened EL-51")}
              />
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

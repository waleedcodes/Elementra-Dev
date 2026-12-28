"use client";

import React, { useState } from "react";
import { toast } from "sonner";
import { QueueBar } from "@/src/components/ui/queue-bar";
import {
  DocPage,
  DocHeader,
  DocSection,
  InstallCommand,
  ComponentPreview,
  PropsTable,
} from "@/components/docs";

const initialQueue = [
  { id: "1", text: "Add dark mode snapshot checks for dialog and popover" },
  { id: "2", text: "Summarize changed files for the release notes" },
];

const defaultCode = `import { useState } from "react";
import { QueueBar } from "@/components/ui/queue-bar";

export default function QueueBarDemo() {
  const [items, setItems] = useState([
    { id: "1", text: "Add dark mode checks for dialog" },
    { id: "2", text: "Summarize changed files" },
  ]);

  return (
    <QueueBar
      items={items}
      onRunNow={(id, item) => console.log("run now:", item.text)}
      onRemove={(id) => setItems((prev) => prev.filter((i) => i.id !== id))}
    />
  );
}`;

const variantsCode = `import { QueueBar } from "@/components/ui/queue-bar";

export default function QueueBarVariants() {
  return (
    <div className="space-y-4">
      <QueueBar variant="compact" items={items} onRunNow={() => {}} onRemove={() => {}} />
      <QueueBar variant="bordered" items={items} onRunNow={() => {}} onRemove={() => {}} />
      <QueueBar variant="minimal" items={items} onRunNow={() => {}} onRemove={() => {}} />
    </div>
  );
}`;

const propsRows = [
  { prop: "items", type: "(string | { id?, text })[]", default: "[]", description: "Pending follow-up prompts shown in order." },
  { prop: "variant", type: '"default" | "compact" | "bordered" | "minimal"', default: '"default"', description: "Panel framing and header visibility." },
  { prop: "onRunNow", type: "(id, item) => void", default: "undefined", description: "Dispatches a queued prompt immediately." },
  { prop: "onRemove", type: "(id, item) => void", default: "undefined", description: "Deletes a prompt from the queue." },
];

export default function QueueBarDocPage() {
  const [items, setItems] = useState(initialQueue);

  return (
    <DocPage>
      <DocHeader
        category="AI & Agents"
        title="Queue Bar"
        description="Compact follow-up queue strip displayed above an agent composer when a response is still running."
      />

      <ComponentPreview code={defaultCode} resettable>
        <div className="w-full max-w-lg">
          {items.length > 0 ? (
            <QueueBar
              items={items}
              onRunNow={(id, item) => {
                setItems((prev) => prev.filter((i) => i.id !== id));
                toast.success(`Sent: "${item.text}"`);
              }}
              onRemove={(id) => setItems((prev) => prev.filter((i) => i.id !== id))}
            />
          ) : (
            <p className="text-center text-xs text-muted-foreground">
              Queue is empty. Use reset above to restore sample items.
            </p>
          )}
        </div>
      </ComponentPreview>

      <DocSection title="Installation">
        <InstallCommand command="npx elementra-ui add queue-bar" />
      </DocSection>

      <DocSection title="Variants">
        <ComponentPreview code={variantsCode}>
          <div className="w-full max-w-lg space-y-5">
            <QueueBar variant="compact" items={initialQueue} onRunNow={() => {}} onRemove={() => {}} />
            <QueueBar variant="bordered" items={initialQueue} onRunNow={() => {}} onRemove={() => {}} />
            <QueueBar variant="minimal" items={initialQueue} onRunNow={() => {}} onRemove={() => {}} />
          </div>
        </ComponentPreview>
      </DocSection>

      <DocSection title="API Reference">
        <PropsTable rows={propsRows} />
      </DocSection>
    </DocPage>
  );
}

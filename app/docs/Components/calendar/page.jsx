"use client";

import React, { useState } from "react";
import { Calendar } from "@/src/components/ui/calendar";
import {
  DocPage,
  DocHeader,
  DocSection,
  InstallCommand,
  ComponentPreview,
  PropsTable,
} from "@/components/docs";

const defaultCode = `import { useState } from "react";
import { Calendar } from "@/components/ui/calendar";

export default function CalendarDemo() {
  const [date, setDate] = useState(new Date());

  return (
    <Calendar
      mode="single"
      value={date}
      onValueChange={setDate}
      className="rounded-lg border border-border"
    />
  );
}`;

const propsRows = [
  { prop: "mode", type: '"single" | "multiple" | "range"', default: '"single"', description: "Selection mode for calendar dates." },
  { prop: "value", type: "Date | Date[]", default: "undefined", description: "Selected date or array of dates." },
  { prop: "onValueChange", type: "(value) => void", default: "undefined", description: "Fired when the selection changes." },
  { prop: "disabled", type: "(date: Date) => boolean", default: "undefined", description: "Predicate returning true for unselectable dates." },
];

export default function CalendarDocPage() {
  const [date, setDate] = useState(() => new Date());

  return (
    <DocPage>
      <DocHeader
        category="Layout & Data"
        title="Calendar"
        description="Interactive month calendar supporting single, multiple, and date-range selection."
      />

      <ComponentPreview code={defaultCode}>
        <div className="flex flex-col items-center gap-3">
          <Calendar
            mode="single"
            value={date}
            onValueChange={setDate}
            className="rounded-lg border border-border bg-background p-3"
          />
          {date && (
            <p className="font-mono text-xs text-muted-foreground">
              Selected: {date.toLocaleDateString()}
            </p>
          )}
        </div>
      </ComponentPreview>

      <DocSection title="Installation">
        <InstallCommand command="npx elementra-ui add calendar" />
      </DocSection>

      <DocSection title="API Reference">
        <PropsTable rows={propsRows} />
      </DocSection>
    </DocPage>
  );
}

"use client";

import React, { useState } from "react";
import { Calendar as CalendarIcon } from "lucide-react";
import {
  DocPage,
  DocHeader,
  DocSection,
  InstallCommand,
  ComponentPreview,
  PropsTable,
} from "@/components/docs";

const defaultCode = `import { useState } from "react";
import { DatePicker } from "@/components/ui/date-picker";

export default function DatePickerDemo() {
  const [date, setDate] = useState(null);

  return (
    <DatePicker
      date={date}
      onDateChange={setDate}
      placeholder="Pick a date"
    />
  );
}`;

const propsRows = [
  { prop: "date", type: "Date | null", default: "null", description: "Selected date value." },
  { prop: "onDateChange", type: "(date: Date | null) => void", default: "undefined", description: "Called when a date is chosen." },
  { prop: "placeholder", type: "string", default: '"Pick a date"', description: "Shown when no date is selected." },
  { prop: "disabled", type: "boolean", default: "false", description: "Disables opening the calendar popover." },
];

export default function DatePickerDocPage() {
  const [value, setValue] = useState("");

  return (
    <DocPage>
      <DocHeader
        category="Inputs & Forms"
        title="Date Picker"
        description="A date input combining a trigger field with a calendar popover."
      />

      <ComponentPreview code={defaultCode}>
        <label className="relative flex w-full max-w-xs items-center">
          <CalendarIcon className="pointer-events-none absolute left-3 h-4 w-4 text-muted-foreground" />
          <input
            type="date"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            className="h-9 w-full rounded-md border border-border bg-background pl-9 pr-3 text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-ring"
          />
        </label>
      </ComponentPreview>

      <DocSection title="Installation">
        <InstallCommand command="npx elementra-ui add date-picker" />
      </DocSection>

      <DocSection title="API Reference">
        <PropsTable rows={propsRows} />
      </DocSection>
    </DocPage>
  );
}

"use client";

import React, { useState } from "react";
import { DatePicker } from "@/src/components/ui/date-picker";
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
  const [date, setDate] = useState(null);

  return (
    <DocPage>
      <DocHeader
        category="Inputs & Forms"
        title="Date Picker"
        description="A date input combining a trigger field with a calendar popover."
      />

      <ComponentPreview code={defaultCode} minHeight="min-h-[260px]">
        <DatePicker date={date} onDateChange={setDate} placeholder="Pick a date" />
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

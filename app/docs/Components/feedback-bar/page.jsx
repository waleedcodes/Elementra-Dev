"use client";

import React from "react";
import { toast } from "sonner";
import { FeedbackBar } from "@/src/components/ui/feedback-bar";
import {
  DocPage,
  DocHeader,
  DocSection,
  InstallCommand,
  ComponentPreview,
  PropsTable,
} from "@/components/docs";

const defaultCode = `import { FeedbackBar } from "@/components/ui/feedback-bar";

export default function FeedbackBarDemo() {
  return (
    <FeedbackBar
      onSubmit={({ rating, reasons }) => {
        console.log("Feedback:", rating, reasons);
      }}
    />
  );
}`;

const propsRows = [
  { prop: "reasons", type: "string[]", default: '["Inaccurate", "Incomplete", "Wrong format", "Outdated"]', description: "Selectable reason chips shown on thumbs-down." },
  { prop: "onSubmit", type: "({ rating, reasons }) => void", default: "undefined", description: "Callback invoked when feedback is submitted." },
  { prop: "label", type: "string", default: '"Was this helpful?"', description: "Leading prompt label." },
];

export default function FeedbackBarDocPage() {
  return (
    <DocPage>
      <DocHeader
        category="AI & Agents"
        title="Feedback Bar"
        description="Inline response evaluation strip with thumbs rating and expandable reason tags for AI quality tracking."
      />

      <ComponentPreview code={defaultCode} resettable>
        <div className="w-full max-w-md flex justify-center">
          <FeedbackBar
            onSubmit={({ rating, reasons }) =>
              toast.success(
                reasons.length
                  ? `Feedback sent (${rating}: ${reasons.join(", ")})`
                  : `Feedback sent (${rating})`
              )
            }
            className="w-auto"
          />
        </div>
      </ComponentPreview>

      <DocSection title="Installation">
        <InstallCommand command="npx elementra-ui add feedback-bar" />
      </DocSection>

      <DocSection title="API Reference">
        <PropsTable rows={propsRows} />
      </DocSection>
    </DocPage>
  );
}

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

const variantsCode = `import { FeedbackBar } from "@/components/ui/feedback-bar";

export default function FeedbackBarVariants() {
  return (
    <div className="space-y-4">
      <FeedbackBar variant="compact" />
      <FeedbackBar variant="pill" />
      <FeedbackBar variant="bordered" />
    </div>
  );
}`;

const propsRows = [
  { prop: "reasons", type: "string[]", default: '["Inaccurate", "Incomplete", "Wrong format", "Outdated"]', description: "Selectable reason chips shown on thumbs-down." },
  { prop: "variant", type: '"default" | "compact" | "pill" | "bordered"', default: '"default"', description: "Inline, icon-only, capsule, or card layout." },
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
        <div className="flex w-full max-w-md justify-center">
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

      <DocSection title="Variants">
        <ComponentPreview code={variantsCode} resettable>
          <div className="w-full max-w-md space-y-5">
            <div className="space-y-1.5">
              <p className="font-mono text-[11px] text-muted-foreground">compact</p>
              <FeedbackBar variant="compact" />
            </div>
            <div className="space-y-1.5">
              <p className="font-mono text-[11px] text-muted-foreground">pill</p>
              <FeedbackBar variant="pill" />
            </div>
            <div className="space-y-1.5">
              <p className="font-mono text-[11px] text-muted-foreground">bordered</p>
              <FeedbackBar variant="bordered" />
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

"use client";

import React from "react";
import { ReasoningBlock } from "@/src/components/ui/reasoning-block";
import {
  DocPage,
  DocHeader,
  DocSection,
  InstallCommand,
  ComponentPreview,
  PropsTable,
} from "@/components/docs";

const defaultCode = `import { ReasoningBlock } from "@/components/ui/reasoning-block";

export default function ReasoningBlockDemo() {
  return (
    <ReasoningBlock title="Thought process" duration="2.4s" defaultOpen>
      1. Read tailwind.config.js content globs.
      2. Confirm ./src/** is excluded from scanning.
      3. Update content array and verify build output.
    </ReasoningBlock>
  );
}`;

const variantsCode = `import { ReasoningBlock } from "@/components/ui/reasoning-block";

export default function ReasoningVariants() {
  return (
    <div className="w-full max-w-lg space-y-4">
      <ReasoningBlock variant="minimal" title="Minimal trace" duration="1.1s" defaultOpen>
        Clean borderless trace anchored with a hairline left rail.
      </ReasoningBlock>
      <ReasoningBlock variant="bordered" title="Bordered trace" duration="1.8s" defaultOpen>
        Crisp background card for denser multi-panel layouts.
      </ReasoningBlock>
      <ReasoningBlock variant="accent" title="Accent trace" duration="2.2s" defaultOpen>
        Highlighted left border matching your active primary token.
      </ReasoningBlock>
    </div>
  );
}`;

const propsRows = [
  { prop: "variant", type: '"default" | "minimal" | "bordered" | "accent"', default: '"default"', description: "Visual surface style of the reasoning block." },
  { prop: "title", type: "string", default: '"Reasoning"', description: "Header label for the collapsible trace." },
  { prop: "duration", type: "string", default: "undefined", description: "Elapsed time label shown on the right." },
  { prop: "isStreaming", type: "boolean", default: "false", description: "Displays a live indicator and ellipsis while thinking." },
  { prop: "defaultOpen", type: "boolean", default: "false", description: "Initial expanded state when uncontrolled." },
];

export default function ReasoningBlockDocPage() {
  return (
    <DocPage>
      <DocHeader
        category="AI & Agents"
        title="Reasoning Block"
        description="Collapsible disclosure block for displaying model thinking traces across four restrained variants."
      />

      <ComponentPreview code={defaultCode}>
        <div className="w-full max-w-lg space-y-3">
          <ReasoningBlock title="Thought process" duration="2.4s" defaultOpen>
            {`1. Read tailwind.config.js content globs.\n2. Confirm ./src/** is excluded from scanning.\n3. Update content array and verify build output.`}
          </ReasoningBlock>
          <ReasoningBlock title="Thinking" isStreaming>
            Checking route casing across app/docs/Components...
          </ReasoningBlock>
        </div>
      </ComponentPreview>

      <DocSection title="Installation">
        <InstallCommand command="npx elementra-ui add reasoning-block" />
      </DocSection>

      <DocSection title="Variants">
        <ComponentPreview code={variantsCode}>
          <div className="w-full max-w-lg space-y-4">
            <ReasoningBlock variant="minimal" title="Minimal trace" duration="1.1s" defaultOpen>
              Clean borderless trace anchored with a hairline left rail.
            </ReasoningBlock>
            <ReasoningBlock variant="bordered" title="Bordered trace" duration="1.8s" defaultOpen>
              Crisp background card for denser multi-panel layouts.
            </ReasoningBlock>
            <ReasoningBlock variant="accent" title="Accent trace" duration="2.2s" defaultOpen>
              Highlighted left border matching your active primary token.
            </ReasoningBlock>
          </div>
        </ComponentPreview>
      </DocSection>

      <DocSection title="API Reference">
        <PropsTable rows={propsRows} />
      </DocSection>
    </DocPage>
  );
}

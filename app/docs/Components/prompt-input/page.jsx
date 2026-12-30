"use client";

import React, { useState } from "react";
import { toast } from "sonner";
import { PromptInput } from "@/src/components/ui/prompt-input";
import {
  DocPage,
  DocHeader,
  DocSection,
  InstallCommand,
  ComponentPreview,
  PropsTable,
} from "@/components/docs";

const defaultCode = `import { PromptInput } from "@/components/ui/prompt-input";

export default function PromptInputDemo() {
  return (
    <PromptInput
      placeholder="Ask about your codebase..."
      attachments={["schema.prisma"]}
      onSubmit={(prompt) => console.log("Submitted:", prompt)}
      className="max-w-xl"
    />
  );
}`;

const variantsCode = `import { PromptInput } from "@/components/ui/prompt-input";

export default function PromptInputVariants() {
  return (
    <div className="w-full max-w-xl space-y-5">
      <PromptInput variant="minimal" placeholder="Minimal composer..." />
      <PromptInput variant="elevated" placeholder="Elevated card composer..." />
      <PromptInput variant="pill" placeholder="Compact pill prompt..." />
    </div>
  );
}`;

const sizesCode = `import { PromptInput } from "@/components/ui/prompt-input";

export default function PromptInputSizes() {
  return (
    <div className="w-full max-w-xl space-y-4">
      <PromptInput size="sm" hint="" placeholder="Small (sm)..." />
      <PromptInput size="md" hint="" placeholder="Medium (md)..." />
      <PromptInput size="lg" hint="" placeholder="Large (lg)..." />
    </div>
  );
}`;

const propsRows = [
  { prop: "variant", type: '"default" | "minimal" | "pill" | "elevated"', default: '"default"', description: "Visual surface style of the composer." },
  { prop: "size", type: '"sm" | "md" | "lg"', default: '"md"', description: "Padding and text scale for multi-line variants." },
  { prop: "value / defaultValue", type: "string", default: '""', description: "Controlled or uncontrolled prompt text." },
  { prop: "onSubmit", type: "(prompt: string, attachments) => void", default: "undefined", description: "Triggered on Enter or clicking Send." },
  { prop: "isStreaming / onStop", type: "boolean / fn", default: "false", description: "Switches Send to Stop during streaming." },
  { prop: "attachments", type: "(string | { name: string })[]", default: "[]", description: "Chips displayed above the textarea." },
];

export default function PromptInputDocPage() {
  const [attachments, setAttachments] = useState(["schema.prisma"]);
  const [streaming, setStreaming] = useState(false);

  const handleSubmit = () => {
    setStreaming(true);
    toast("Prompt submitted");
    setTimeout(() => setStreaming(false), 1500);
  };

  return (
    <DocPage>
      <DocHeader
        category="AI & Agents"
        title="Prompt Input"
        description="Auto-expanding prompt composer with four variants, three sizes, attachment chips, and streaming stop state."
      />

      <ComponentPreview code={defaultCode}>
        <PromptInput
          placeholder="Ask about your codebase..."
          attachments={attachments}
          onRemoveAttachment={(i) => setAttachments((prev) => prev.filter((_, idx) => idx !== i))}
          onAttachClick={() => setAttachments((prev) => [...prev, `context-${prev.length + 1}.ts`])}
          isStreaming={streaming}
          onSubmit={handleSubmit}
          onStop={() => setStreaming(false)}
          className="max-w-xl"
        />
      </ComponentPreview>

      <DocSection title="Installation">
        <InstallCommand command="npx elementra-ui add prompt-input" />
        <p className="text-xs text-muted-foreground">
          Dependencies: <code className="font-mono text-foreground">clsx</code>, <code className="font-mono text-foreground">tailwind-merge</code>, <code className="font-mono text-foreground">lucide-react</code>
        </p>
      </DocSection>

      <DocSection title="Variants" className="space-y-8">
        <ComponentPreview title="Surface styles" description="Switch between minimal, elevated, and single-line pill composers." code={variantsCode}>
          <div className="w-full max-w-xl space-y-5">
            <PromptInput variant="minimal" placeholder="Minimal composer..." onSubmit={() => toast("Sent")} />
            <PromptInput variant="elevated" placeholder="Elevated card composer..." onSubmit={() => toast("Sent")} />
            <PromptInput variant="pill" placeholder="Compact pill prompt..." onAttachClick={() => toast("Attach")} onSubmit={() => toast("Sent")} />
          </div>
        </ComponentPreview>

        <ComponentPreview title="Sizes" description="Adjust composer density from sidebars (sm) to hero prompts (lg)." code={sizesCode}>
          <div className="w-full max-w-xl space-y-4">
            <PromptInput size="sm" hint="" placeholder="Small (sm)..." onSubmit={() => toast("Sent")} />
            <PromptInput size="md" hint="" placeholder="Medium (md)..." onSubmit={() => toast("Sent")} />
            <PromptInput size="lg" hint="" placeholder="Large (lg)..." onSubmit={() => toast("Sent")} />
          </div>
        </ComponentPreview>
      </DocSection>

      <DocSection title="API Reference">
        <PropsTable rows={propsRows} />
      </DocSection>
    </DocPage>
  );
}

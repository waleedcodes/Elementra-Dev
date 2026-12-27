"use client";

import React from "react";
import { ToolCall } from "@/src/components/ui/tool-call";
import {
  DocPage,
  DocHeader,
  DocSection,
  InstallCommand,
  ComponentPreview,
  PropsTable,
} from "@/components/docs";

const defaultCode = `import { ToolCall } from "@/components/ui/tool-call";

export default function ToolCallDemo() {
  return (
    <div className="w-full max-w-lg space-y-2.5">
      <ToolCall
        name="search_docs"
        status="success"
        duration="142ms"
        defaultOpen
        input={{ query: "dialog focus trap", limit: 3 }}
        output={{ matches: 3, top: "/docs/Components/dialog" }}
      />
      <ToolCall name="run_tests" status="running" input={{ suite: "button" }} />
    </div>
  );
}`;

const variantsCode = `import { ToolCall } from "@/components/ui/tool-call";

export default function ToolCallVariants() {
  return (
    <div className="w-full max-w-lg space-y-3">
      <ToolCall variant="compact" name="read_file" status="success" duration="12ms" input={{ path: "app/page.jsx" }} />
      <ToolCall variant="terminal" name="npm run build" status="success" duration="8.4s" defaultOpen output="✓ Generating static pages (100/100)" />
    </div>
  );
}`;

const propsRows = [
  { prop: "name", type: "string", default: "—", description: "Tool or function name invoked by the agent." },
  { prop: "variant", type: '"default" | "compact" | "terminal"', default: '"default"', description: "Visual surface preset." },
  { prop: "status", type: '"pending" | "running" | "success" | "error"', default: '"success"', description: "Execution status badge and icon." },
  { prop: "duration", type: "string", default: "undefined", description: "Optional runtime label." },
  { prop: "input / output", type: "object | string", default: "undefined", description: "Collapsible JSON payloads." },
  { prop: "defaultOpen", type: "boolean", default: "false", description: "Expands payloads on initial mount." },
];

export default function ToolCallDocPage() {
  return (
    <DocPage>
      <DocHeader
        category="AI & Agents"
        title="Tool Call"
        description="Structured card for inspecting AI agent tool invocations with default, compact, and dark terminal variants."
      />

      <ComponentPreview code={defaultCode}>
        <div className="w-full max-w-lg space-y-2.5">
          <ToolCall
            name="search_docs"
            status="success"
            duration="142ms"
            defaultOpen
            input={{ query: "dialog focus trap", limit: 3 }}
            output={{ matches: 3, top: "/docs/Components/dialog" }}
          />
          <ToolCall name="run_tests" status="running" input={{ suite: "components/button" }} />
          <ToolCall name="deploy_preview" status="error" duration="810ms" output={{ error: "Missing VERCEL_TOKEN" }} />
        </div>
      </ComponentPreview>

      <DocSection title="Installation">
        <InstallCommand command="npx elementra-ui add tool-call" />
      </DocSection>

      <DocSection title="Variants">
        <ComponentPreview code={variantsCode}>
          <div className="w-full max-w-lg space-y-3">
            <ToolCall variant="compact" name="read_file" status="success" duration="12ms" input={{ path: "app/page.jsx" }} />
            <ToolCall variant="terminal" name="npm run build" status="success" duration="8.4s" defaultOpen output="✓ Generating static pages (100/100)" />
          </div>
        </ComponentPreview>
      </DocSection>

      <DocSection title="API Reference">
        <PropsTable rows={propsRows} />
      </DocSection>
    </DocPage>
  );
}

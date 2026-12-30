"use client";

import React from "react";
import { CopyButton } from "@/src/components/ui/copy-button";
import {
  DocPage,
  DocHeader,
  DocSection,
  InstallCommand,
  ComponentPreview,
  PropsTable,
} from "@/components/docs";

const defaultCode = `import { CopyButton } from "@/components/ui/copy-button";

export default function CopyButtonDemo() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <CopyButton value="npx elementra-ui add copy-button" label="Copy CLI" />
      <CopyButton value="sk_live_demo_key_12345" variant="default" label="Copy key" />
      <CopyButton value="https://elementra-ui.vercel.app" variant="ghost" />
      <CopyButton value="npm i elementra-ui" variant="inline" label="npm i elementra-ui" />
    </div>
  );
}`;

const propsRows = [
  { prop: "value", type: "string", default: '""', description: "Text written to the clipboard." },
  { prop: "label", type: "string", default: "undefined", description: "Optional button label (icon-only when omitted)." },
  { prop: "copiedLabel", type: "string", default: '"Copied"', description: "Temporary label displayed after copying." },
  { prop: "variant", type: '"default" | "outline" | "ghost" | "inline"', default: '"outline"', description: "Surface appearance." },
  { prop: "size", type: '"sm" | "md" | "lg"', default: '"md"', description: "Button padding and icon size." },
  { prop: "resetDelay", type: "number", default: "1800", description: "Milliseconds before reverting from Check back to Copy." },
];

export default function CopyButtonDocPage() {
  return (
    <DocPage>
      <DocHeader
        category="Developer Tools"
        title="Copy Button"
        description="Accessible clipboard button with animated Copy → Check feedback and legacy execCommand fallback."
      />

      <ComponentPreview code={defaultCode}>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <CopyButton value="npx elementra-ui add copy-button" label="Copy CLI" />
          <CopyButton value="sk_live_demo_key_12345" variant="default" label="Copy key" />
          <CopyButton value="https://elementra-ui.vercel.app" variant="ghost" />
          <CopyButton value="npm i elementra-ui" variant="inline" label="npm i elementra-ui" />
        </div>
      </ComponentPreview>

      <DocSection title="Installation">
        <InstallCommand command="npx elementra-ui add copy-button" />
      </DocSection>

      <DocSection title="Sizes">
        <ComponentPreview code={`<CopyButton size="sm" value="hi" />\n<CopyButton size="md" value="hi" />\n<CopyButton size="lg" value="hi" />`}>
          <div className="flex items-center gap-3">
            <CopyButton size="sm" value="small" label="Small" />
            <CopyButton size="md" value="medium" label="Medium" />
            <CopyButton size="lg" value="large" label="Large" />
          </div>
        </ComponentPreview>
      </DocSection>

      <DocSection title="Props">
        <PropsTable rows={propsRows} />
      </DocSection>
    </DocPage>
  );
}

"use client";

import React from "react";
import { CommandSnippet } from "@/src/components/ui/command-snippet";
import {
  DocPage,
  DocHeader,
  DocSection,
  InstallCommand,
  ComponentPreview,
  PropsTable,
} from "@/components/docs";

const defaultCode = `import { CommandSnippet } from "@/components/ui/command-snippet";

export default function CommandSnippetDemo() {
  return (
    <div className="w-full max-w-lg space-y-3">
      <CommandSnippet command="npx elementra-ui add button" />
      <CommandSnippet
        tabs={[
          { label: "npm", command: "npm install elementra-ui" },
          { label: "pnpm", command: "pnpm add elementra-ui" },
          { label: "bun", command: "bun add elementra-ui" },
        ]}
      />
    </div>
  );
}`;

const variantsCode = `import { CommandSnippet } from "@/components/ui/command-snippet";

export default function CommandSnippetVariants() {
  return (
    <div className="w-full max-w-lg space-y-3">
      <CommandSnippet variant="dark" command="npm run build" />
      <CommandSnippet variant="minimal" command="git status" />
      <div>
        <CommandSnippet variant="inline" command="npx elementra-ui init" />
      </div>
    </div>
  );
}`;

const propsRows = [
  { prop: "variant", type: '"default" | "dark" | "minimal" | "inline"', default: '"default"', description: "Visual surface preset." },
  { prop: "command", type: "string", default: '""', description: "Single command string when tabs are not used." },
  { prop: "tabs", type: "{ label: string; command: string }[]", default: "[]", description: "Optional tabbed command variants." },
  { prop: "prefix", type: "string", default: '"$"', description: "Leading prompt glyph displayed before the command." },
];

export default function CommandSnippetDocPage() {
  return (
    <DocPage>
      <DocHeader
        category="Developer Tools"
        title="Command Snippet"
        description="Terminal command box with default, dark, minimal, and inline variants plus tabbed commands."
      />

      <ComponentPreview code={defaultCode}>
        <div className="w-full max-w-lg space-y-3">
          <CommandSnippet command="npx elementra-ui add button" />
          <CommandSnippet
            tabs={[
              { label: "npm", command: "npm install elementra-ui" },
              { label: "pnpm", command: "pnpm add elementra-ui" },
              { label: "bun", command: "bun add elementra-ui" },
            ]}
          />
        </div>
      </ComponentPreview>

      <DocSection title="Installation">
        <InstallCommand command="npx elementra-ui add command-snippet" />
      </DocSection>

      <DocSection title="Variants">
        <ComponentPreview code={variantsCode}>
          <div className="w-full max-w-lg space-y-3">
            <CommandSnippet variant="dark" command="npm run build" />
            <CommandSnippet variant="minimal" command="git status" />
            <div className="flex justify-center">
              <CommandSnippet variant="inline" command="npx elementra-ui init" />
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

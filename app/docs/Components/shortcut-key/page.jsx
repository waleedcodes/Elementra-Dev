"use client";

import React from "react";
import { Kbd, ShortcutList } from "@/src/components/ui/shortcut-key";
import {
  DocPage,
  DocHeader,
  DocSection,
  InstallCommand,
  ComponentPreview,
  PropsTable,
} from "@/components/docs";

const shortcuts = [
  { label: "Open command palette", keys: ["⌘", "K"] },
  { label: "Toggle sidebar", keys: ["⌘", "B"] },
  { label: "Send prompt", keys: ["Enter"] },
  { label: "New line in composer", keys: ["Shift", "Enter"] },
];

const defaultCode = `import { Kbd, ShortcutList } from "@/components/ui/shortcut-key";

export default function ShortcutKeyDemo() {
  return (
    <div className="space-y-4 max-w-md">
      <p className="text-sm">
        Press <Kbd>⌘</Kbd> <Kbd>K</Kbd> to search docs.
      </p>
      <ShortcutList
        items={[
          { label: "Open command palette", keys: ["⌘", "K"] },
          { label: "Toggle sidebar", keys: ["⌘", "B"] },
          { label: "New line", keys: ["Shift", "Enter"] },
        ]}
      />
    </div>
  );
}`;

const propsRows = [
  { prop: "Kbd", type: "component", default: "—", description: "Inline styled keyboard key cap." },
  { prop: "ShortcutList.items", type: "{ label: string; keys: string[] }[]", default: "[]", description: "Rows pairing descriptions with key combinations." },
];

export default function ShortcutKeyDocPage() {
  return (
    <DocPage>
      <DocHeader
        category="Developer Tools"
        title="Shortcut Key"
        description="Inline keyboard key caps and structured keybinding cheat-sheet lists."
      />

      <ComponentPreview code={defaultCode}>
        <div className="w-full max-w-md space-y-4">
          <p className="text-center text-sm text-muted-foreground">
            Press <Kbd>⌘</Kbd> <Kbd>K</Kbd> to open command search.
          </p>
          <ShortcutList items={shortcuts} />
        </div>
      </ComponentPreview>

      <DocSection title="Installation">
        <InstallCommand command="npx elementra-ui add shortcut-key" />
      </DocSection>

      <DocSection title="API Reference">
        <PropsTable rows={propsRows} />
      </DocSection>
    </DocPage>
  );
}

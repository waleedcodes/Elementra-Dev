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
      <ShortcutList items={shortcuts} />
    </div>
  );
}`;

const variantsCode = `import { Kbd, ShortcutList } from "@/components/ui/shortcut-key";

export default function ShortcutKeyVariants() {
  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-4 text-xs">
        <Kbd variant="default">⌘</Kbd>
        <Kbd variant="outline">Shift</Kbd>
        <Kbd variant="flat">Esc</Kbd>
        <Kbd variant="outline" size="sm">K</Kbd>
      </div>
      <ShortcutList variant="compact" kbdVariant="outline" items={shortcuts} />
      <ShortcutList variant="minimal" kbdVariant="flat" items={shortcuts} />
    </div>
  );
}`;

const propsRows = [
  { prop: "Kbd.variant", type: '"default" | "outline" | "flat"', default: '"default"', description: "Keycap visual styling." },
  { prop: "Kbd.size", type: '"sm" | "md"', default: '"md"', description: "Keycap height and font size." },
  { prop: "ShortcutList.items", type: "{ label: string; keys: string[] }[]", default: "[]", description: "Rows pairing descriptions with key combinations." },
  { prop: "ShortcutList.variant", type: '"default" | "compact" | "minimal"', default: '"default"', description: "List container framing and row density." },
  { prop: "ShortcutList.kbdVariant", type: '"default" | "outline" | "flat"', default: '"default"', description: "Forwarded keycap variant for list rows." },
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

      <DocSection title="Variants">
        <ComponentPreview code={variantsCode}>
          <div className="w-full max-w-md space-y-6">
            <div className="flex flex-wrap items-center justify-center gap-4 text-xs text-muted-foreground">
              <span className="inline-flex items-center gap-1.5">default <Kbd variant="default">⌘</Kbd></span>
              <span className="inline-flex items-center gap-1.5">outline <Kbd variant="outline">Shift</Kbd></span>
              <span className="inline-flex items-center gap-1.5">flat <Kbd variant="flat">Esc</Kbd></span>
              <span className="inline-flex items-center gap-1.5">sm <Kbd variant="outline" size="sm">K</Kbd></span>
            </div>
            <ShortcutList variant="compact" kbdVariant="outline" items={shortcuts} />
            <ShortcutList variant="minimal" kbdVariant="flat" items={shortcuts} />
          </div>
        </ComponentPreview>
      </DocSection>

      <DocSection title="API Reference">
        <PropsTable rows={propsRows} />
      </DocSection>
    </DocPage>
  );
}

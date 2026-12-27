"use client";

import React, { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { DiffViewer } from "@/src/components/ui/diff-viewer";
import {
  DocPage,
  DocHeader,
  DocSection,
  InstallCommand,
  ComponentPreview,
  PropsTable,
} from "@/components/docs";

const diffLines = [
  { type: "context", oldLine: 5, newLine: 5, content: "content: [" },
  { type: "context", oldLine: 6, newLine: 6, content: '  "./pages/**/*.{js,jsx,ts,tsx}",' },
  { type: "remove", oldLine: 7, newLine: null, content: '  "./app/**/*.{js,jsx,ts,tsx}"' },
  { type: "add", oldLine: null, newLine: 7, content: '  "./app/**/*.{js,jsx,ts,tsx}",' },
  { type: "add", oldLine: null, newLine: 8, content: '  "./src/**/*.{js,jsx,ts,tsx}",' },
  { type: "context", oldLine: 8, newLine: 9, content: "]," },
];

const defaultCode = `import { DiffViewer } from "@/components/ui/diff-viewer";

const lines = [
  { type: "context", oldLine: 5, newLine: 5, content: "content: [" },
  { type: "remove", oldLine: 7, content: '  "./app/**/*.{js,jsx,ts,tsx}"' },
  { type: "add", newLine: 7, content: '  "./app/**/*.{js,jsx,ts,tsx}",' },
  { type: "add", newLine: 8, content: '  "./src/**/*.{js,jsx,ts,tsx}",' },
  { type: "context", oldLine: 8, newLine: 9, content: "]," },
];

export default function DiffViewerDemo() {
  return (
    <DiffViewer
      filename="tailwind.config.js"
      lines={lines}
      onAccept={() => console.log("accepted")}
      onReject={() => console.log("rejected")}
    />
  );
}`;

const variantsCode = `import { DiffViewer } from "@/components/ui/diff-viewer";

export default function DiffViewerVariants() {
  return (
    <div className="space-y-4">
      <DiffViewer variant="compact" filename="tailwind.config.js" lines={lines} />
      <DiffViewer variant="minimal" filename="tailwind.config.js" lines={lines} />
      <DiffViewer variant="dark" filename="tailwind.config.js" lines={lines} onAccept={() => {}} onReject={() => {}} />
    </div>
  );
}`;

const propsRows = [
  { prop: "filename", type: "string", default: "undefined", description: "File path shown in the diff header." },
  { prop: "lines", type: "{ type: 'context' | 'add' | 'remove', oldLine?, newLine?, content }[]", default: "[]", description: "Unified diff line entries." },
  { prop: "variant", type: '"default" | "compact" | "minimal" | "dark"', default: '"default"', description: "Visual surface and line-number density." },
  { prop: "onAccept / onReject", type: "() => void", default: "undefined", description: "Optional handlers for reviewing agent edits." },
  { prop: "status", type: "string", default: "undefined", description: "Replaces buttons with a resolved status label." },
];

export default function DiffViewerDocPage() {
  const [status, setStatus] = useState(null);

  return (
    <DocPage>
      <DocHeader
        category="AI & Agents"
        title="Diff Viewer"
        description="Unified code diff view for reviewing AI-proposed edits with line numbers, change counts, and accept/reject controls."
      />

      <ComponentPreview code={defaultCode}>
        <div className="w-full max-w-xl space-y-3">
          <DiffViewer
            filename="tailwind.config.js"
            lines={diffLines}
            status={status}
            onAccept={() => {
              setStatus("accepted");
              toast.success("Diff applied");
            }}
            onReject={() => {
              setStatus("rejected");
              toast("Diff rejected");
            }}
          />
          {status && (
            <Button variant="outline" size="sm" onClick={() => setStatus(null)}>
              Reset review
            </Button>
          )}
        </div>
      </ComponentPreview>

      <DocSection title="Installation">
        <InstallCommand command="npx elementra-ui add diff-viewer" />
      </DocSection>

      <DocSection title="Variants">
        <ComponentPreview code={variantsCode}>
          <div className="w-full max-w-xl space-y-6">
            <div className="space-y-2">
              <p className="font-mono text-[11px] text-muted-foreground">compact</p>
              <DiffViewer variant="compact" filename="tailwind.config.js" lines={diffLines} />
            </div>
            <div className="space-y-2">
              <p className="font-mono text-[11px] text-muted-foreground">minimal</p>
              <DiffViewer variant="minimal" filename="tailwind.config.js" lines={diffLines} />
            </div>
            <div className="space-y-2">
              <p className="font-mono text-[11px] text-muted-foreground">dark</p>
              <DiffViewer
                variant="dark"
                filename="tailwind.config.js"
                lines={diffLines}
                onAccept={() => toast.success("Applied dark diff")}
                onReject={() => toast("Rejected dark diff")}
              />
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

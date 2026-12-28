"use client";

import React from "react";
import { LogViewer } from "@/src/components/ui/log-viewer";
import {
  DocPage,
  DocHeader,
  DocSection,
  InstallCommand,
  ComponentPreview,
  PropsTable,
} from "@/components/docs";

const entries = [
  { timestamp: "12:04:01", level: "info", message: "Starting production build (Turbopack)" },
  { timestamp: "12:04:09", level: "warn", message: "Optimizing image remotePatterns config" },
  { timestamp: "12:04:12", level: "info", message: "Generating static pages (0/103)" },
  { timestamp: "12:04:14", level: "error", message: "Missing optional env var: ANALYTICS_KEY" },
  { timestamp: "12:04:16", level: "info", message: "Finalizing page optimization" },
];

const defaultCode = `import { LogViewer } from "@/components/ui/log-viewer";

const entries = [
  { timestamp: "12:04:01", level: "info", message: "Starting production build" },
  { timestamp: "12:04:09", level: "warn", message: "Optimizing remotePatterns" },
  { timestamp: "12:04:14", level: "error", message: "Missing ANALYTICS_KEY" },
];

export default function LogViewerDemo() {
  return <LogViewer title="Build logs" entries={entries} />;
}`;

const variantsCode = `import { LogViewer } from "@/components/ui/log-viewer";

export default function LogViewerVariants() {
  return (
    <div className="space-y-4">
      <LogViewer variant="dark" title="Build logs" entries={entries} />
      <LogViewer variant="compact" title="Compact" entries={entries} />
      <LogViewer variant="minimal" title="Minimal" entries={entries} />
    </div>
  );
}`;

const propsRows = [
  { prop: "entries", type: "{ timestamp?, level?: 'info' | 'warn' | 'error' | 'success', message }[]", default: "[]", description: "Ordered list of log lines." },
  { prop: "variant", type: '"default" | "dark" | "compact" | "minimal"', default: '"default"', description: "Console surface theme and line density." },
  { prop: "title", type: "string", default: '"Logs"', description: "Header title text." },
];

export default function LogViewerDocPage() {
  return (
    <DocPage>
      <DocHeader
        category="Developer Tools"
        title="Log Viewer"
        description="Console and build log panel with severity filter pills, timestamps, and copy-all support."
      />

      <ComponentPreview code={defaultCode}>
        <LogViewer title="Build logs" entries={entries} className="max-w-xl" />
      </ComponentPreview>

      <DocSection title="Installation">
        <InstallCommand command="npx elementra-ui add log-viewer" />
      </DocSection>

      <DocSection title="Variants">
        <ComponentPreview code={variantsCode}>
          <div className="w-full max-w-xl space-y-5">
            <LogViewer variant="dark" title="Build logs" entries={entries} />
            <LogViewer variant="compact" title="Compact" entries={entries} />
            <LogViewer variant="minimal" title="Minimal" entries={entries} />
          </div>
        </ComponentPreview>
      </DocSection>

      <DocSection title="API Reference">
        <PropsTable rows={propsRows} />
      </DocSection>
    </DocPage>
  );
}

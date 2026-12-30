"use client";

import React from "react";
import { JsonViewer } from "@/src/components/ui/json-viewer";
import {
  DocPage,
  DocHeader,
  DocSection,
  InstallCommand,
  ComponentPreview,
  PropsTable,
} from "@/components/docs";

const samplePayload = {
  package: "elementra-ui",
  version: "1.2.0",
  components: 105,
  stable: true,
  stack: ["Next.js 16.5", "React 19.3", "Tailwind CSS v4.3"],
  registry: {
    endpoint: "/r/registry.json",
    llms: "/llms.txt",
    license: "MIT",
  },
};

const defaultCode = `import { JsonViewer } from "@/components/ui/json-viewer";

export default function WebhookPayload({ data }) {
  return <JsonViewer data={data} title="webhook.json" defaultExpandedDepth={2} />;
}`;

const propsRows = [
  { prop: "data", type: "unknown", default: "undefined", description: "Any JSON-serializable object, array, or primitive." },
  { prop: "title", type: "string", default: '"payload.json"', description: "Header filename label." },
  { prop: "defaultExpandedDepth", type: "number", default: "2", description: "Tree depth initially expanded on mount." },
  { prop: "showCopy", type: "boolean", default: "true", description: "Displays the Copy JSON header button." },
];

export default function JsonViewerDocPage() {
  return (
    <DocPage>
      <DocHeader
        category="Developer Tools"
        title="JSON Viewer"
        description="Collapsible tree inspector for API responses and webhooks with type-colored primitives and one-click JSON copy."
      />

      <ComponentPreview code={defaultCode}>
        <div className="w-full max-w-xl">
          <JsonViewer data={samplePayload} title="release-manifest.json" />
        </div>
      </ComponentPreview>

      <DocSection title="Installation">
        <InstallCommand command="npx elementra-ui add json-viewer" />
      </DocSection>

      <DocSection title="Props">
        <PropsTable rows={propsRows} />
      </DocSection>
    </DocPage>
  );
}

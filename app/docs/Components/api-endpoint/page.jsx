"use client";

import React from "react";
import { ApiEndpoint } from "@/src/components/ui/api-endpoint";
import {
  DocPage,
  DocHeader,
  DocSection,
  InstallCommand,
  ComponentPreview,
  PropsTable,
} from "@/components/docs";

const defaultCode = `import { ApiEndpoint } from "@/components/ui/api-endpoint";

export default function ApiEndpointDemo() {
  return (
    <div className="w-full max-w-lg space-y-2.5">
      <ApiEndpoint method="GET" path="/v1/components" description="List all available components." />
      <ApiEndpoint method="POST" path="/v1/agents/runs" auth description="Start a new agent execution." />
      <ApiEndpoint method="DELETE" path="/v1/sessions/:id" auth description="Revoke an active session." />
    </div>
  );
}`;

const variantsCode = `import { ApiEndpoint } from "@/components/ui/api-endpoint";

export default function ApiEndpointVariants() {
  return (
    <div className="w-full max-w-lg space-y-3">
      <ApiEndpoint variant="compact" method="GET" path="/v1/components" />
      <ApiEndpoint variant="bordered" method="POST" path="/v1/agents/runs" auth description="Left stripe keyed to HTTP method." />
      <ApiEndpoint variant="minimal" method="DELETE" path="/v1/sessions/:id" description="Clean hairline list style." />
    </div>
  );
}`;

const propsRows = [
  { prop: "method", type: '"GET" | "POST" | "PUT" | "PATCH" | "DELETE"', default: '"GET"', description: "HTTP method displayed in the leading badge." },
  { prop: "path", type: "string", default: '"/"', description: "Route path rendered in monospace." },
  { prop: "description", type: "string", default: "undefined", description: "Optional concise summary below the route." },
  { prop: "variant", type: '"default" | "compact" | "minimal" | "bordered"', default: '"default"', description: "Card framing and density." },
  { prop: "size", type: '"sm" | "md"', default: '"md"', description: "Badge and path text scale." },
  { prop: "auth", type: "boolean", default: "false", description: "Displays a lock indicator when authentication is required." },
];

export default function ApiEndpointDocPage() {
  return (
    <DocPage>
      <DocHeader
        category="Developer Tools"
        title="API Endpoint"
        description="Compact HTTP route signature bar with color-coded method badge, auth flag, and copy button."
      />

      <ComponentPreview code={defaultCode}>
        <div className="w-full max-w-lg space-y-2.5">
          <ApiEndpoint method="GET" path="/v1/components" description="List all available components." />
          <ApiEndpoint method="POST" path="/v1/agents/runs" auth description="Start a new agent execution." />
          <ApiEndpoint method="DELETE" path="/v1/sessions/:id" auth description="Revoke an active session." />
        </div>
      </ComponentPreview>

      <DocSection title="Installation">
        <InstallCommand command="npx elementra-ui add api-endpoint" />
      </DocSection>

      <DocSection title="Variants">
        <ComponentPreview code={variantsCode}>
          <div className="w-full max-w-lg space-y-3">
            <ApiEndpoint variant="compact" method="GET" path="/v1/components" />
            <ApiEndpoint variant="bordered" method="POST" path="/v1/agents/runs" auth description="Left stripe keyed to HTTP method." />
            <ApiEndpoint variant="minimal" method="DELETE" path="/v1/sessions/:id" description="Clean hairline list style." />
          </div>
        </ComponentPreview>
      </DocSection>

      <DocSection title="API Reference">
        <PropsTable rows={propsRows} />
      </DocSection>
    </DocPage>
  );
}

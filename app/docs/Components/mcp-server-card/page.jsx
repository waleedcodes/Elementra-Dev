"use client";

import React, { useState } from "react";
import { toast } from "sonner";
import { McpServerCard } from "@/src/components/ui/mcp-server-card";
import {
  DocPage,
  DocHeader,
  DocSection,
  InstallCommand,
  ComponentPreview,
  PropsTable,
} from "@/components/docs";

const defaultCode = `import { McpServerCard } from "@/components/ui/mcp-server-card";

export default function McpServerCardDemo() {
  return (
    <McpServerCard
      name="github-mcp"
      transport="stdio"
      status="connected"
      toolCount={12}
      description="Issues, pull requests, and repository search."
      enabled
      onToggle={(next) => console.log("enabled:", next)}
      onReconnect={() => console.log("reconnect")}
    />
  );
}`;

const variantsCode = `import { McpServerCard } from "@/components/ui/mcp-server-card";

export default function McpServerCardVariants() {
  return (
    <div className="space-y-3">
      <McpServerCard variant="compact" name="github-mcp" transport="stdio" status="connected" toolCount={12} enabled onToggle={() => {}} />
      <McpServerCard variant="bordered" name="postgres-docs" transport="sse" status="error" toolCount={4} description="Read-only schema queries." enabled />
      <McpServerCard variant="minimal" name="linear-mcp" transport="http" status="connecting" toolCount={9} description="Issues and cycle updates." enabled />
    </div>
  );
}`;

const propsRows = [
  { prop: "name", type: "string", default: "—", description: "Server identifier displayed in monospace." },
  { prop: "transport", type: "string", default: '"stdio"', description: "Transport protocol label (e.g. stdio, sse, http)." },
  { prop: "status", type: '"connected" | "connecting" | "disconnected" | "error"', default: '"connected"', description: "Connection indicator state." },
  { prop: "toolCount", type: "number", default: "0", description: "Number of exposed tools." },
  { prop: "variant", type: '"default" | "compact" | "minimal" | "bordered"', default: '"default"', description: "Card density and status accent style." },
  { prop: "enabled / onToggle", type: "boolean / fn", default: "true", description: "Controls the enable/disable switch." },
  { prop: "onReconnect", type: "() => void", default: "undefined", description: "Shows a manual reconnect icon button." },
];

export default function McpServerCardDocPage() {
  const [githubEnabled, setGithubEnabled] = useState(true);
  const [dbEnabled, setDbEnabled] = useState(true);

  return (
    <DocPage>
      <DocHeader
        category="AI & Agents"
        title="MCP Server Card"
        description="Connection management card for Model Context Protocol servers with transport tags, tool counts, and toggle controls."
      />

      <ComponentPreview code={defaultCode}>
        <div className="w-full max-w-lg space-y-2.5">
          <McpServerCard
            name="github-mcp"
            transport="stdio"
            status={githubEnabled ? "connected" : "disconnected"}
            toolCount={12}
            description="Issues, pull requests, and repository search."
            enabled={githubEnabled}
            onToggle={setGithubEnabled}
            onReconnect={() => toast.success("Reconnected to github-mcp")}
          />
          <McpServerCard
            name="postgres-docs"
            transport="sse"
            status={dbEnabled ? "error" : "disconnected"}
            toolCount={4}
            description="Read-only schema inspection and documentation queries."
            enabled={dbEnabled}
            onToggle={setDbEnabled}
            onReconnect={() => toast("Retrying connection...")}
          />
        </div>
      </ComponentPreview>

      <DocSection title="Installation">
        <InstallCommand command="npx elementra-ui add mcp-server-card" />
      </DocSection>

      <DocSection title="Variants">
        <ComponentPreview code={variantsCode}>
          <div className="w-full max-w-lg space-y-5">
            <div className="space-y-2">
              <p className="font-mono text-[11px] text-muted-foreground">compact</p>
              <McpServerCard
                variant="compact"
                name="github-mcp"
                transport="stdio"
                status="connected"
                toolCount={12}
                enabled={githubEnabled}
                onToggle={setGithubEnabled}
              />
            </div>
            <div className="space-y-2">
              <p className="font-mono text-[11px] text-muted-foreground">bordered</p>
              <McpServerCard
                variant="bordered"
                name="postgres-docs"
                transport="sse"
                status="error"
                toolCount={4}
                description="Read-only schema inspection and documentation queries."
                enabled={dbEnabled}
                onToggle={setDbEnabled}
              />
            </div>
            <div className="space-y-2">
              <p className="font-mono text-[11px] text-muted-foreground">minimal</p>
              <McpServerCard
                variant="minimal"
                name="linear-mcp"
                transport="http"
                status="connecting"
                toolCount={9}
                description="Issues, projects, and cycle updates."
                enabled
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

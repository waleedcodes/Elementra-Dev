"use client";

import React from "react";
import Link from "next/link";
import {
  DocPage,
  DocHeader,
  DocSection,
  DocCallout,
  InstallCommand,
  CodeBlock,
} from "@/components/docs";

const mcpJsonConfig = `{
  "mcpServers": {
    "elementra-ui": {
      "command": "npx",
      "args": ["-y", "elementra-ui", "mcp"]
    }
  }
}`;

const codexTomlConfig = `[mcp_servers.elementra-ui]
command = "npx"
args = ["-y", "elementra-ui", "mcp"]`;

const agentWorkflowCode = `1. Call get_design_system() -> load Solar Edge light/dark tokens & rules
2. Call search_blocks() or search_components({ coreOnly: true })
3. Call get_component_api({ name: "data-table" }) and get_demo({ name: "data-table" })
4. Install into project: npx elementra-ui add data-table metric-grid drawer --json
5. Verify project health: npx elementra-ui validate --json`;

const toolRows = [
  {
    prop: "search_components",
    type: "{ query?, category?, coreOnly?, limit? }",
    default: "limit: 20",
    description: "Search all 105 components by keyword, category, or curated Core-20 AI-ready status.",
  },
  {
    prop: "get_component",
    type: "{ name, includeSource? }",
    default: "includeSource: true",
    description: "Fetch metadata, exports, dependencies, install command, and JSX source.",
  },
  {
    prop: "get_component_api",
    type: "{ name }",
    default: "required",
    description: "Inspect exact named exports, valid variant/size keys, and documented props.",
  },
  {
    prop: "get_demo",
    type: "{ name }",
    default: "required",
    description: "Retrieve verified usage snippets extracted directly from documentation.",
  },
  {
    prop: "search_blocks",
    type: "{ query?, includeCode? }",
    default: "includeCode: true",
    description: "Browse multi-component blocks (AI Chat Workspace, Agent Run Drawer, Coding Review, MCP Settings, Team Overview).",
  },
  {
    prop: "get_design_system",
    type: "{}",
    default: "—",
    description: "Load Solar Edge light/dark CSS tokens, semantic classes, and styling rules.",
  },
];

export default function McpDocsPage() {
  return (
    <DocPage>
      <DocHeader
        category="Getting Started"
        title="MCP & AI Agents"
        description="Connect Claude Code, Cursor, Codex, and Antigravity directly to Elementra UI's verified catalog, typed APIs, blocks, and Solar Edge tokens over stdio MCP."
      />

      <DocSection
        title="1. Connect via Claude Code or CLI"
        description="Start the built-in zero-dependency stdio JSON-RPC MCP server or print client configs."
      >
        <div className="space-y-3">
          <InstallCommand command="claude mcp add elementra-ui -- npx -y elementra-ui mcp" />
          <InstallCommand command="npx elementra-ui mcp --print-config" />
        </div>
      </DocSection>

      <DocSection
        title="2. .mcp.json / Cursor & Codex Configuration"
        description="Drop either snippet into your repository's .mcp.json, ~/.cursor/mcp.json, or ~/.codex/config.toml."
      >
        <div className="space-y-4">
          <CodeBlock code={mcpJsonConfig} language="json" title=".mcp.json" />
          <CodeBlock code={codexTomlConfig} language="text" title="~/.codex/config.toml" />
        </div>
      </DocSection>

      <DocSection
        title="3. Headless Agent CLI (--agents & --json)"
        description="Every core CLI command supports structured JSON output plus automatic TypeScript declarations when tsconfig.json is present."
      >
        <div className="space-y-3">
          <InstallCommand command="npx elementra-ui init -y --agents --json" />
          <InstallCommand command="npx elementra-ui add button card data-table metric-grid --json" />
          <InstallCommand command="npx elementra-ui list --json" />
          <InstallCommand command="npx elementra-ui validate --json" />
        </div>
      </DocSection>

      <DocCallout title="Static validation note">
        <code className="rounded bg-muted px-1 py-0.5 font-mono text-xs text-foreground">
          npx elementra-ui validate
        </code>{" "}
        performs fast static checks on imports, client boundaries, missing peer dependencies, sibling{" "}
        <code className="rounded bg-muted px-1 py-0.5 font-mono text-xs text-foreground">
          index.d.ts
        </code>{" "}
        files, and light-only Tailwind classes. Always verify rendered pages in a running app and browser.
      </DocCallout>

      <DocSection
        title="Recommended Agent Workflow"
        description="How coding agents inspect verified props and compose dashboards without hallucinating variants."
      >
        <CodeBlock code={agentWorkflowCode} language="text" title="agent-workflow.txt" />
      </DocSection>

      <DocSection title="MCP Tools Reference">
        <div className="w-full overflow-x-auto rounded-lg border border-border bg-card">
          <table className="w-full min-w-[560px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/40 text-xs font-medium uppercase tracking-wider text-muted-foreground">
                <th className="px-4 py-2.5">Tool</th>
                <th className="px-4 py-2.5">Input</th>
                <th className="px-4 py-2.5">Default</th>
                <th className="px-4 py-2.5">Description</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {toolRows.map((row) => (
                <tr key={row.prop}>
                  <td className="whitespace-nowrap px-4 py-3 font-mono text-xs font-medium text-foreground">
                    {row.prop}
                  </td>
                  <td className="px-4 py-3 font-mono text-xs text-muted-foreground">
                    {row.type}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 font-mono text-xs text-muted-foreground">
                    {row.default}
                  </td>
                  <td className="px-4 py-3 text-xs leading-5 text-muted-foreground">
                    {row.description}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </DocSection>

      <DocSection
        title="Machine-Readable Endpoints"
        description="Static JSON and Markdown endpoints served directly for LLM indexing and shadcn-compatible tooling."
      >
        <div className="flex flex-wrap gap-3 text-sm">
          <Link
            href="/llms-full.txt"
            className="inline-flex items-center gap-1 rounded-md border border-border px-3 py-1.5 font-mono text-xs hover:bg-muted"
          >
            /llms-full.txt
          </Link>
          <Link
            href="/r/catalog.json"
            className="inline-flex items-center gap-1 rounded-md border border-border px-3 py-1.5 font-mono text-xs hover:bg-muted"
          >
            /r/catalog.json
          </Link>
          <Link
            href="/r/registry.json"
            className="inline-flex items-center gap-1 rounded-md border border-border px-3 py-1.5 font-mono text-xs hover:bg-muted"
          >
            /r/registry.json
          </Link>
          <Link
            href="/docs/Blocks"
            className="inline-flex items-center gap-1 rounded-md border border-border px-3 py-1.5 font-mono text-xs hover:bg-muted"
          >
            /docs/Blocks
          </Link>
        </div>
      </DocSection>
    </DocPage>
  );
}

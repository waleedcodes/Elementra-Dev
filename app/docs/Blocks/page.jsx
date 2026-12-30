"use client";

import React, { useState } from "react";
import { toast } from "sonner";
import {
  DocPage,
  DocHeader,
  DocSection,
  ComponentPreview,
  InstallCommand,
} from "@/components/docs";
import { ChatMessage } from "@/src/components/ui/chat-message";
import { BranchSwitcher } from "@/src/components/ui/branch-switcher";
import { FeedbackBar } from "@/src/components/ui/feedback-bar";
import { SuggestedPrompts } from "@/src/components/ui/suggested-prompts";
import { PromptInput } from "@/src/components/ui/prompt-input";
import { AgentSteps } from "@/src/components/ui/agent-steps";
import { ReasoningBlock } from "@/src/components/ui/reasoning-block";
import { ToolCall } from "@/src/components/ui/tool-call";
import { ApprovalCard } from "@/src/components/ui/approval-card";
import { CheckpointList } from "@/src/components/ui/checkpoint-list";
import { DiffViewer } from "@/src/components/ui/diff-viewer";
import { CodeExecution } from "@/src/components/ui/code-execution";
import { LogViewer } from "@/src/components/ui/log-viewer";
import { CommandSnippet } from "@/src/components/ui/command-snippet";
import { McpServerCard } from "@/src/components/ui/mcp-server-card";
import { TokenMeter } from "@/src/components/ui/token-meter";
import { ModelSelector } from "@/src/components/ui/model-selector";
import { MetricGrid } from "@/src/components/ui/metric-grid";
import { UsageChart } from "@/src/components/ui/usage-chart";
import { ActivityFeed } from "@/src/components/ui/activity-feed";
import { KanbanCard } from "@/src/components/ui/kanban-card";

const chatCode = `import { ChatMessage, BranchSwitcher, FeedbackBar, SuggestedPrompts, PromptInput } from "elementra-ui";

export function AIChatWorkspace() {
  return (
    <div className="space-y-4 rounded-xl border border-border bg-card p-5">
      <ChatMessage role="user" variant="bubble">Audit my CLI packaging setup.</ChatMessage>
      <ChatMessage role="assistant" variant="default">Found a missing CJS entry and stale component list.</ChatMessage>
      <div className="flex items-center justify-between">
        <BranchSwitcher variant="pill" current={1} total={2} size="sm" />
        <FeedbackBar variant="compact" />
      </div>
      <SuggestedPrompts variant="pills" prompts={["Generate types", "Add tests"]} />
      <PromptInput variant="elevated" placeholder="Follow up..." />
    </div>
  );
}`;

const agentCode = `import { AgentSteps, ReasoningBlock, ToolCall, ApprovalCard, CheckpointList } from "elementra-ui";

export function AgentRunPanel() {
  return (
    <div className="space-y-4 rounded-xl border border-border bg-card p-5">
      <AgentSteps variant="horizontal" size="sm" steps={steps} />
      <ReasoningBlock variant="bordered" duration="1.9s" content="Scanning templates..." />
      <ToolCall variant="terminal" name="sync_templates" status="completed" duration="120ms" />
      <ApprovalCard variant="compact" title="Update package.json exports" risk="medium" />
      <CheckpointList variant="compact" checkpoints={checkpoints} activeId="cp-2" />
    </div>
  );
}`;

const reviewCode = `import { DiffViewer, CodeExecution, LogViewer, CommandSnippet } from "elementra-ui";

export function CodingReviewPanel() {
  return (
    <div className="space-y-4">
      <DiffViewer variant="dark" filename="next.config.mjs" lines={lines} />
      <CodeExecution variant="compact" language="bash" code="npm run build" output="103/103 static pages" exitCode={0} />
      <LogViewer variant="minimal" title="Build" entries={logs} />
      <CommandSnippet variant="default" command="npx elementra-ui doctor" />
    </div>
  );
}`;

const mcpCode = `import { McpServerCard, TokenMeter, ModelSelector } from "elementra-ui";

export function McpSettingsPanel() {
  return (
    <div className="space-y-4 rounded-xl border border-border bg-card p-5">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-medium">Workspace AI Settings</h3>
        <ModelSelector variant="pill" size="sm" models={models} />
      </div>
      <TokenMeter variant="flat" size="sm" limit={128000} segments={segments} />
      <McpServerCard variant="compact" name="github-mcp" transport="stdio" status="connected" toolCount={12} enabled />
      <McpServerCard variant="compact" name="docs-search" transport="http" status="connected" toolCount={4} enabled />
    </div>
  );
}`;

const dashboardCode = `import { MetricGrid, UsageChart, ActivityFeed, KanbanCard } from "elementra-ui";

export function TeamOverviewBlock() {
  return (
    <div className="space-y-4">
      <MetricGrid variant="cards" items={metrics} columns={4} />
      <div className="grid gap-4 md:grid-cols-2">
        <UsageChart variant="default" title="Weekly installs" data={chartData} />
        <ActivityFeed variant="bordered" items={activity} />
      </div>
      <KanbanCard variant="priority" id="EL-102" title="Publish v1.2.0 registry" priority="high" tags={["cli", "npm"]} assignee="AR" />
    </div>
  );
}`;

const agentSteps = [
  { title: "Scan", status: "completed", duration: "0.3s" },
  { title: "Patch", status: "completed", duration: "1.1s" },
  { title: "Approve", status: "active" },
  { title: "Verify", status: "pending" },
];

const checkpoints = [
  { id: "cp-2", label: "Add shadcn registry builder", filesChanged: 3, timestamp: "Just now" },
  { id: "cp-1", label: "Rebuild CLI commands", filesChanged: 8, timestamp: "12m ago" },
];

const diffLines = [
  { type: "context", oldLine: 8, newLine: 8, content: "images: {" },
  { type: "remove", oldLine: 9, content: "  domains: ['elementra-ui.vercel.app']," },
  { type: "add", newLine: 9, content: "  remotePatterns: [{ protocol: 'https', hostname: 'elementra-ui.vercel.app' }]," },
  { type: "context", oldLine: 10, newLine: 10, content: "}," },
];

const logs = [
  { timestamp: "02:04:11", level: "info", message: "Generated 105 registry items" },
  { timestamp: "02:04:13", level: "info", message: "Compiled ESM + CJS bundles" },
  { timestamp: "02:04:14", level: "success", message: "All 12 tests passed" },
];

const models = [
  { id: "balanced", name: "Core Balanced", context: "200k" },
  { id: "reasoning", name: "Deep Reasoning", context: "1M" },
  { id: "fast", name: "Fast Mini", context: "128k" },
];

const segments = [
  { label: "System", value: 3800 },
  { label: "Files", value: 29400 },
  { label: "Chat", value: 14200 },
];

const metrics = [
  { label: "Components", value: "105", hint: "9 categories" },
  { label: "Registry items", value: "105", hint: "/r/*.json" },
  { label: "CLI commands", value: "8", hint: "init → validate" },
  { label: "Tests passing", value: "12/12", hint: "Jest + MCP" },
];

const usageData = [
  { label: "Mon", shortLabel: "Mon", value: 1420 },
  { label: "Tue", shortLabel: "Tue", value: 1980 },
  { label: "Wed", shortLabel: "Wed", value: 2640 },
  { label: "Thu", shortLabel: "Thu", value: 2310 },
  { label: "Fri", shortLabel: "Fri", value: 3180 },
];

const activity = [
  { id: "1", actor: "Alex Rivera", initials: "AR", action: "built", target: "public/r/registry.json", timestamp: "2m ago", tag: "registry" },
  { id: "2", actor: "Sana Khan", initials: "SK", action: "verified", target: "elementra-ui v1.2.0", timestamp: "18m ago" },
  { id: "3", actor: "Maya Patel", initials: "MP", action: "added", target: "/llms.txt", timestamp: "42m ago", tag: "docs" },
];

export default function BlocksPage() {
  const [branch, setBranch] = useState(1);
  const [model, setModel] = useState("balanced");
  const [approval, setApproval] = useState("pending");
  const [ghEnabled, setGhEnabled] = useState(true);
  const [docsEnabled, setDocsEnabled] = useState(true);
  const [prompt, setPrompt] = useState("");

  return (
    <DocPage>
      <DocHeader
        category="Getting Started"
        title="Blocks"
        description="Ready-to-copy UI compositions combining Elementra UI primitives for AI chats, agent traces, code reviews, settings, and dashboards."
      />

      <DocSection title="AI Chat Workspace" description="End-to-end conversational shell with branching, inline evaluation, quick prompts, and composer.">
        <InstallCommand command="npx elementra-ui add chat-message branch-switcher feedback-bar suggested-prompts prompt-input" />
        <ComponentPreview code={chatCode}>
          <div className="w-full max-w-xl space-y-4 rounded-xl border border-border bg-card p-5">
            <ChatMessage
              role="user"
              variant="bubble"
              size="sm"
            >
              Audit my CLI packaging and check what is missing.
            </ChatMessage>
            <ChatMessage
              role="assistant"
              variant="default"
              size="sm"
            >
              {branch === 1
                ? "Three quick wins: add CJS output to tsup, generate TypeScript declarations, and expose a shadcn-compatible /r/*.json registry."
                : "Everything compiles cleanly, and adding /llms.txt plus interactive blocks will make onboarding immediate."}
            </ChatMessage>
            <div className="flex flex-wrap items-center justify-between gap-2 pl-10">
              <BranchSwitcher variant="pill" size="sm" current={branch} total={2} onChange={setBranch} />
              <FeedbackBar variant="compact" onSubmit={({ rating }) => toast(`Rated: ${rating}`)} />
            </div>
            <SuggestedPrompts
              variant="pills"
              prompts={["Generate types", "Build registry", "Write tests"]}
              onSelect={(v) => setPrompt(v)}
            />
            <PromptInput
              variant="elevated"
              size="sm"
              value={prompt}
              onValueChange={setPrompt}
              placeholder="Ask a follow-up..."
              onSubmit={(val) => {
                toast.success(`Sent: "${val}"`);
                setPrompt("");
              }}
            />
          </div>
        </ComponentPreview>
      </DocSection>

      <DocSection title="Agent Run Drawer" description="Live plan progress, reasoning trace, tool call log, approval gate, and snapshot rollback.">
        <InstallCommand command="npx elementra-ui add agent-steps reasoning-block tool-call approval-card checkpoint-list" />
        <ComponentPreview code={agentCode}>
          <div className="w-full max-w-xl space-y-4 rounded-xl border border-border bg-card p-5">
            <AgentSteps variant="horizontal" size="sm" steps={agentSteps} />
            <ReasoningBlock
              variant="bordered"
              duration="1.9s"
              content="Checking package.json exports against tsup output and scanning all 105 component templates."
            />
            <ToolCall
              variant="terminal"
              name="sync_templates"
              status="completed"
              duration="120ms"
              args={{ count: 105 }}
              result={{ ok: true }}
            />
            <ApprovalCard
              variant="compact"
              title="Update package.json exports"
              description="Expose dist/index.cjs and types/index.d.ts for Node and TypeScript consumers."
              risk="medium"
              status={approval}
              onApprove={() => {
                setApproval("approved");
                toast.success("Change approved");
              }}
              onDeny={() => {
                setApproval("denied");
                toast("Change denied");
              }}
            />
            <CheckpointList
              variant="compact"
              checkpoints={checkpoints}
              activeId="cp-2"
              onRestore={(_, cp) => toast(`Restored "${cp.label}"`)}
            />
          </div>
        </ComponentPreview>
      </DocSection>

      <DocSection title="Coding Review Panel" description="Unified dark diff, command runner output, build logs, and copyable CLI command.">
        <InstallCommand command="npx elementra-ui add diff-viewer code-execution log-viewer command-snippet" />
        <ComponentPreview code={reviewCode}>
          <div className="w-full max-w-xl space-y-4">
            <DiffViewer
              variant="dark"
              filename="next.config.mjs"
              lines={diffLines}
              onAccept={() => toast.success("Diff applied")}
              onReject={() => toast("Diff rejected")}
            />
            <CodeExecution
              variant="compact"
              language="bash"
              code="npm run build"
              output="✓ 103/103 static pages prerendered"
              exitCode={0}
              duration="8.9s"
            />
            <LogViewer variant="minimal" title="Pipeline" entries={logs} />
            <CommandSnippet command="npx elementra-ui doctor" />
          </div>
        </ComponentPreview>
      </DocSection>

      <DocSection title="MCP Integrations Settings" description="Model switcher, context token breakdown, and toggleable MCP server connections.">
        <InstallCommand command="npx elementra-ui add mcp-server-card token-meter model-selector" />
        <ComponentPreview code={mcpCode} className="[&>div]:overflow-visible">
          <div className="w-full max-w-xl space-y-4 rounded-xl border border-border bg-card p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="text-sm font-medium text-foreground">Workspace AI Settings</h3>
                <p className="text-xs text-muted-foreground">Manage active model and connected tool servers.</p>
              </div>
              <ModelSelector variant="pill" size="sm" align="right" models={models} value={model} onValueChange={setModel} />
            </div>
            <TokenMeter variant="flat" size="sm" label="Context budget" limit={128000} segments={segments} />
            <div className="space-y-2">
              <McpServerCard
                variant="compact"
                name="github-mcp"
                transport="stdio"
                status={ghEnabled ? "connected" : "disconnected"}
                toolCount={12}
                enabled={ghEnabled}
                onToggle={setGhEnabled}
              />
              <McpServerCard
                variant="compact"
                name="docs-search"
                transport="http"
                status={docsEnabled ? "connected" : "disconnected"}
                toolCount={4}
                enabled={docsEnabled}
                onToggle={setDocsEnabled}
              />
            </div>
          </div>
        </ComponentPreview>
      </DocSection>

      <DocSection title="Team Overview Dashboard" description="Metrics strip, weekly chart, team activity feed, and priority task card.">
        <InstallCommand command="npx elementra-ui add metric-grid usage-chart activity-feed kanban-card" />
        <ComponentPreview code={dashboardCode}>
          <div className="w-full max-w-2xl space-y-4">
            <MetricGrid variant="cards" items={metrics} columns={4} />
            <div className="grid gap-4 md:grid-cols-2">
              <UsageChart variant="default" title="Weekly installs" data={usageData} />
              <ActivityFeed variant="bordered" items={activity} />
            </div>
            <KanbanCard
              variant="priority"
              id="EL-102"
              title="Publish elementra-ui v1.2.0 to npm"
              priority="high"
              tags={["cli", "registry"]}
              assignee="AR"
              dueDate="Dec 28"
              onClick={() => toast("Opened EL-102")}
            />
          </div>
        </ComponentPreview>
      </DocSection>
    </DocPage>
  );
}

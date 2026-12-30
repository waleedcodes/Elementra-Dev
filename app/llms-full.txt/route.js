import { NextResponse } from "next/server";
import catalog from "@/lib/catalog.json";
import { DOCS_VERSION } from "@/lib/docs-nav";

export const dynamic = "force-static";

const BASE_URL = "https://elementra-ui.vercel.app";

export async function GET() {
  const components = catalog.components || [];
  const categories = catalog.categories || [];
  const blocks = catalog.blocks || [];
  const designSystem = catalog.designSystem || {};
  const bySlug = new Map(components.map((c) => [c.slug, c]));
  const core20Slugs = components.filter((c) => c.verifiedCore20).map((c) => c.slug);

  const lines = [
    "# Elementra UI — Full Reference for AI Coding Agents",
    "",
    `Version: ${DOCS_VERSION}`,
    `Total Components: ${catalog.componentCount || components.length}`,
    `Core-20 AI-Ready: ${core20Slugs.length}`,
    `Categories: ${categories.length}`,
    `Blocks: ${blocks.length}`,
    `Registry Index: ${BASE_URL}/r/registry.json`,
    `Full Machine Catalog: ${BASE_URL}/r/catalog.json`,
    "",
    "## MCP Server Integration (Recommended for Claude Code / Cursor / Codex)",
    "- Claude Code CLI: `claude mcp add elementra-ui -- npx -y elementra-ui mcp`",
    "- `.mcp.json`: `{ \"mcpServers\": { \"elementra-ui\": { \"command\": \"npx\", \"args\": [\"-y\", \"elementra-ui\", \"mcp\"] } } }`",
    "- Available MCP Tools: `search_components`, `get_component`, `get_component_api`, `get_demo`, `search_blocks`, `get_design_system`",
    "",
    "## CLI Commands (Human + Agent `--json` Mode)",
    "- `npx elementra-ui init -y --agents [--json]` — Initialize elementra.json, cn() utility, and consumer AGENTS.md.",
    "- `npx elementra-ui add <components...> [--json] [--overwrite] [--dry-run]` — Install components cleanly.",
    "- `npx elementra-ui list [--installed | --category <name> | --search <query>] [--json]` — Browse catalog.",
    "- `npx elementra-ui doctor [--json]` — Check aliases, utils, and missing peer dependencies.",
    "- `npx elementra-ui mcp [--print-config]` — Start stdio MCP server or print client config.",
    "",
    "## Solar Edge Design System",
    `- Primary: ${designSystem.primaryHex || "#F97316"}`,
    `- Tailwind Setup: ${designSystem.tailwindSetup || "Tailwind CSS v4"}`,
    "- Conventions:",
    ...(designSystem.conventions || []).map((rule) => `  - ${rule}`),
    "",
    "## Core-20 Verified AI-Ready Components",
    core20Slugs.map((s) => `\`${s}\``).join(", "),
    "",
    "## Verified Multi-Component Blocks",
  ];

  for (const block of blocks) {
    lines.push(`### ${block.title} (\`${block.id}\`)`);
    if (block.description) lines.push(`- Description: ${block.description}`);
    lines.push(`- Install: \`${block.installCommand}\``);
    lines.push(`- Components: ${(block.components || []).map((c) => `\`${c}\``).join(", ")}`);
    lines.push(`- Docs: ${BASE_URL}${block.docsPath || "/docs/Blocks"}`);
    lines.push("");
  }

  lines.push("## Components Catalog");

  for (const cat of categories) {
    lines.push("");
    lines.push(`## ${cat.name}`);
    for (const slug of cat.components || []) {
      const item = bySlug.get(slug);
      if (!item) continue;
      lines.push(
        `### ${item.title} (\`${item.slug}\`)${item.verifiedCore20 ? " [Core-20]" : ""}`
      );
      lines.push(`- Docs: ${BASE_URL}${item.docsPath}`);
      lines.push(`- CLI: \`${item.installCommand}\``);
      lines.push(`- Registry: \`${BASE_URL}${item.registryPath}\``);
      if (item.exports?.length) {
        lines.push(`- Exports: ${item.exports.map((e) => `\`${e}\``).join(", ")}`);
      }
      if (item.dependencies?.length) {
        lines.push(`- Dependencies: ${item.dependencies.map((d) => `\`${d}\``).join(", ")}`);
      }
      if (item.variants?.length) {
        lines.push(`- Variants: ${item.variants.map((v) => `\`${v}\``).join(", ")}`);
      }
      if (item.sizes?.length) {
        lines.push(`- Sizes: ${item.sizes.map((s) => `\`${s}\``).join(", ")}`);
      }
      if (item.props?.length) {
        const propSummary = item.props
          .slice(0, 8)
          .map((p) => `\`${p.name}\` (${p.type}, default: ${p.default})`)
          .join("; ");
        lines.push(`- Props: ${propSummary}`);
      }
      lines.push(`- Description: ${item.description}`);
      lines.push("");
    }
  }

  return new NextResponse(lines.join("\n") + "\n", {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}

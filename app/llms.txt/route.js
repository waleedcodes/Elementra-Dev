import { NextResponse } from "next/server";
import { COMPONENT_GROUPS, DOCS_VERSION, GITHUB_URL, NPM_URL, TOTAL_COMPONENTS } from "@/lib/docs-nav";

export const dynamic = "force-static";

const BASE_URL = "https://elementra-ui.vercel.app";

export async function GET() {
  const lines = [
    "# Elementra UI",
    "",
    `> ${TOTAL_COMPONENTS} accessible React, Next.js & Tailwind CSS components across ${COMPONENT_GROUPS.length} categories (${DOCS_VERSION}).`,
    "",
    "## Links",
    `- Docs: ${BASE_URL}/docs`,
    `- MCP & AI Agents: ${BASE_URL}/docs/MCP`,
    `- Blocks: ${BASE_URL}/docs/Blocks`,
    `- Installation: ${BASE_URL}/docs/Installation`,
    `- shadcn Registry: ${BASE_URL}/r/registry.json`,
    `- Full Catalog JSON: ${BASE_URL}/r/catalog.json`,
    `- Full LLM Index: ${BASE_URL}/llms-full.txt`,
    `- GitHub: ${GITHUB_URL}`,
    `- npm: ${NPM_URL}`,
    "",
    "## Quick Start",
    "```bash",
    "npx elementra-ui init -y --agents",
    "npx elementra-ui add button prompt-input reasoning-block",
    "npx elementra-ui list --json",
    "npx elementra-ui doctor --json",
    "npx elementra-ui mcp --print-config",
    "```",
    "",
    "## Install via shadcn CLI",
    "```bash",
    `npx shadcn@latest add ${BASE_URL}/r/prompt-input.json`,
    "```",
    "",
    "## Component Categories",
  ];

  for (const group of COMPONENT_GROUPS) {
    lines.push("");
    lines.push(`### ${group.title} (${group.items.length})`);
    for (const item of group.items) {
      const slug = item.url.split("/").pop();
      lines.push(
        `- [${item.title}](${BASE_URL}${item.url}) (\`${slug}\`): ${item.description}`
      );
    }
  }

  return new NextResponse(lines.join("\n") + "\n", {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}

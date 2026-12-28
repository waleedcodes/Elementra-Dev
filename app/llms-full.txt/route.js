import { NextResponse } from "next/server";
import { COMPONENT_GROUPS, DOCS_VERSION, TOTAL_COMPONENTS } from "@/lib/docs-nav";

export const dynamic = "force-static";

const BASE_URL = "https://elementra-ui.vercel.app";

export async function GET() {
  const lines = [
    "# Elementra UI — Full Reference for AI Coding Tools",
    "",
    `Version: ${DOCS_VERSION}`,
    `Total Components: ${TOTAL_COMPONENTS}`,
    `Categories: ${COMPONENT_GROUPS.length}`,
    `Registry Index: ${BASE_URL}/r/registry.json`,
    "",
    "## CLI Commands",
    "- `npx elementra-ui init [-y]` — Initialize elementra.json and cn() utility.",
    "- `npx elementra-ui add [components...]` — Install by name, `--category <name>`, `--all`, or interactive searchable picker.",
    "- `npx elementra-ui add <name> --overwrite` — Replace existing component files.",
    "- `npx elementra-ui add <name> --dry-run` — Preview without modifying files.",
    "- `npx elementra-ui list [--installed | --category <name> | --search <query>]` — Browse catalog or installed components.",
    "- `npx elementra-ui update [components...]` — Update installed components with backup/restore.",
    "- `npx elementra-ui remove [components...] [-y]` — Delete installed components.",
    "- `npx elementra-ui doctor` — Diagnose setup, aliases, utils, and missing peer dependencies.",
    "",
    "## shadcn CLI Compatibility",
    `Every component is served as a static registry item at \`${BASE_URL}/r/<slug>.json\`.`,
    `Example: \`npx shadcn@latest add ${BASE_URL}/r/agent-steps.json\``,
    "",
    "## Components Catalog",
  ];

  for (const group of COMPONENT_GROUPS) {
    lines.push("");
    lines.push(`## ${group.title}`);
    for (const item of group.items) {
      const slug = item.url.split("/").pop();
      lines.push(`### ${item.title} (\`${slug}\`)`);
      lines.push(`- Docs: ${BASE_URL}${item.url}`);
      lines.push(`- CLI: \`npx elementra-ui add ${slug}\``);
      lines.push(`- Registry: \`${BASE_URL}/r/${slug}.json\``);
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

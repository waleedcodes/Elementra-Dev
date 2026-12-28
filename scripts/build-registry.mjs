import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const appRoot = path.resolve(__dirname, "..");
const uiDir = path.join(appRoot, "src", "components", "ui");
const outDir = path.join(appRoot, "public", "r");

const BUILTIN_DEPS = new Set([
  "react",
  "react-dom",
  "next",
  "next/image",
  "next/link",
  "next/navigation",
  "elementra-ui",
]);

function detectDependencies(code) {
  const deps = new Set(["clsx", "tailwind-merge"]);
  const regex = /(?:from|require\()\s*["']([^"']+)["']/g;
  let match;
  while ((match = regex.exec(code)) !== null) {
    const raw = match[1];
    if (!raw || raw.startsWith(".") || raw.startsWith("@/") || raw.startsWith("~/")) continue;
    if (BUILTIN_DEPS.has(raw) || raw.startsWith("next/")) continue;
    const parts = raw.split("/");
    const pkg = raw.startsWith("@") ? `${parts[0]}/${parts[1]}` : parts[0];
    if (!BUILTIN_DEPS.has(pkg)) deps.add(pkg);
  }
  return Array.from(deps).sort();
}

function toTitle(slug) {
  return slug
    .split(/[-_]/)
    .filter(Boolean)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

function normalizeSource(code) {
  return code.replace(
    /from\s+["'](?:\.\.\/)+lib\/utils["']/g,
    'from "@/lib/utils"'
  );
}

fs.mkdirSync(outDir, { recursive: true });

const entries = fs
  .readdirSync(uiDir, { withFileTypes: true })
  .filter((e) => e.isDirectory())
  .map((e) => e.name)
  .sort();

const items = [];

for (const name of entries) {
  const compDir = path.join(uiDir, name);
  const files = [];
  const allDeps = new Set();

  for (const file of fs.readdirSync(compDir, { withFileTypes: true })) {
    if (!file.isFile() || !/\.(jsx?|tsx?|css)$/.test(file.name)) continue;
    const rawContent = fs.readFileSync(path.join(compDir, file.name), "utf8");
    const content = /\.(jsx?|tsx?)$/.test(file.name)
      ? normalizeSource(rawContent)
      : rawContent;

    if (/\.(jsx?|tsx?)$/.test(file.name)) {
      for (const dep of detectDependencies(content)) {
        allDeps.add(dep);
      }
    }

    files.push({
      path: `components/ui/${name}/${file.name}`,
      content,
      type: "registry:ui",
    });
  }

  if (files.length === 0) continue;

  const itemPayload = {
    $schema: "https://ui.shadcn.com/schema/registry-item.json",
    name,
    type: "registry:ui",
    title: toTitle(name),
    description: `${toTitle(name)} component from Elementra UI.`,
    dependencies: Array.from(allDeps).sort(),
    files,
  };

  fs.writeFileSync(
    path.join(outDir, `${name}.json`),
    JSON.stringify(itemPayload, null, 2) + "\n",
    "utf8"
  );

  items.push({
    name,
    type: "registry:ui",
    title: itemPayload.title,
    description: itemPayload.description,
    dependencies: itemPayload.dependencies,
    files: files.map(({ path: p, type }) => ({ path: p, type })),
  });
}

const registryPayload = {
  $schema: "https://ui.shadcn.com/schema/registry.json",
  name: "elementra-ui",
  homepage: "https://elementra-ui.vercel.app",
  items,
};

fs.writeFileSync(
  path.join(outDir, "registry.json"),
  JSON.stringify(registryPayload, null, 2) + "\n",
  "utf8"
);

console.log(`✓ Generated shadcn registry: ${items.length} components → public/r/`);

"use client";

import React, { useState } from "react";
import { cn } from "@/lib/utils";
import { CopyButton } from "./code-block";

const REGISTRY_BASE = "https://elementra-ui.vercel.app/r";

const MANAGERS = [
  { id: "npm", label: "npm" },
  { id: "pnpm", label: "pnpm" },
  { id: "yarn", label: "yarn" },
  { id: "bun", label: "bun" },
];

export function formatPackageCommand(command, manager) {
  if (!command) return "";
  if (command.startsWith("npx ")) {
    const rest = command.slice(4);
    if (manager === "pnpm") return `pnpm dlx ${rest}`;
    if (manager === "yarn") return `yarn dlx ${rest}`;
    if (manager === "bun") return `bunx --bun ${rest}`;
    return command;
  }
  if (command.startsWith("npm install -D ") || command.startsWith("npm i -D ")) {
    const rest = command.replace(/^npm (install|i) -D /, "");
    if (manager === "pnpm") return `pnpm add -D ${rest}`;
    if (manager === "yarn") return `yarn add -D ${rest}`;
    if (manager === "bun") return `bun add -D ${rest}`;
    return `npm install -D ${rest}`;
  }
  if (command.startsWith("npm install ") || command.startsWith("npm i ")) {
    const rest = command.replace(/^npm (install|i) /, "");
    if (manager === "pnpm") return `pnpm add ${rest}`;
    if (manager === "yarn") return `yarn add ${rest}`;
    if (manager === "bun") return `bun add ${rest}`;
    return `npm install ${rest}`;
  }
  return command;
}

function deriveShadcnCommand(command) {
  if (!command) return null;
  const match = command.match(/^npx elementra-ui add\s+(.+)$/);
  if (!match) return null;
  const tokens = match[1]
    .trim()
    .split(/\s+/)
    .filter((token) => token && !token.startsWith("-"));
  if (tokens.length === 0) return null;
  const urls = tokens.map((slug) => `${REGISTRY_BASE}/${slug}.json`).join(" ");
  return `npx shadcn@latest add ${urls}`;
}

export function InstallCommand({ command, commands, className, showShadcn = true }) {
  const [manager, setManager] = useState("npm");
  const [mode, setMode] = useState("elementra");

  const shadcnBase = showShadcn && !commands ? deriveShadcnCommand(command) : null;
  const activeBase = mode === "shadcn" && shadcnBase ? shadcnBase : command;

  const resolvedCommand =
    commands && mode === "elementra"
      ? commands[manager] || commands.npm
      : formatPackageCommand(activeBase, manager);

  return (
    <div
      className={cn(
        "overflow-hidden rounded-lg border border-border bg-muted/40",
        className
      )}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-muted/50 px-2">
        <div className="flex items-center" role="tablist" aria-label="Package manager">
          {MANAGERS.map((pm) => {
            const active = manager === pm.id;
            return (
              <button
                key={pm.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setManager(pm.id)}
                className={cn(
                  "relative px-2.5 py-2 font-mono text-xs transition-colors",
                  active
                    ? "font-medium text-foreground"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                {pm.label}
                {active && (
                  <span className="absolute inset-x-1 bottom-0 h-[1.5px] bg-primary" />
                )}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-1.5">
          {shadcnBase && (
            <div
              className="flex items-center rounded-md border border-border bg-background/70 p-0.5 text-[11px]"
              role="group"
              aria-label="Installer"
            >
              <button
                type="button"
                onClick={() => setMode("elementra")}
                className={cn(
                  "rounded px-2 py-0.5 font-mono transition-colors",
                  mode === "elementra"
                    ? "bg-muted font-medium text-foreground"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                CLI
              </button>
              <button
                type="button"
                onClick={() => setMode("shadcn")}
                className={cn(
                  "rounded px-2 py-0.5 font-mono transition-colors",
                  mode === "shadcn"
                    ? "bg-muted font-medium text-foreground"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                shadcn
              </button>
            </div>
          )}
          <CopyButton value={resolvedCommand} />
        </div>
      </div>
      <div className="overflow-x-auto px-4 py-3">
        <pre className="font-mono text-[13px] leading-relaxed text-foreground">
          <code>{resolvedCommand}</code>
        </pre>
      </div>
    </div>
  );
}

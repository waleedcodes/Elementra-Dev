import React from "react";
import Link from "next/link";
import { DOCS_VERSION, GITHUB_URL, NPM_URL } from "@/lib/docs-nav";

export default function Footer() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-5 py-8 text-xs text-muted-foreground sm:flex-row sm:items-center sm:px-8">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <span className="font-medium text-foreground">Elementra UI</span>
          <span className="font-mono">{DOCS_VERSION}</span>
          <span>MIT License</span>
        </div>

        <nav className="flex flex-wrap items-center gap-x-5 gap-y-2">
          <Link href="/docs" className="transition-colors hover:text-foreground">
            Docs
          </Link>
          <Link
            href="/docs/Components/button"
            className="transition-colors hover:text-foreground"
          >
            Components
          </Link>
          <Link
            href="/docs/Installation"
            className="transition-colors hover:text-foreground"
          >
            Installation
          </Link>
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-foreground"
          >
            GitHub
          </a>
          <a
            href={NPM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-foreground"
          >
            npm
          </a>
        </nav>
      </div>
    </footer>
  );
}

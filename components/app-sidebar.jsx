"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ExternalLink, X } from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarRail,
} from "@/components/ui/sidebar";
import { cn } from "@/lib/utils";
import {
  DOCS_NAV,
  DOCS_VERSION,
  GITHUB_URL,
  NPM_URL,
  normalizeDocPath,
} from "@/lib/docs-nav";

export function AppSidebar({ ...props }) {
  const pathname = usePathname();
  const normalizedPath = normalizeDocPath(pathname);
  const [filter, setFilter] = React.useState("");

  const query = filter.trim().toLowerCase();

  return (
    <Sidebar
      {...props}
      className="border-r border-sidebar-border bg-sidebar text-sidebar-foreground shadow-none"
    >
      <SidebarHeader className="border-b border-sidebar-border px-4 py-3.5">
        <Link
          href="/"
          className="flex items-center gap-2.5 text-foreground transition-opacity hover:opacity-85"
        >
          <Image
            src="/icon2.png"
            alt="Elementra UI"
            width={24}
            height={24}
            className="rounded-sm"
          />
          <span className="text-sm font-semibold tracking-tight">
            Elementra UI
          </span>
          <span className="ml-auto font-mono text-[11px] text-muted-foreground">
            {DOCS_VERSION}
          </span>
        </Link>
      </SidebarHeader>

      <div className="px-3 pt-3 pb-2">
        <div className="relative">
          <input
            id="sidebar-nav-filter"
            name="sidebar-filter"
            type="text"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            placeholder="Filter navigation..."
            aria-label="Filter navigation"
            className="h-8 w-full rounded-md border border-sidebar-border bg-background px-2.5 pr-7 text-xs text-foreground placeholder:text-muted-foreground focus:border-ring focus:outline-none"
          />
          {filter && (
            <button
              type="button"
              onClick={() => setFilter("")}
              aria-label="Clear filter"
              className="absolute right-2 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>

      <SidebarContent className="px-3 py-2 space-y-5 overflow-y-auto">
        {DOCS_NAV.map((group) => {
          const items = query
            ? group.items.filter(
                (item) =>
                  item.title.toLowerCase().includes(query) ||
                  item.description?.toLowerCase().includes(query)
              )
            : group.items;

          if (items.length === 0) return null;

          return (
            <div key={group.title} className="space-y-1">
              <div className="px-2 pb-1 text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
                {group.title}
              </div>
              <ul className="space-y-0.5 border-l border-sidebar-border ml-2">
                {items.map((item) => {
                  const target = normalizeDocPath(item.url);
                  const isActive =
                    normalizedPath === target ||
                    (normalizedPath === "/docs" && target === "/docs/Introduction");

                  return (
                    <li key={item.url}>
                      <Link
                        href={item.url}
                        className={cn(
                          "-ml-px flex items-center border-l py-1.5 pl-3 pr-2 text-[13px] transition-colors",
                          isActive
                            ? "border-primary font-medium text-foreground"
                            : "border-transparent text-sidebar-foreground hover:border-border hover:text-foreground"
                        )}
                      >
                        <span className="truncate">{item.title}</span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          );
        })}

        {query &&
          DOCS_NAV.every(
            (group) =>
              !group.items.some(
                (item) =>
                  item.title.toLowerCase().includes(query) ||
                  item.description?.toLowerCase().includes(query)
              )
          ) && (
            <p className="px-2 py-6 text-center text-xs text-muted-foreground">
              No matches for “{filter}”.
            </p>
          )}
      </SidebarContent>

      <SidebarFooter className="border-t border-sidebar-border px-4 py-3">
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 transition-colors hover:text-foreground"
          >
            GitHub
            <ExternalLink className="h-3 w-3" />
          </a>
          <a
            href={NPM_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 transition-colors hover:text-foreground"
          >
            npm
            <ExternalLink className="h-3 w-3" />
          </a>
        </div>
      </SidebarFooter>

      <SidebarRail />
    </Sidebar>
  );
}

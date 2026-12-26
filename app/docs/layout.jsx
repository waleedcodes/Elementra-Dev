"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Github } from "lucide-react";
import { SidebarInset, SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/app-sidebar";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { ThemeToggle } from "@/components/theme-toggle";
import { CommandSearch, DocPager } from "@/components/docs";
import { getDocMeta, GITHUB_URL, normalizeDocPath } from "@/lib/docs-nav";

const DashboardLayout = ({ children }) => {
  const path = usePathname();
  const normalized = normalizeDocPath(path);
  const meta = getDocMeta(normalized);
  const isDocsIndex = normalized === "/docs";

  return (
    <SidebarProvider
      data-docs=""
      style={{
        "--sidebar-width": "15.5rem",
        "--sidebar-width-laptop": "15.5rem",
        "--sidebar-width-tablet": "14.5rem",
        "--sidebar-width-mobile": "17rem",
      }}
      className="bg-background text-foreground"
    >
      <AppSidebar />
      <SidebarInset className="min-w-0 bg-background text-foreground">
        <header className="sticky top-0 z-30 flex h-14 shrink-0 items-center justify-between gap-4 border-b border-border bg-background/95 px-4 backdrop-blur supports-[backdrop-filter]:bg-background/80 sm:px-6">
          <div className="flex min-w-0 items-center gap-2.5">
            <SidebarTrigger className="h-8 w-8 text-muted-foreground hover:bg-muted hover:text-foreground" />
            <div className="h-4 w-px bg-border" aria-hidden="true" />
            <Breadcrumb className="min-w-0">
              <BreadcrumbList className="flex-nowrap text-[13px]">
                <BreadcrumbItem className="hidden sm:block">
                  <BreadcrumbLink
                    asChild
                    className="text-muted-foreground transition-colors hover:text-foreground"
                  >
                    <Link href="/docs">Docs</Link>
                  </BreadcrumbLink>
                </BreadcrumbItem>
                {meta && !isDocsIndex && (
                  <>
                    <BreadcrumbSeparator className="hidden sm:block text-muted-foreground/60" />
                    <BreadcrumbItem className="hidden md:block text-muted-foreground">
                      <span>{meta.group}</span>
                    </BreadcrumbItem>
                    <BreadcrumbSeparator className="hidden md:block text-muted-foreground/60" />
                    <BreadcrumbItem className="min-w-0">
                      <BreadcrumbPage className="truncate font-medium text-foreground">
                        {meta.title}
                      </BreadcrumbPage>
                    </BreadcrumbItem>
                  </>
                )}
                {isDocsIndex && (
                  <>
                    <BreadcrumbSeparator className="hidden sm:block text-muted-foreground/60" />
                    <BreadcrumbItem>
                      <BreadcrumbPage className="font-medium text-foreground">
                        Introduction
                      </BreadcrumbPage>
                    </BreadcrumbItem>
                  </>
                )}
              </BreadcrumbList>
            </Breadcrumb>
          </div>

          <div className="flex items-center gap-2">
            <CommandSearch compact />
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noreferrer"
              aria-label="Elementra UI on GitHub"
              className="inline-flex h-8 w-8 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              <Github className="h-4 w-4" />
            </a>
            <ThemeToggle />
          </div>
        </header>

        <main className="mx-auto w-full max-w-4xl px-5 py-10 sm:px-8 lg:px-10">
          {children}
          <DocPager />
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
};

export default DashboardLayout;

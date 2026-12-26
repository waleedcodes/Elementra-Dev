"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Github, Menu, X } from "lucide-react";
import { useTheme } from "next-themes";
import Hero from "@/components/marketing/hero";
import {
  ThemePlayground,
  buildThemeStyle,
  buildThemeStyleDark,
} from "@/components/marketing/theme-playground";
import { InteractiveDemo } from "@/components/marketing/interactive-demo";
import { CodeShowcase } from "@/components/marketing/code-showcase";
import Footer from "@/components/marketing/footer";
import { ThemeToggle } from "@/components/theme-toggle";
import { CommandSearch } from "@/components/docs";
import { GITHUB_URL } from "@/lib/docs-nav";

const navLinks = [
  { href: "/docs", label: "Docs" },
  { href: "/docs/Components/button", label: "Components" },
  { href: "/docs/Installation", label: "Installation" },
];

export default function Home() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [accent, setAccent] = useState("orange");
  const [radius, setRadius] = useState("0.5rem");
  const [mounted, setMounted] = useState(false);
  const { resolvedTheme } = useTheme();

  useEffect(() => {
    setMounted(true);
  }, []);

  const isDark = mounted ? resolvedTheme === "dark" : true;
  const previewTokens = isDark
    ? buildThemeStyleDark(accent, radius)
    : buildThemeStyle(accent, radius);

  return (
    <div data-docs="" className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
          <div className="flex items-center gap-6">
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
            </Link>

            <nav className="hidden items-center gap-5 text-[13px] md:flex">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-muted-foreground transition-colors hover:text-foreground"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          <div className="flex items-center gap-2">
            <CommandSearch compact />
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Elementra UI on GitHub"
              className="inline-flex h-8 w-8 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              <Github className="h-4 w-4" />
            </a>
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle menu"
              className="inline-flex h-8 w-8 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground md:hidden"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <nav className="border-t border-border bg-background px-5 py-3 md:hidden">
            <ul className="space-y-1">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="block rounded-md px-2 py-2 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </header>

      <main>
        <div style={previewTokens}>
          <Hero />
          <ThemePlayground
            accent={accent}
            onAccentChange={setAccent}
            radius={radius}
            onRadiusChange={setRadius}
            onReset={() => {
              setAccent("orange");
              setRadius("0.5rem");
            }}
          />
          <InteractiveDemo />
        </div>
        <CodeShowcase />
      </main>

      <Footer />
    </div>
  );
}

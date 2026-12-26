"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, Mail, ShieldCheck } from "lucide-react";
import { toast } from "sonner";
import { InstallCommand } from "@/components/docs";
import { Button } from "@/components/ui/button";
import { Switch } from "@/src/components/ui/switch";
import { Slider } from "@/src/components/ui/slider";
import { Badge } from "@/src/components/ui/badge";
import { Avatar, AvatarGroup } from "@/src/components/ui/avatar";
import { Progress } from "@/src/components/ui/progress";
import { Separator } from "@/src/components/ui/separator";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/src/components/ui/tabs";
import { DOCS_VERSION, TOTAL_COMPONENTS } from "@/lib/docs-nav";

function HeroWorkspacePreview() {
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [releaseNotes, setReleaseNotes] = useState(false);
  const [quota, setQuota] = useState(68);
  const [inviteEmail, setInviteEmail] = useState("");
  const [saving, setSaving] = useState(false);

  const handleSave = () => {
    setSaving(true);
    setTimeout(() => {
      setSaving(false);
      toast.success("Workspace preferences saved");
    }, 650);
  };

  return (
    <div className="rounded-lg border border-border bg-card overflow-hidden">
      {/* Minimal header bar */}
      <div className="flex items-center justify-between border-b border-border bg-muted/30 px-4 py-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-border bg-background font-mono text-[11px] font-semibold text-foreground">
            E
          </div>
          <div className="min-w-0">
            <p className="truncate text-xs font-medium text-foreground">
              Workspace settings
            </p>
            <p className="truncate font-mono text-[11px] text-muted-foreground">
              elementra / design-system
            </p>
          </div>
        </div>
        <Badge size="sm" variant="outline" rounded="full" className="shrink-0">
          Live UI
        </Badge>
      </div>

      {/* Composed real component panel */}
      <div className="p-4 sm:p-5">
        <Tabs defaultValue="general" className="w-full">
          <TabsList className="grid w-full grid-cols-3 h-8">
            <TabsTrigger value="general" className="text-xs">General</TabsTrigger>
            <TabsTrigger value="alerts" className="text-xs">Alerts</TabsTrigger>
            <TabsTrigger value="team" className="text-xs">Team</TabsTrigger>
          </TabsList>

          <TabsContent value="general" className="mt-4 space-y-4">
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-foreground">
                Invite collaborator
              </label>
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <Mail className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
                  <input
                    type="email"
                    value={inviteEmail}
                    onChange={(e) => setInviteEmail(e.target.value)}
                    placeholder="dev@company.com"
                    className="h-8 w-full rounded-md border border-border bg-background pl-8 pr-2.5 text-xs text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-ring"
                  />
                </div>
                <Button
                  size="sm"
                  className="h-8 px-3 text-xs"
                  onClick={() => {
                    toast.success(
                      inviteEmail
                        ? `Invite sent to ${inviteEmail}`
                        : "Enter an email to send an invite"
                    );
                    setInviteEmail("");
                  }}
                >
                  Send
                </Button>
              </div>
            </div>

            <Separator />

            <div className="space-y-2.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium text-foreground">Build quota threshold</span>
                <span className="font-mono text-muted-foreground">{quota}%</span>
              </div>
              <Slider value={quota} onValueChange={setQuota} min={10} max={100} />
              <Progress value={quota} size="xs" variant="default" />
            </div>

            <div className="flex items-center justify-between pt-1">
              <div className="flex items-center gap-1.5 text-[11px] text-muted-foreground">
                <ShieldCheck className="h-3.5 w-3.5 text-foreground/70" />
                <span>Synced with theme tokens</span>
              </div>
              <Button size="sm" variant="outline" className="h-8 text-xs" onClick={handleSave}>
                {saving ? "Saving..." : (
                  <>
                    <Check className="mr-1 h-3.5 w-3.5" />
                    Save
                  </>
                )}
              </Button>
            </div>
          </TabsContent>

          <TabsContent value="alerts" className="mt-4 space-y-3">
            <div className="flex items-center justify-between gap-3 rounded-md border border-border p-3">
              <div>
                <p className="text-xs font-medium text-foreground">Security alerts</p>
                <p className="text-[11px] text-muted-foreground">New sign-ins and token changes.</p>
              </div>
              <Switch checked={emailAlerts} onChange={setEmailAlerts} />
            </div>
            <div className="flex items-center justify-between gap-3 rounded-md border border-border p-3">
              <div>
                <p className="text-xs font-medium text-foreground">Release notes</p>
                <p className="text-[11px] text-muted-foreground">Component updates and fixes.</p>
              </div>
              <Switch checked={releaseNotes} onChange={setReleaseNotes} />
            </div>
          </TabsContent>

          <TabsContent value="team" className="mt-4 space-y-3">
            <div className="flex items-center justify-between rounded-md border border-border p-3">
              <div className="flex items-center gap-3">
                <AvatarGroup max={3} size="sm">
                  <Avatar fallback="AR" />
                  <Avatar fallback="SK" />
                  <Avatar fallback="MK" />
                  <Avatar fallback="JD" />
                </AvatarGroup>
                <div>
                  <p className="text-xs font-medium text-foreground">Design &amp; UI</p>
                  <p className="text-[11px] text-muted-foreground">4 active members</p>
                </div>
              </div>
              <Badge size="sm" variant="success" rounded="full">
                Active
              </Badge>
            </div>
            <p className="text-[11px] leading-5 text-muted-foreground">
              Every widget inside this preview uses the live canonical components from{" "}
              <code className="rounded bg-muted px-1 py-0.5 font-mono text-[10px] text-foreground">
                src/components/ui
              </code>
              .
            </p>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <section className="border-b border-border bg-background">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-12 lg:gap-12 lg:py-24">
        {/* Left editorial column */}
        <div className="space-y-6 lg:col-span-6">
          <p className="inline-flex items-center gap-2 font-mono text-xs text-muted-foreground">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" aria-hidden="true" />
            {DOCS_VERSION} · Open Source · MIT License
          </p>

          <h1 className="text-4xl font-semibold tracking-tight text-foreground sm:text-5xl lg:text-[52px] leading-[1.06]">
            Build React interfaces you actually own.
          </h1>

          <p className="max-w-xl text-[15px] leading-7 text-muted-foreground sm:text-base">
            {TOTAL_COMPONENTS} reusable React components styled with Tailwind CSS.
            Add only what you need via the CLI, customize the source directly, and
            keep consistent light and dark themes.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Link
              href="/docs/Components/button"
              className="inline-flex h-10 items-center gap-2 rounded-md bg-primary px-5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
            >
              Browse components
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/docs/Installation"
              className="inline-flex h-10 items-center gap-2 rounded-md border border-border bg-background px-5 text-sm font-medium text-foreground transition-colors hover:bg-muted"
            >
              Installation
            </Link>
          </div>

          <div className="max-w-md pt-2">
            <InstallCommand command="npx elementra-ui add button" />
          </div>
        </div>

        {/* Right live product preview */}
        <div className="lg:col-span-6">
          <HeroWorkspacePreview />
        </div>
      </div>
    </section>
  );
}

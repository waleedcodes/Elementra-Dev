"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Code, Laptop, Lock, Search, Server } from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { Button } from "@/src/components/ui/button";
import { Input } from "@/src/components/ui/input";
import { Switch } from "@/src/components/ui/switch";
import { Slider } from "@/src/components/ui/slider";
import { Select, SelectOption } from "@/src/components/ui/select";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/src/components/ui/tabs";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/src/components/ui/accordion";
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose,
} from "@/src/components/ui/dialog";
import { Alert, AlertTitle, AlertDescription } from "@/src/components/ui/alert";
import { Avatar, AvatarGroup } from "@/src/components/ui/avatar";
import { Badge } from "@/src/components/ui/badge";
import { Progress } from "@/src/components/ui/progress";
import { ScrollArea } from "@/src/components/ui/scroll-area";
import { Skeleton } from "@/src/components/ui/skeleton";
import { PromptInput } from "@/src/components/ui/prompt-input";
import { ReasoningBlock } from "@/src/components/ui/reasoning-block";
import { ToolCall } from "@/src/components/ui/tool-call";
import { ApprovalCard } from "@/src/components/ui/approval-card";

const CATEGORIES = [
  { id: "all", label: "All" },
  { id: "ai", label: "AI & Agents" },
  { id: "inputs", label: "Inputs" },
  { id: "overlays", label: "Overlays & Feedback" },
  { id: "layout", label: "Navigation & Layout" },
];

function ShowcaseCell({ title, href, description, span, className, children }) {
  return (
    <div
      className={cn(
        "flex flex-col border-b border-r border-border bg-background",
        span === 2 && "lg:col-span-2",
        className
      )}
    >
      <div className="flex flex-1 flex-col items-center justify-center p-6 sm:p-8 min-h-[220px]">
        {children}
      </div>
      <div className="flex items-center justify-between gap-3 border-t border-border/70 bg-muted/20 px-4 py-2.5 text-xs">
        <div className="min-w-0">
          <span className="font-medium text-foreground">{title}</span>
          {description && (
            <span className="hidden text-muted-foreground sm:inline">
              {" · "}
              {description}
            </span>
          )}
        </div>
        <Link
          href={href}
          className="inline-flex shrink-0 items-center gap-0.5 text-muted-foreground transition-colors hover:text-foreground"
        >
          Docs
          <ArrowUpRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </div>
  );
}

const releaseTags = Array.from({ length: 14 }, (_, i) => `v0.1.${14 - i}`);

export function InteractiveDemo() {
  const [category, setCategory] = useState("all");
  const [loading, setLoading] = useState(false);
  const [notifications, setNotifications] = useState(true);
  const [volume, setVolume] = useState(64);
  const [framework, setFramework] = useState("next");
  const [aiStreaming, setAiStreaming] = useState(false);

  const triggerLoading = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      toast.success("Action completed");
    }, 900);
  };

  const cells = [
    {
      id: "prompt-input",
      category: "ai",
      title: "Prompt Input",
      description: "Composer & stop state",
      href: "/docs/Components/prompt-input",
      span: 2,
      render: () => (
        <PromptInput
          placeholder="Ask your agent to refactor a component..."
          attachments={["components/docs/index.js"]}
          isStreaming={aiStreaming}
          onSubmit={() => {
            setAiStreaming(true);
            toast("Prompt sent");
            setTimeout(() => setAiStreaming(false), 1500);
          }}
          onStop={() => {
            setAiStreaming(false);
            toast("Stopped");
          }}
          className="w-full max-w-xl"
        />
      ),
    },
    {
      id: "approval-card",
      category: "ai",
      title: "Approval Card",
      description: "Human-in-the-loop gate",
      href: "/docs/Components/approval-card",
      render: () => (
        <ApprovalCard
          title="Deploy preview build"
          description="Agent requested permission to run the build script."
          command="npm run build"
          risk="medium"
          onApprove={() => toast.success("Approved")}
          onDeny={() => toast("Denied")}
          className="w-full max-w-xs"
        />
      ),
    },
    {
      id: "reasoning-tool",
      category: "ai",
      title: "Reasoning & Tool Call",
      description: "Thinking trace & payloads",
      href: "/docs/Components/tool-call",
      span: 2,
      render: () => (
        <div className="w-full max-w-xl space-y-2.5">
          <ReasoningBlock title="Thought process" duration="1.8s">
            {`1. Checked src/components/ui exports.\n2. Mirrored new templates into elementra-ui.`}
          </ReasoningBlock>
          <ToolCall
            name="search_components"
            status="success"
            duration="94ms"
            input={{ category: "ai" }}
            output={{ count: 8 }}
          />
        </div>
      ),
    },
    {
      id: "button",
      category: "inputs",
      title: "Button",
      description: "Variants & loading state",
      href: "/docs/Components/button",
      render: () => (
        <div className="flex flex-wrap items-center justify-center gap-2.5">
          <Button variant="default" size="sm" onClick={() => toast("Saved")}>
            Default
          </Button>
          <Button variant="outline" size="sm">
            Outline
          </Button>
          <Button
            variant="success"
            size="sm"
            isLoading={loading}
            onClick={triggerLoading}
          >
            Save
          </Button>
          <Button variant="danger" size="sm">
            Delete
          </Button>
        </div>
      ),
    },
    {
      id: "input",
      category: "inputs",
      title: "Input",
      description: "Icons & password reveal",
      href: "/docs/Components/input",
      render: () => (
        <div className="w-full max-w-xs space-y-2.5">
          <Input
            placeholder="Search components..."
            leftIcon={<Search className="h-4 w-4 text-muted-foreground" />}
          />
          <Input
            type="password"
            placeholder="Password"
            leftIcon={<Lock className="h-4 w-4 text-muted-foreground" />}
            showPasswordToggle
          />
        </div>
      ),
    },
    {
      id: "switch-slider",
      category: "inputs",
      title: "Switch & Slider",
      description: "Binary & range inputs",
      href: "/docs/Components/switch",
      render: () => (
        <div className="w-full max-w-xs space-y-5">
          <div className="flex items-center justify-between gap-3">
            <span className="text-sm text-foreground">Notifications</span>
            <Switch checked={notifications} onChange={setNotifications} />
          </div>
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="text-muted-foreground">Volume</span>
              <span className="font-mono text-foreground">{volume}%</span>
            </div>
            <Slider value={volume} onValueChange={setVolume} min={0} max={100} />
          </div>
        </div>
      ),
    },
    {
      id: "select",
      category: "inputs",
      title: "Select",
      description: "Icon-ready dropdown",
      href: "/docs/Components/select",
      className: "overflow-visible",
      render: () => (
        <Select
          value={framework}
          onChange={setFramework}
          placeholder="Select framework"
          className="w-full max-w-xs"
        >
          <SelectOption value="next" icon={Code}>Next.js</SelectOption>
          <SelectOption value="react" icon={Laptop}>React (Vite)</SelectOption>
          <SelectOption value="node" icon={Server}>Node.js API</SelectOption>
        </Select>
      ),
    },
    {
      id: "dialog-alert",
      category: "overlays",
      title: "Dialog & Alert",
      description: "Modal & inline feedback",
      href: "/docs/Components/dialog",
      span: 2,
      render: () => (
        <div className="flex w-full max-w-xl flex-col items-stretch gap-4 sm:flex-row sm:items-center">
          <Alert variant="info" className="flex-1">
            <AlertTitle>Theme tokens synced</AlertTitle>
            <AlertDescription>
              Try switching the accent or radius bar above to preview changes live.
            </AlertDescription>
          </Alert>
          <Dialog>
            <DialogTrigger asChild>
              <Button variant="outline" size="sm" className="shrink-0">
                Open dialog
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-md">
              <DialogHeader>
                <DialogTitle>Edit profile</DialogTitle>
                <DialogDescription>
                  Changes apply immediately across your workspace.
                </DialogDescription>
              </DialogHeader>
              <div className="py-2 space-y-1.5">
                <label className="text-xs font-medium text-foreground">
                  Display name
                </label>
                <input
                  defaultValue="Alex Rivera"
                  className="h-9 w-full rounded-md border border-border bg-background px-3 text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-ring"
                />
              </div>
              <DialogFooter>
                <DialogClose asChild>
                  <Button variant="outline" size="sm">Cancel</Button>
                </DialogClose>
                <DialogClose asChild>
                  <Button size="sm" onClick={() => toast.success("Profile updated")}>
                    Save
                  </Button>
                </DialogClose>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      ),
    },
    {
      id: "tabs",
      category: "layout",
      title: "Tabs",
      description: "Keyboard-navigable panels",
      href: "/docs/Components/tabs",
      render: () => (
        <Tabs defaultValue="account" className="w-full max-w-xs">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="account">Account</TabsTrigger>
            <TabsTrigger value="security">Security</TabsTrigger>
          </TabsList>
          <TabsContent
            value="account"
            className="mt-3 rounded-md border border-border p-3 text-xs leading-5 text-muted-foreground"
          >
            Update your profile name and primary email address.
          </TabsContent>
          <TabsContent
            value="security"
            className="mt-3 rounded-md border border-border p-3 text-xs leading-5 text-muted-foreground"
          >
            Manage your password and active browser sessions.
          </TabsContent>
        </Tabs>
      ),
    },
    {
      id: "accordion",
      category: "layout",
      title: "Accordion",
      description: "Collapsible sections",
      href: "/docs/Components/accordion",
      render: () => (
        <Accordion type="single" collapsible defaultValue="a" className="w-full max-w-xs">
          <AccordionItem value="a">
            <AccordionTrigger className="text-xs">
              Can I customize the code?
            </AccordionTrigger>
            <AccordionContent className="text-xs text-muted-foreground">
              Yes. Every component is copied directly into your repo.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="b">
            <AccordionTrigger className="text-xs">
              Is dark mode included?
            </AccordionTrigger>
            <AccordionContent className="text-xs text-muted-foreground">
              Yes. All tokens adapt automatically via CSS variables.
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      ),
    },
    {
      id: "avatar-badge-progress",
      category: "overlays",
      title: "Avatar, Badge & Progress",
      description: "Status & completion",
      href: "/docs/Components/avatar",
      render: () => (
        <div className="w-full max-w-xs space-y-5">
          <div className="flex items-center justify-between gap-3">
            <AvatarGroup max={3} size="sm">
              <Avatar fallback="AR" />
              <Avatar fallback="SK" />
              <Avatar fallback="MK" />
              <Avatar fallback="JD" />
            </AvatarGroup>
            <div className="flex items-center gap-1.5">
              <Badge size="sm" variant="success" rounded="full">
                Stable
              </Badge>
              <Badge size="sm" variant="outline" rounded="full">
                MIT
              </Badge>
            </div>
          </div>
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>Progress</span>
              <span className="font-mono">{volume}%</span>
            </div>
            <Progress value={volume} variant="default" size="sm" />
          </div>
        </div>
      ),
    },
    {
      id: "scroll-area",
      category: "layout",
      title: "Scroll Area & Skeleton",
      description: "Custom viewports & loaders",
      href: "/docs/Components/scroll-area",
      span: 2,
      render: () => (
        <div className="grid w-full max-w-xl gap-4 sm:grid-cols-2">
          <ScrollArea className="h-36 rounded-md border border-border bg-background p-3">
            <p className="mb-2 text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
              Tags
            </p>
            <div className="divide-y divide-border">
              {releaseTags.map((tag) => (
                <div key={tag} className="py-1.5 font-mono text-xs text-muted-foreground">
                  {tag}
                </div>
              ))}
            </div>
          </ScrollArea>
          <div className="flex h-36 flex-col justify-center gap-3 rounded-md border border-border bg-background p-4">
            <div className="flex items-center gap-3">
              <Skeleton className="h-9 w-9 rounded-full" />
              <div className="flex-1 space-y-2">
                <Skeleton className="h-3 w-3/4" />
                <Skeleton className="h-3 w-1/2" />
              </div>
            </div>
            <Skeleton className="h-3 w-full" />
            <Skeleton className="h-3 w-5/6" />
          </div>
        </div>
      ),
    },
  ];

  const visibleCells =
    category === "all"
      ? cells
      : cells.filter((cell) => cell.category === category);

  return (
    <section className="border-b border-border bg-background">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="space-y-1.5">
            <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
              Component showcase
            </h2>
            <p className="text-sm text-muted-foreground sm:text-base">
              Interactive previews rendered from{" "}
              <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs text-foreground">
                src/components/ui
              </code>
              .
            </p>
          </div>

          <div
            className="flex flex-wrap items-center gap-1 border-b border-border"
            role="tablist"
            aria-label="Filter showcase by category"
          >
            {CATEGORIES.map((tab) => {
              const active = category === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCategory(tab.id)}
                  className={cn(
                    "relative px-3 py-2 text-xs font-medium transition-colors",
                    active
                      ? "text-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  {tab.label}
                  {active && (
                    <span className="absolute inset-x-0 bottom-[-1px] h-[1.5px] bg-primary" />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid overflow-hidden rounded-lg border-l border-t border-border md:grid-cols-2 lg:grid-cols-3">
          {visibleCells.map((cell) => (
            <ShowcaseCell
              key={cell.id}
              title={cell.title}
              description={cell.description}
              href={cell.href}
              span={category === "all" ? cell.span : 1}
              className={cell.className}
            >
              {cell.render()}
            </ShowcaseCell>
          ))}
        </div>
      </div>
    </section>
  );
}

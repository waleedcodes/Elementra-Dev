"use client";

import React from "react";
import { NotificationCenter } from "@/src/components/ui/notification-center";
import {
  DocPage,
  DocHeader,
  DocSection,
  InstallCommand,
  ComponentPreview,
  PropsTable,
} from "@/components/docs";

const sampleNotifications = [
  {
    id: "1",
    type: "success",
    title: "Production deploy succeeded",
    description: "elementra-ui.vercel.app updated to v1.2.0.",
    time: "2m ago",
    read: false,
  },
  {
    id: "2",
    type: "info",
    title: "New PR merged",
    description: "Added Stepper, TagInput, and FilterBar components.",
    time: "18m ago",
    read: false,
  },
  {
    id: "3",
    type: "warning",
    title: "API rate limit at 80%",
    description: "Workspace token usage is approaching the daily cap.",
    time: "2h ago",
    read: true,
  },
];

const defaultCode = `import { NotificationCenter } from "@/components/ui/notification-center";

export default function HeaderNotifications() {
  return (
    <NotificationCenter
      defaultNotifications={[
        {
          id: "1",
          type: "success",
          title: "Production deploy succeeded",
          description: "Your site is live.",
          time: "2m ago",
          read: false,
        },
      ]}
    />
  );
}`;

const propsRows = [
  { prop: "notifications / defaultNotifications", type: "Array<{ id, title, description?, time?, type?, read? }>", default: "[]", description: "Notification items rendered inside the inbox popover." },
  { prop: "onMarkRead", type: "(id: string) => void", default: "undefined", description: "Fires when a single notification is marked read." },
  { prop: "onMarkAllRead", type: "() => void", default: "undefined", description: "Fires when Mark all read is clicked." },
  { prop: "onDismiss", type: "(id: string) => void", default: "undefined", description: "Fires when an item is dismissed." },
  { prop: "align", type: '"start" | "end"', default: '"end"', description: "Horizontal anchor alignment of the popover." },
];

export default function NotificationCenterDocPage() {
  return (
    <DocPage>
      <DocHeader
        category="Overlays & Feedback"
        title="Notification Center"
        description="SaaS header inbox bell with unread badge, All / Unread tabs, mark-as-read actions, dismiss controls, and empty states."
      />

      <ComponentPreview code={defaultCode} minHeight="min-h-[300px]" align="center">
        <div className="flex w-full max-w-md items-center justify-between rounded-xl border border-border bg-card px-4 py-3">
          <div>
            <p className="text-sm font-medium text-foreground">Workspace Header</p>
            <p className="text-xs text-muted-foreground">Click the bell to manage alerts</p>
          </div>
          <NotificationCenter defaultNotifications={sampleNotifications} />
        </div>
      </ComponentPreview>

      <DocSection title="Installation">
        <InstallCommand command="npx elementra-ui add notification-center" />
      </DocSection>

      <DocSection title="Props">
        <PropsTable rows={propsRows} />
      </DocSection>
    </DocPage>
  );
}

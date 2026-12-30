"use client";

import React from "react";
import { toast } from "sonner";
import { Banner } from "@/src/components/ui/banner";
import {
  DocPage,
  DocHeader,
  DocSection,
  InstallCommand,
  ComponentPreview,
  PropsTable,
} from "@/components/docs";

const defaultCode = `import { Banner } from "@/components/ui/banner";

export default function ReleaseBanner() {
  return (
    <Banner
      variant="promo"
      badge="v1.2.0"
      title="105 production components now available"
      description="Upgrade via npx elementra-ui update."
      action={<button className="text-xs font-medium text-primary hover:underline">Changelog</button>}
    />
  );
}`;

const propsRows = [
  { prop: "variant", type: '"default" | "info" | "success" | "warning" | "destructive" | "promo"', default: '"default"', description: "Color and status icon styling." },
  { prop: "badge / title / description", type: "string", default: "undefined", description: "Banner message slots." },
  { prop: "action", type: "ReactNode", default: "undefined", description: "Optional button or link action slot." },
  { prop: "dismissible / onDismiss", type: "boolean / fn", default: "true", description: "Shows close button and fires callback when dismissed." },
  { prop: "sticky", type: "boolean", default: "false", description: "Pins the banner to top of the viewport with blur." },
];

export default function BannerDocPage() {
  return (
    <DocPage>
      <DocHeader
        category="Overlays & Feedback"
        title="Banner"
        description="Dismissible announcement, status, warning, and release banner bar with optional sticky positioning."
      />

      <ComponentPreview code={defaultCode} resettable>
        <div className="w-full max-w-2xl space-y-3">
          <Banner
            variant="promo"
            badge="v1.2.0"
            title="105 components shipped"
            description="Built for Next.js 16.5 & Tailwind CSS v4.3."
            action={
              <button
                type="button"
                onClick={() => toast("Opened release notes")}
                className="rounded-md border border-primary/30 bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary hover:bg-primary/20"
              >
                Read notes
              </button>
            }
          />
          <Banner variant="info" title="Maintenance window" description="Sunday 02:00–02:15 UTC." />
          <Banner variant="warning" title="Trial ending in 3 days" description="Add a payment method to avoid downtime." />
          <Banner variant="destructive" title="Webhook delivery failing" description="3 consecutive timeouts on /api/hooks." />
        </div>
      </ComponentPreview>

      <DocSection title="Installation">
        <InstallCommand command="npx elementra-ui add banner" />
      </DocSection>

      <DocSection title="Props">
        <PropsTable rows={propsRows} />
      </DocSection>
    </DocPage>
  );
}

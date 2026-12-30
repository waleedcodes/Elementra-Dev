"use client";

import React from "react";
import { toast } from "sonner";
import { PricingCard } from "@/src/components/ui/pricing-card";
import {
  DocPage,
  DocHeader,
  DocSection,
  InstallCommand,
  ComponentPreview,
  PropsTable,
} from "@/components/docs";

const defaultCode = `import { PricingCard } from "@/components/ui/pricing-card";

export default function PricingGrid() {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      <PricingCard
        name="Starter"
        price="$0"
        period="/forever"
        features={["All 105 MIT components", "CLI ownership", "Dark & light tokens"]}
      />
      <PricingCard
        popular
        badge="Popular"
        name="Team"
        price="$29"
        period="/month"
        features={["Priority support", "Custom registry hosting", "Figma tokens kit"]}
      />
    </div>
  );
}`;

const propsRows = [
  { prop: "name / description", type: "string", default: '"Pro"', description: "Plan heading and subtitle." },
  { prop: "price / period", type: "string", default: '"$29" / "/month"', description: "Main display price and billing cadence." },
  { prop: "features", type: "(string | { label, included? })[]", default: "[]", description: "Feature list with checkmark or muted strike-through." },
  { prop: "popular", type: "boolean", default: "false", description: "Highlights the card border, shadow, and primary CTA button." },
  { prop: "badge", type: "string", default: "undefined", description: "Optional pill tag next to the plan name." },
];

export default function PricingCardDocPage() {
  return (
    <DocPage>
      <DocHeader
        category="Data & Analytics"
        title="Pricing Card"
        description="SaaS subscription tier card with popular highlight, feature availability list, and action button."
      />

      <ComponentPreview code={defaultCode}>
        <div className="grid w-full max-w-2xl gap-4 md:grid-cols-2">
          <PricingCard
            name="Starter"
            description="For solo developers and side projects."
            price="$0"
            period="/forever"
            ctaLabel="Start free"
            onSelect={() => toast("Selected Starter")}
            features={[
              "All 105 React components",
              "Interactive CLI installs",
              { label: "Dedicated Slack channel", included: false },
            ]}
          />
          <PricingCard
            popular
            badge="Popular"
            name="Team"
            description="For product teams shipping production apps."
            price="$29"
            period="/seat / mo"
            ctaLabel="Upgrade to Team"
            onSelect={() => toast("Selected Team")}
            features={[
              "Private shadcn registry",
              "Unlimited team seats",
              "Priority bug fixes & SLA",
            ]}
          />
        </div>
      </ComponentPreview>

      <DocSection title="Installation">
        <InstallCommand command="npx elementra-ui add pricing-card" />
      </DocSection>

      <DocSection title="Props">
        <PropsTable rows={propsRows} />
      </DocSection>
    </DocPage>
  );
}

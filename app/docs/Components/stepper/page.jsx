"use client";

import React, { useState } from "react";
import { Stepper } from "@/src/components/ui/stepper";
import { Button } from "@/src/components/ui/button";
import {
  DocPage,
  DocHeader,
  DocSection,
  InstallCommand,
  ComponentPreview,
  PropsTable,
} from "@/components/docs";

const defaultCode = `import { Stepper } from "@/components/ui/stepper";

const steps = [
  { title: "Account", description: "Email & password" },
  { title: "Workspace", description: "Team name & slug" },
  { title: "Deploy", description: "Launch to production" },
];

export default function StepperDemo() {
  return <Stepper steps={steps} activeStep={1} allowStepClick onStepChange={console.log} />;
}`;

const verticalCode = `import { Stepper } from "@/components/ui/stepper";

export default function VerticalStepper() {
  return (
    <Stepper
      orientation="vertical"
      activeStep={2}
      steps={[
        { title: "Repository connected", description: "Synced with GitHub" },
        { title: "Dependencies installed", description: "Next.js 16.5 + Tailwind v4.3" },
        { title: "Verify preview", status: "error", description: "Fix failing lint check" },
        { title: "Go live", description: "Assign custom domain" },
      ]}
    />
  );
}`;

const propsRows = [
  { prop: "steps", type: "Array<{ title, description?, status?, disabled? }>", default: "[]", description: "Ordered step definitions." },
  { prop: "activeStep", type: "number", default: "0", description: "Zero-based index of the current active step." },
  { prop: "onStepChange", type: "(index: number) => void", default: "undefined", description: "Called when a clickable step is pressed." },
  { prop: "orientation", type: '"horizontal" | "vertical"', default: '"horizontal"', description: "Layout direction for connectors and labels." },
  { prop: "variant", type: '"default" | "compact"', default: '"default"', description: "Compact hides descriptions for tight headers." },
  { prop: "allowStepClick", type: "boolean", default: "false", description: "Enables clicking step indicators to navigate." },
];

const wizardSteps = [
  { title: "Account", description: "Email & password" },
  { title: "Workspace", description: "Team name & slug" },
  { title: "Billing", description: "Select plan" },
  { title: "Deploy", description: "Launch live" },
];

export default function StepperDocPage() {
  const [step, setStep] = useState(1);

  return (
    <DocPage>
      <DocHeader
        category="Navigation"
        title="Stepper"
        description="Multi-step progress indicator for onboarding wizards, checkout flows, and setup pipelines."
      />

      <ComponentPreview code={defaultCode}>
        <div className="w-full max-w-2xl space-y-8">
          <Stepper
            steps={wizardSteps}
            activeStep={step}
            allowStepClick
            onStepChange={setStep}
          />
          <div className="flex items-center justify-center gap-2">
            <Button
              variant="outline"
              size="sm"
              disabled={step <= 0}
              onClick={() => setStep((s) => Math.max(0, s - 1))}
            >
              Back
            </Button>
            <Button
              size="sm"
              disabled={step >= wizardSteps.length}
              onClick={() => setStep((s) => Math.min(wizardSteps.length, s + 1))}
            >
              {step === wizardSteps.length - 1 ? "Finish" : "Continue"}
            </Button>
          </div>
        </div>
      </ComponentPreview>

      <DocSection title="Installation">
        <InstallCommand command="npx elementra-ui add stepper" />
      </DocSection>

      <DocSection title="Vertical & Error State">
        <ComponentPreview code={verticalCode}>
          <Stepper
            orientation="vertical"
            className="max-w-md"
            activeStep={2}
            steps={[
              { title: "Repository connected", description: "Synced with GitHub" },
              { title: "Dependencies installed", description: "Next.js 16.5 + Tailwind v4.3" },
              { title: "Verify preview", status: "error", description: "Fix failing lint check" },
              { title: "Go live", description: "Assign custom domain" },
            ]}
          />
        </ComponentPreview>
      </DocSection>

      <DocSection title="Props">
        <PropsTable rows={propsRows} />
      </DocSection>
    </DocPage>
  );
}

"use client";

import React from "react";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/src/components/ui/accordion";
import {
  DocPage,
  DocHeader,
  DocSection,
  InstallCommand,
  ComponentPreview,
  PropsTable,
} from "@/components/docs";

const defaultCode = `import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";

export default function AccordionDemo() {
  return (
    <Accordion type="single" collapsible defaultValue="item-1" className="w-full max-w-lg">
      <AccordionItem value="item-1">
        <AccordionTrigger>Is it accessible?</AccordionTrigger>
        <AccordionContent>
          Yes. Triggers support keyboard navigation and expose ARIA expanded state.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="item-2">
        <AccordionTrigger>Can I customize the styles?</AccordionTrigger>
        <AccordionContent>
          Yes. The CLI copies the source file directly into your repository so you can modify classes freely.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="item-3">
        <AccordionTrigger>Does it support dark mode?</AccordionTrigger>
        <AccordionContent>
          Yes. It uses semantic theme tokens that adapt automatically to light and dark themes.
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}`;

const multipleCode = `import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";

export default function MultipleAccordion() {
  return (
    <Accordion type="multiple" defaultValue={["security", "alerts"]} className="w-full max-w-lg">
      <AccordionItem value="security">
        <AccordionTrigger>Security</AccordionTrigger>
        <AccordionContent>
          Configure two-factor authentication and active device sessions.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="alerts">
        <AccordionTrigger>Notifications</AccordionTrigger>
        <AccordionContent>
          Choose which email digests and webhook events you want to receive.
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}`;

const propsRows = [
  { prop: "type", type: '"single" | "multiple"', default: '"single"', description: "Allows either one or multiple items to be open simultaneously." },
  { prop: "collapsible", type: "boolean", default: "true", description: "When type is single, allows closing the currently open item." },
  { prop: "value", type: "string | string[]", default: "undefined", description: "Controlled open item value(s)." },
  { prop: "defaultValue", type: "string | string[]", default: "undefined", description: "Initial open item value(s) when uncontrolled." },
  { prop: "onValueChange", type: "(value) => void", default: "undefined", description: "Called when the open item(s) change." },
];

export default function AccordionDocPage() {
  return (
    <DocPage>
      <DocHeader
        category="Layout & Data"
        title="Accordion"
        description="A vertically stacked set of interactive headings that each reveal an associated section of content."
      />

      <ComponentPreview code={defaultCode}>
        <Accordion type="single" collapsible defaultValue="item-1" className="w-full max-w-lg">
          <AccordionItem value="item-1">
            <AccordionTrigger>Is it accessible?</AccordionTrigger>
            <AccordionContent>
              Yes. Triggers support keyboard navigation and expose ARIA expanded state.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-2">
            <AccordionTrigger>Can I customize the styles?</AccordionTrigger>
            <AccordionContent>
              Yes. The CLI copies the source file directly into your repository so you can modify classes freely.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-3">
            <AccordionTrigger>Does it support dark mode?</AccordionTrigger>
            <AccordionContent>
              Yes. It uses semantic theme tokens that adapt automatically to light and dark themes.
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </ComponentPreview>

      <DocSection title="Installation">
        <InstallCommand command="npx elementra-ui add accordion" />
        <p className="text-xs text-muted-foreground">
          Dependencies: <code className="font-mono text-foreground">clsx</code>, <code className="font-mono text-foreground">tailwind-merge</code>, <code className="font-mono text-foreground">lucide-react</code>
        </p>
      </DocSection>

      <DocSection title="Examples">
        <ComponentPreview
          title="Multiple open items"
          description='Set type="multiple" to let users keep several sections expanded at once.'
          code={multipleCode}
        >
          <Accordion type="multiple" defaultValue={["security", "alerts"]} className="w-full max-w-lg">
            <AccordionItem value="security">
              <AccordionTrigger>Security</AccordionTrigger>
              <AccordionContent>
                Configure two-factor authentication and active device sessions.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="alerts">
              <AccordionTrigger>Notifications</AccordionTrigger>
              <AccordionContent>
                Choose which email digests and webhook events you want to receive.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </ComponentPreview>
      </DocSection>

      <DocSection title="API Reference">
        <PropsTable rows={propsRows} />
      </DocSection>
    </DocPage>
  );
}

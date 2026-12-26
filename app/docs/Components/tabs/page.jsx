"use client";

import React from "react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/src/components/ui/tabs";
import {
  DocPage,
  DocHeader,
  DocSection,
  InstallCommand,
  ComponentPreview,
  PropsTable,
} from "@/components/docs";

const defaultCode = `import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";

export default function TabsDemo() {
  return (
    <Tabs defaultValue="account" className="w-full max-w-md">
      <TabsList className="grid w-full grid-cols-3">
        <TabsTrigger value="account">Account</TabsTrigger>
        <TabsTrigger value="security">Security</TabsTrigger>
        <TabsTrigger value="billing">Billing</TabsTrigger>
      </TabsList>
      <TabsContent value="account" className="mt-4 rounded-lg border border-border p-4">
        <h4 className="text-sm font-medium">Account details</h4>
        <p className="mt-1 text-sm text-muted-foreground">
          Update your display name, handle, and primary email address.
        </p>
      </TabsContent>
      <TabsContent value="security" className="mt-4 rounded-lg border border-border p-4">
        <h4 className="text-sm font-medium">Password & 2FA</h4>
        <p className="mt-1 text-sm text-muted-foreground">
          Manage your password and hardware security keys.
        </p>
      </TabsContent>
      <TabsContent value="billing" className="mt-4 rounded-lg border border-border p-4">
        <h4 className="text-sm font-medium">Subscription</h4>
        <p className="mt-1 text-sm text-muted-foreground">
          View past invoices and update your payment method.
        </p>
      </TabsContent>
    </Tabs>
  );
}`;

const propsRows = [
  { prop: "defaultValue", type: "string", default: "undefined", description: "Value of the initially selected tab when uncontrolled." },
  { prop: "value", type: "string", default: "undefined", description: "Controlled active tab value." },
  { prop: "onValueChange", type: "(value: string) => void", default: "undefined", description: "Callback fired when the active tab changes." },
  { prop: "className", type: "string", default: "undefined", description: "Additional Tailwind utility classes." },
];

export default function TabsDocPage() {
  return (
    <DocPage>
      <DocHeader
        category="Navigation"
        title="Tabs"
        description="A set of layered content sections displayed one at a time."
      />

      <ComponentPreview code={defaultCode}>
        <Tabs defaultValue="account" className="w-full max-w-md">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="account">Account</TabsTrigger>
            <TabsTrigger value="security">Security</TabsTrigger>
            <TabsTrigger value="billing">Billing</TabsTrigger>
          </TabsList>
          <TabsContent value="account" className="mt-4 rounded-lg border border-border bg-background p-4">
            <h4 className="text-sm font-medium text-foreground">Account details</h4>
            <p className="mt-1 text-sm text-muted-foreground">
              Update your display name, handle, and primary email address.
            </p>
          </TabsContent>
          <TabsContent value="security" className="mt-4 rounded-lg border border-border bg-background p-4">
            <h4 className="text-sm font-medium text-foreground">Password &amp; 2FA</h4>
            <p className="mt-1 text-sm text-muted-foreground">
              Manage your password and hardware security keys.
            </p>
          </TabsContent>
          <TabsContent value="billing" className="mt-4 rounded-lg border border-border bg-background p-4">
            <h4 className="text-sm font-medium text-foreground">Subscription</h4>
            <p className="mt-1 text-sm text-muted-foreground">
              View past invoices and update your payment method.
            </p>
          </TabsContent>
        </Tabs>
      </ComponentPreview>

      <DocSection title="Installation">
        <InstallCommand command="npx elementra-ui add tabs" />
      </DocSection>

      <DocSection title="API Reference">
        <PropsTable rows={propsRows} />
      </DocSection>
    </DocPage>
  );
}

"use client";

import React from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/src/components/ui/card";
import {
  DocPage,
  DocHeader,
  DocSection,
  InstallCommand,
  ComponentPreview,
  PropsTable,
} from "@/components/docs";

const defaultCode = `import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function CardDemo() {
  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle>Create project</CardTitle>
        <CardDescription>Deploy your new application in one step.</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground">
          Choose a framework preset and connect your Git repository to get started.
        </p>
      </CardContent>
      <CardFooter className="flex justify-end gap-2">
        <Button variant="outline">Cancel</Button>
        <Button>Create</Button>
      </CardFooter>
    </Card>
  );
}`;

const metricCode = `import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
} from "@/components/ui/card";

export default function MetricCard() {
  return (
    <div className="grid w-full max-w-xl gap-4 sm:grid-cols-2">
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">
            Monthly revenue
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-2xl font-semibold tracking-tight">$45,231.89</p>
          <p className="mt-1 text-xs text-muted-foreground">+12.4% from last month</p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">
            Active seats
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-2xl font-semibold tracking-tight">2,350</p>
          <p className="mt-1 text-xs text-muted-foreground">+180 new this week</p>
        </CardContent>
      </Card>
    </div>
  );
}`;

const partsRows = [
  { prop: "Card", type: "div", default: "—", description: "Root bordered container with rounded corners." },
  { prop: "CardHeader", type: "div", default: "—", description: "Top layout slot holding title and description." },
  { prop: "CardTitle", type: "h3", default: "—", description: "Heading text inside the card header." },
  { prop: "CardDescription", type: "p", default: "—", description: "Supporting secondary text below the title." },
  { prop: "CardContent", type: "div", default: "—", description: "Primary body region for text, media, or forms." },
  { prop: "CardFooter", type: "div", default: "—", description: "Bottom row for actions or links." },
];

export default function CardDocPage() {
  return (
    <DocPage>
      <DocHeader
        category="Layout & Data"
        title="Card"
        description="A flexible container for grouping related content, metadata, and actions."
      />

      <ComponentPreview code={defaultCode}>
        <Card className="w-full max-w-sm">
          <CardHeader>
            <CardTitle>Create project</CardTitle>
            <CardDescription>Deploy your new application in one step.</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              Choose a framework preset and connect your Git repository to get started.
            </p>
          </CardContent>
          <CardFooter className="flex justify-end gap-2">
            <Button variant="outline" size="sm" onClick={() => toast("Canceled")}>
              Cancel
            </Button>
            <Button size="sm" onClick={() => toast.success("Project created")}>
              Create
            </Button>
          </CardFooter>
        </Card>
      </ComponentPreview>

      <DocSection title="Installation">
        <InstallCommand command="npx elementra-ui add card" />
      </DocSection>

      <DocSection title="Examples">
        <ComponentPreview
          title="Summary metrics"
          description="Compose headers and content slots for compact dashboard statistics."
          code={metricCode}
        >
          <div className="grid w-full max-w-xl gap-4 sm:grid-cols-2">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Monthly revenue
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-2xl font-semibold tracking-tight text-foreground">
                  $45,231.89
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  +12.4% from last month
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Active seats
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-2xl font-semibold tracking-tight text-foreground">
                  2,350
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  +180 new this week
                </p>
              </CardContent>
            </Card>
          </div>
        </ComponentPreview>
      </DocSection>

      <DocSection title="API Reference">
        <PropsTable title="Subcomponents" rows={partsRows} />
      </DocSection>
    </DocPage>
  );
}

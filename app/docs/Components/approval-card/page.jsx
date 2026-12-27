"use client";

import React from "react";
import { toast } from "sonner";
import { ApprovalCard } from "@/src/components/ui/approval-card";
import {
  DocPage,
  DocHeader,
  DocSection,
  InstallCommand,
  ComponentPreview,
  PropsTable,
} from "@/components/docs";

const defaultCode = `import { ApprovalCard } from "@/components/ui/approval-card";

export default function ApprovalCardDemo() {
  return (
    <ApprovalCard
      title="Run database migration"
      description="The agent wants to execute a pending schema migration against staging."
      command="npx prisma migrate deploy --schema=prisma/schema.prisma"
      risk="high"
      onApprove={() => console.log("Approved")}
      onDeny={() => console.log("Denied")}
      onAlwaysAllow={() => console.log("Always allowed")}
      className="max-w-lg"
    />
  );
}`;

const variantsCode = `import { ApprovalCard } from "@/components/ui/approval-card";

export default function ApprovalVariants() {
  return (
    <div className="w-full max-w-lg space-y-4">
      <ApprovalCard
        variant="compact"
        title="Install dependency"
        command="npm install lucide-react"
        risk="low"
        onApprove={() => console.log("approved")}
        onDeny={() => console.log("denied")}
      />
      <ApprovalCard
        variant="inline"
        title="Run linter"
        command="npm run lint"
        onApprove={() => console.log("approved")}
        onDeny={() => console.log("denied")}
      />
    </div>
  );
}`;

const propsRows = [
  { prop: "variant", type: '"default" | "compact" | "inline"', default: '"default"', description: "Card density and horizontal inline layout option." },
  { prop: "title", type: "string", default: '"Action requires approval"', description: "Short summary of the pending action." },
  { prop: "description", type: "string", default: "undefined", description: "Context explaining why approval is requested." },
  { prop: "command", type: "string", default: "undefined", description: "Monospace command or diff preview." },
  { prop: "risk", type: '"low" | "medium" | "high"', default: '"medium"', description: "Risk badge tone." },
  { prop: "onApprove / onDeny", type: "() => void", default: "undefined", description: "Handlers invoked when the user responds." },
  { prop: "onAlwaysAllow", type: "() => void", default: "undefined", description: "Optional third action for trusting the tool." },
];

export default function ApprovalCardDocPage() {
  return (
    <DocPage>
      <DocHeader
        category="AI & Agents"
        title="Approval Card"
        description="Human-in-the-loop confirmation card with default, compact, and inline variants."
      />

      <ComponentPreview code={defaultCode} resettable>
        <ApprovalCard
          title="Run database migration"
          description="The agent wants to execute a pending schema migration against staging."
          command="npx prisma migrate deploy --schema=prisma/schema.prisma"
          risk="high"
          onApprove={() => toast.success("Migration approved")}
          onDeny={() => toast("Migration denied")}
          onAlwaysAllow={() => toast.success("Tool added to allowlist")}
          className="max-w-lg"
        />
      </ComponentPreview>

      <DocSection title="Installation">
        <InstallCommand command="npx elementra-ui add approval-card" />
      </DocSection>

      <DocSection title="Variants">
        <ComponentPreview code={variantsCode} resettable>
          <div className="w-full max-w-lg space-y-4">
            <ApprovalCard
              variant="compact"
              title="Install dependency"
              command="npm install lucide-react"
              risk="low"
              onApprove={() => toast.success("Approved")}
              onDeny={() => toast("Denied")}
            />
            <ApprovalCard
              variant="inline"
              title="Run linter"
              command="npm run lint"
              onApprove={() => toast.success("Approved")}
              onDeny={() => toast("Denied")}
            />
          </div>
        </ComponentPreview>
      </DocSection>

      <DocSection title="API Reference">
        <PropsTable rows={propsRows} />
      </DocSection>
    </DocPage>
  );
}

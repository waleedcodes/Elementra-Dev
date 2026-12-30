"use client";

import React from "react";
import { DataTable } from "@/src/components/ui/data-table";
import {
  DocPage,
  DocHeader,
  DocSection,
  InstallCommand,
  ComponentPreview,
  PropsTable,
} from "@/components/docs";

const columns = [
  { key: "name", title: "Name" },
  { key: "role", title: "Role" },
  { key: "status", title: "Status" },
];

const rows = [
  { id: 1, name: "Alice Johnson", role: "Maintainer", status: "Active" },
  { id: 2, name: "Bob Smith", role: "Contributor", status: "Pending" },
  { id: 3, name: "Maya Patel", role: "Reviewer", status: "Active" },
];

const defaultCode = `import { DataTable } from "@/components/ui/data-table";

const columns = [
  { key: "name", title: "Name" },
  { key: "role", title: "Role" },
  { key: "status", title: "Status" },
];

const data = [
  { id: 1, name: "Alice Johnson", role: "Maintainer", status: "Active" },
  { id: 2, name: "Bob Smith", role: "Contributor", status: "Pending" },
  { id: 3, name: "Maya Patel", role: "Reviewer", status: "Active" },
];

export default function DataTableDemo() {
  return <DataTable columns={columns} data={data} searchable />;
}`;

const propsRows = [
  { prop: "columns", type: "Array<{ key | accessorKey, title | header, sortable?, render? }>", default: "[]", description: "Column definitions specifying keys, headers, and optional custom renderers." },
  { prop: "data", type: "Record<string, any>[]", default: "[]", description: "Array of row objects displayed in the table." },
  { prop: "searchable", type: "boolean", default: "false", description: "Enables inline text filtering across rows." },
  { prop: "sortable", type: "boolean", default: "true", description: "Enables click-to-sort column headers." },
  { prop: "pageSize", type: "number", default: "10", description: "Number of rows displayed per page." },
];

export default function DataTableDocPage() {
  return (
    <DocPage>
      <DocHeader
        category="Layout & Data"
        title="Data Table"
        description="Structured table component for displaying, sorting, filtering, and paginating datasets."
      />

      <ComponentPreview code={defaultCode}>
        <DataTable columns={columns} data={rows} searchable className="w-full max-w-lg" />
      </ComponentPreview>

      <DocSection title="Installation">
        <InstallCommand command="npx elementra-ui add data-table" />
        <p className="text-xs text-muted-foreground">
          Dependencies: <code className="font-mono text-foreground">clsx</code>, <code className="font-mono text-foreground">tailwind-merge</code>, <code className="font-mono text-foreground">lucide-react</code>
        </p>
      </DocSection>

      <DocSection title="API Reference">
        <PropsTable rows={propsRows} />
      </DocSection>
    </DocPage>
  );
}

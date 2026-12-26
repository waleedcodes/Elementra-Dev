"use client";

import React from "react";
import {
  DocPage,
  DocHeader,
  DocSection,
  InstallCommand,
  ComponentPreview,
  PropsTable,
} from "@/components/docs";

const rows = [
  { name: "Alice Johnson", role: "Maintainer", status: "Active" },
  { name: "Bob Smith", role: "Contributor", status: "Pending" },
  { name: "Maya Patel", role: "Reviewer", status: "Active" },
];

const defaultCode = `import { DataTable } from "@/components/ui/data-table";

const columns = [
  { accessorKey: "name", header: "Name" },
  { accessorKey: "role", header: "Role" },
  { accessorKey: "status", header: "Status" },
];

const data = [
  { name: "Alice Johnson", role: "Maintainer", status: "Active" },
  { name: "Bob Smith", role: "Contributor", status: "Pending" },
  { name: "Maya Patel", role: "Reviewer", status: "Active" },
];

export default function DataTableDemo() {
  return <DataTable columns={columns} data={data} />;
}`;

const propsRows = [
  { prop: "columns", type: "ColumnDef[]", default: "[]", description: "Column definitions specifying headers and accessors." },
  { prop: "data", type: "Record<string, any>[]", default: "[]", description: "Array of row objects displayed in the table." },
  { prop: "searchable", type: "boolean", default: "true", description: "Enables inline text filtering across rows." },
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
        <div className="w-full max-w-lg overflow-hidden rounded-lg border border-border">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/50 text-xs font-medium text-muted-foreground">
                <th className="px-4 py-2.5 font-medium">Name</th>
                <th className="px-4 py-2.5 font-medium">Role</th>
                <th className="px-4 py-2.5 font-medium">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border bg-background">
              {rows.map((row) => (
                <tr key={row.name}>
                  <td className="px-4 py-2.5 font-medium text-foreground">{row.name}</td>
                  <td className="px-4 py-2.5 text-muted-foreground">{row.role}</td>
                  <td className="px-4 py-2.5 text-muted-foreground">{row.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </ComponentPreview>

      <DocSection title="Installation">
        <InstallCommand command="npx elementra-ui add data-table" />
      </DocSection>

      <DocSection title="API Reference">
        <PropsTable rows={propsRows} />
      </DocSection>
    </DocPage>
  );
}

"use client";

import React, { useState } from "react";
import { Pagination } from "@/src/components/ui/pagination";
import {
  DocPage,
  DocHeader,
  DocSection,
  InstallCommand,
  ComponentPreview,
  PropsTable,
} from "@/components/docs";

const defaultCode = `import { useState } from "react";
import { Pagination } from "@/components/ui/pagination";

export default function PaginationDemo() {
  const [page, setPage] = useState(1);

  return (
    <Pagination
      currentPage={page}
      totalPages={10}
      onPageChange={setPage}
    />
  );
}`;

const propsRows = [
  { prop: "currentPage", type: "number", default: "1", description: "Currently active page number." },
  { prop: "totalPages", type: "number", default: "1", description: "Total number of pages." },
  { prop: "onPageChange", type: "(page: number) => void", default: "undefined", description: "Fired when the user selects a page." },
];

export default function PaginationDocPage() {
  const [page, setPage] = useState(1);

  return (
    <DocPage>
      <DocHeader
        category="Navigation"
        title="Pagination"
        description="Page navigation controls with previous, next, and page index links."
      />

      <ComponentPreview code={defaultCode}>
        <div className="flex flex-col items-center gap-3">
          <Pagination currentPage={page} totalPages={10} onPageChange={setPage} />
          <p className="font-mono text-xs text-muted-foreground">
            Page {page} of 10
          </p>
        </div>
      </ComponentPreview>

      <DocSection title="Installation">
        <InstallCommand command="npx elementra-ui add pagination" />
      </DocSection>

      <DocSection title="API Reference">
        <PropsTable rows={propsRows} />
      </DocSection>
    </DocPage>
  );
}

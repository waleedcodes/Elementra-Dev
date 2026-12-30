"use client";

import React, { useMemo, useState } from "react";
import { FilterBar } from "@/src/components/ui/filter-bar";
import {
  DocPage,
  DocHeader,
  DocSection,
  InstallCommand,
  ComponentPreview,
  PropsTable,
} from "@/components/docs";

const sampleIssues = [
  { id: 1, title: "Fix dark-mode focus ring on Select", status: "open", priority: "high" },
  { id: 2, title: "Add Stepper docs page", status: "done", priority: "medium" },
  { id: 3, title: "Optimize Tailwind v4.3 build", status: "open", priority: "low" },
  { id: 4, title: "Support .env bulk paste", status: "done", priority: "high" },
  { id: 5, title: "Keyboard navigation in FilterBar", status: "in_progress", priority: "medium" },
];

const facets = [
  {
    key: "status",
    label: "Status",
    multiple: true,
    options: [
      { value: "open", label: "Open" },
      { value: "in_progress", label: "In Progress" },
      { value: "done", label: "Done" },
    ],
  },
  {
    key: "priority",
    label: "Priority",
    options: [
      { value: "high", label: "High" },
      { value: "medium", label: "Medium" },
      { value: "low", label: "Low" },
    ],
  },
];

const defaultCode = `import { FilterBar } from "@/components/ui/filter-bar";

export default function IssuesFilter() {
  return (
    <FilterBar
      search={search}
      onSearchChange={setSearch}
      facets={facets}
      values={filters}
      onChange={setFilters}
      resultCount={filtered.length}
    />
  );
}`;

const propsRows = [
  { prop: "search / onSearchChange", type: "string / fn", default: '""', description: "Search input value and change handler." },
  { prop: "facets", type: "Array<{ key, label, multiple?, options }>", default: "[]", description: "Dropdown filter facets displayed next to search." },
  { prop: "values / onChange", type: "Record<string, string | string[]> / fn", default: "{}", description: "Active facet values." },
  { prop: "onClear", type: "() => void", default: "undefined", description: "Optional custom handler for Clear all." },
  { prop: "resultCount", type: "number", default: "undefined", description: "Displays a live right-aligned count." },
];

export default function FilterBarDocPage() {
  const [search, setSearch] = useState("");
  const [filters, setFilters] = useState({ status: ["open"] });

  const filtered = useMemo(() => {
    return sampleIssues.filter((item) => {
      if (search && !item.title.toLowerCase().includes(search.toLowerCase())) return false;
      if (filters.status?.length && !filters.status.includes(item.status)) return false;
      if (filters.priority && item.priority !== filters.priority) return false;
      return true;
    });
  }, [search, filters]);

  return (
    <DocPage>
      <DocHeader
        category="Layout & Data"
        title="Filter Bar"
        description="Search input paired with multi-facet dropdowns, removable active chips, Clear all, and live result counts."
      />

      <ComponentPreview code={defaultCode}>
        <div className="w-full max-w-2xl space-y-4">
          <FilterBar
            search={search}
            onSearchChange={setSearch}
            searchPlaceholder="Filter issues..."
            facets={facets}
            values={filters}
            onChange={setFilters}
            resultCount={filtered.length}
          />
          <ul className="divide-y divide-border overflow-hidden rounded-xl border border-border bg-card">
            {filtered.length === 0 ? (
              <li className="px-4 py-8 text-center text-xs text-muted-foreground">
                No issues match your filters.
              </li>
            ) : (
              filtered.map((item) => (
                <li key={item.id} className="flex items-center justify-between px-4 py-3 text-sm">
                  <span className="text-foreground">{item.title}</span>
                  <span className="font-mono text-xs text-muted-foreground">
                    {item.priority}
                  </span>
                </li>
              ))
            )}
          </ul>
        </div>
      </ComponentPreview>

      <DocSection title="Installation">
        <InstallCommand command="npx elementra-ui add filter-bar" />
      </DocSection>

      <DocSection title="Props">
        <PropsTable rows={propsRows} />
      </DocSection>
    </DocPage>
  );
}

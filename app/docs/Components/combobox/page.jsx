"use client";

import React, { useState } from "react";
import { Check, ChevronsUpDown, Search } from "lucide-react";
import {
  DocPage,
  DocHeader,
  DocSection,
  InstallCommand,
  ComponentPreview,
  PropsTable,
} from "@/components/docs";

const frameworks = [
  { value: "next", label: "Next.js" },
  { value: "sveltekit", label: "SvelteKit" },
  { value: "nuxt", label: "Nuxt" },
  { value: "remix", label: "Remix" },
  { value: "astro", label: "Astro" },
];

const defaultCode = `import { Combobox } from "@/components/ui/combobox";

const frameworks = [
  { value: "next", label: "Next.js" },
  { value: "sveltekit", label: "SvelteKit" },
  { value: "nuxt", label: "Nuxt" },
  { value: "remix", label: "Remix" },
  { value: "astro", label: "Astro" },
];

export default function ComboboxDemo() {
  return (
    <Combobox
      options={frameworks}
      placeholder="Select framework..."
      searchPlaceholder="Search framework..."
    />
  );
}`;

const propsRows = [
  { prop: "options", type: "{ value: string; label: string }[]", default: "[]", description: "Selectable list of option objects." },
  { prop: "value", type: "string", default: "undefined", description: "Controlled selected option value." },
  { prop: "onValueChange", type: "(value: string) => void", default: "undefined", description: "Called when an option is chosen." },
  { prop: "placeholder", type: "string", default: '"Select..."', description: "Text displayed before an option is selected." },
  { prop: "searchPlaceholder", type: "string", default: '"Search..."', description: "Placeholder for the filter input." },
];

export default function ComboboxDocPage() {
  const [selected, setSelected] = useState("");
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");

  const filtered = frameworks.filter((f) =>
    f.label.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <DocPage>
      <DocHeader
        category="Inputs & Forms"
        title="Combobox"
        description="Autocomplete input combined with a filterable dropdown list."
      />

      <ComponentPreview code={defaultCode} className="[&>div]:overflow-visible">
        <div className="relative w-full max-w-xs">
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            className="flex h-9 w-full items-center justify-between rounded-md border border-border bg-background px-3 text-sm text-foreground transition-colors hover:bg-muted/50"
          >
            <span className={selected ? "text-foreground" : "text-muted-foreground"}>
              {selected
                ? frameworks.find((f) => f.value === selected)?.label
                : "Select framework..."}
            </span>
            <ChevronsUpDown className="h-3.5 w-3.5 text-muted-foreground" />
          </button>

          {open && (
            <div className="absolute left-0 top-full z-20 mt-1.5 w-full rounded-md border border-border bg-background p-1 shadow-md">
              <div className="flex items-center gap-2 border-b border-border px-2 py-1.5">
                <Search className="h-3.5 w-3.5 text-muted-foreground" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search framework..."
                  className="w-full bg-transparent text-xs text-foreground outline-none placeholder:text-muted-foreground"
                />
              </div>
              <div className="mt-1 space-y-0.5">
                {filtered.length === 0 ? (
                  <p className="px-2 py-3 text-center text-xs text-muted-foreground">
                    No framework found.
                  </p>
                ) : (
                  filtered.map((f) => (
                    <button
                      key={f.value}
                      type="button"
                      onClick={() => {
                        setSelected(f.value);
                        setOpen(false);
                        setSearch("");
                      }}
                      className="flex w-full items-center justify-between rounded px-2 py-1.5 text-left text-xs text-foreground transition-colors hover:bg-muted"
                    >
                      <span>{f.label}</span>
                      {selected === f.value && <Check className="h-3.5 w-3.5 text-primary" />}
                    </button>
                  ))
                )}
              </div>
            </div>
          )}
        </div>
      </ComponentPreview>

      <DocSection title="Installation">
        <InstallCommand command="npx elementra-ui add combobox" />
      </DocSection>

      <DocSection title="API Reference">
        <PropsTable rows={propsRows} />
      </DocSection>
    </DocPage>
  );
}

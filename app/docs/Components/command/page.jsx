"use client";

import React, { useState } from "react";
import { Calendar, Search, Settings, User } from "lucide-react";
import {
  Command,
  CommandInput,
  CommandList,
  CommandEmpty,
  CommandGroup,
  CommandItem,
  CommandSeparator,
  CommandShortcut,
} from "@/src/components/ui/command";
import {
  DocPage,
  DocHeader,
  DocSection,
  InstallCommand,
  ComponentPreview,
  PropsTable,
} from "@/components/docs";

const defaultCode = `import {
  Command,
  CommandInput,
  CommandList,
  CommandEmpty,
  CommandGroup,
  CommandItem,
  CommandSeparator,
  CommandShortcut,
} from "@/components/ui/command";

export default function CommandDemo() {
  return (
    <Command className="w-full max-w-md rounded-lg border border-border">
      <CommandInput placeholder="Type a command or search..." />
      <CommandList>
        <CommandEmpty>No results found.</CommandEmpty>
        <CommandGroup heading="Suggestions">
          <CommandItem>Calendar</CommandItem>
          <CommandItem>Search</CommandItem>
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Settings">
          <CommandItem>
            Profile
            <CommandShortcut>⌘P</CommandShortcut>
          </CommandItem>
          <CommandItem>
            Preferences
            <CommandShortcut>⌘,</CommandShortcut>
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </Command>
  );
}`;

const partsRows = [
  { prop: "Command", type: "component", default: "—", description: "Root palette container managing filter state." },
  { prop: "CommandInput", type: "component", default: "—", description: "Search input for filtering command items." },
  { prop: "CommandList", type: "component", default: "—", description: "Scrollable container for groups and empty state." },
  { prop: "CommandGroup", type: "component", default: "—", description: "Labeled section of related commands." },
  { prop: "CommandItem", type: "component", default: "—", description: "Actionable row triggered by click or Enter." },
  { prop: "CommandShortcut", type: "component", default: "—", description: "Right-aligned keybinding hint." },
];

export default function CommandDocPage() {
  const [selected, setSelected] = useState("");

  return (
    <DocPage>
      <DocHeader
        category="Navigation"
        title="Command"
        description="A fast, composable command palette for search and keyboard-driven navigation."
      />

      <ComponentPreview code={defaultCode}>
        <div className="w-full max-w-md space-y-3">
          <Command className="rounded-lg border border-border bg-background">
            <CommandInput placeholder="Type a command or search..." />
            <CommandList>
              <CommandEmpty>No results found.</CommandEmpty>
              <CommandGroup heading="Suggestions">
                <CommandItem onSelect={() => setSelected("Calendar")}>
                  <Calendar className="mr-2 h-4 w-4 text-muted-foreground" />
                  <span>Calendar</span>
                </CommandItem>
                <CommandItem onSelect={() => setSelected("Search")}>
                  <Search className="mr-2 h-4 w-4 text-muted-foreground" />
                  <span>Search</span>
                </CommandItem>
              </CommandGroup>
              <CommandSeparator />
              <CommandGroup heading="Settings">
                <CommandItem onSelect={() => setSelected("Profile")}>
                  <User className="mr-2 h-4 w-4 text-muted-foreground" />
                  <span>Profile</span>
                  <CommandShortcut>⌘P</CommandShortcut>
                </CommandItem>
                <CommandItem onSelect={() => setSelected("Preferences")}>
                  <Settings className="mr-2 h-4 w-4 text-muted-foreground" />
                  <span>Preferences</span>
                  <CommandShortcut>⌘,</CommandShortcut>
                </CommandItem>
              </CommandGroup>
            </CommandList>
          </Command>
          {selected && (
            <p className="text-center text-xs text-muted-foreground">
              Selected: <span className="font-medium text-foreground">{selected}</span>
            </p>
          )}
        </div>
      </ComponentPreview>

      <DocSection title="Installation">
        <InstallCommand command="npx elementra-ui add command" />
      </DocSection>

      <DocSection title="API Reference">
        <PropsTable title="Subcomponents" rows={partsRows} />
      </DocSection>
    </DocPage>
  );
}

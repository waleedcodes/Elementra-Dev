"use client";

import React, { useState } from "react";
import { ChevronRight, File, FileCode, FileText, Folder, FolderOpen, Search } from "lucide-react";
import { cn } from "@/lib/utils";

const defaultTreeData = [
  {
    id: "src",
    name: "src",
    type: "folder",
    children: [
      {
        id: "components",
        name: "components",
        type: "folder",
        children: [
          {
            id: "ui",
            name: "ui",
            type: "folder",
            children: [
              { id: "code-block", name: "code-block/index.jsx", type: "file", extension: "jsx" },
              { id: "kanban-board", name: "kanban-board/index.jsx", type: "file", extension: "jsx" },
              { id: "tree-view", name: "tree-view/index.jsx", type: "file", extension: "jsx" },
            ],
          },
        ],
      },
      { id: "app", name: "app.jsx", type: "file", extension: "jsx" },
      { id: "globals", name: "globals.css", type: "file", extension: "css" },
    ],
  },
  { id: "package", name: "package.json", type: "file", extension: "json" },
  { id: "readme", name: "README.md", type: "file", extension: "md" },
];

function getFileIcon(ext) {
  switch ((ext || "").toLowerCase()) {
    case "js":
    case "jsx":
    case "ts":
    case "tsx":
    case "css":
    case "html":
    case "json":
      return FileCode;
    case "md":
    case "txt":
      return FileText;
    default:
      return File;
  }
}

function TreeNode({ node, level = 0, onSelectNode, selectedId, compact }) {
  const [isOpen, setIsOpen] = useState(level < 2);
  const isFolder = node.type === "folder";
  const isSelected = selectedId === node.id;
  const Icon = isFolder ? (isOpen ? FolderOpen : Folder) : getFileIcon(node.extension);

  return (
    <div className="select-none">
      <button
        type="button"
        onClick={() => {
          if (isFolder) setIsOpen((o) => !o);
          onSelectNode?.(node);
        }}
        style={{ paddingLeft: `${level * 14 + 8}px` }}
        className={cn(
          "flex w-full items-center gap-1.5 rounded-md pr-2 text-left text-xs transition-colors",
          compact ? "py-1" : "py-1.5",
          isSelected
            ? "bg-muted font-medium text-foreground"
            : "text-muted-foreground hover:bg-muted/60 hover:text-foreground"
        )}
      >
        {isFolder ? (
          <ChevronRight
            className={cn(
              "h-3 w-3 shrink-0 transition-transform",
              isOpen && "rotate-90"
            )}
          />
        ) : (
          <span className="w-3 shrink-0" />
        )}
        <Icon className="h-3.5 w-3.5 shrink-0 opacity-80" />
        <span className="truncate font-mono text-[11px]">{node.name}</span>
      </button>

      {isFolder && isOpen && node.children?.length > 0 && (
        <div>
          {node.children.map((child) => (
            <TreeNode
              key={child.id}
              node={child}
              level={level + 1}
              onSelectNode={onSelectNode}
              selectedId={selectedId}
              compact={compact}
            />
          ))}
        </div>
      )}
    </div>
  );
}

const VARIANTS = {
  default: "rounded-lg border border-border bg-card p-3",
  compact: "rounded-md border border-border bg-background p-2",
  bordered: "rounded-lg border border-border border-l-2 border-l-primary bg-background p-3",
  minimal: "bg-transparent p-0",
};

/**
 * TreeView — Searchable hierarchical file and folder explorer.
 * Variants: default | compact | bordered | minimal
 */
export const TreeView = React.forwardRef(
  (
    {
      data = defaultTreeData,
      onSelect,
      variant = "default",
      showSearch = true,
      className,
      ...props
    },
    ref
  ) => {
    const [selectedId, setSelectedId] = useState(null);
    const [searchQuery, setSearchQuery] = useState("");
    const isCompact = variant === "compact";

    const handleSelectNode = (node) => {
      setSelectedId(node.id);
      onSelect?.(node);
    };

    const filterTree = (nodes, query) => {
      if (!query.trim()) return nodes;
      const lower = query.toLowerCase();
      return nodes.reduce((acc, node) => {
        if (node.name.toLowerCase().includes(lower)) {
          acc.push(node);
        } else if (node.children) {
          const children = filterTree(node.children, query);
          if (children.length > 0) acc.push({ ...node, children });
        }
        return acc;
      }, []);
    };

    const filteredData = filterTree(data, searchQuery);

    return (
      <div
        ref={ref}
        className={cn(
          "flex w-full max-w-sm flex-col gap-2",
          VARIANTS[variant] || VARIANTS.default,
          className
        )}
        {...props}
      >
        {showSearch && (
          <div className="relative">
            <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              placeholder="Filter files..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="h-8 w-full rounded-md border border-border bg-background pl-8 pr-2.5 text-xs text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-ring"
            />
          </div>
        )}

        <div className="max-h-[300px] space-y-0.5 overflow-y-auto">
          {filteredData.length > 0 ? (
            filteredData.map((node) => (
              <TreeNode
                key={node.id}
                node={node}
                onSelectNode={handleSelectNode}
                selectedId={selectedId}
                compact={isCompact}
              />
            ))
          ) : (
            <p className="py-4 text-center text-xs text-muted-foreground">
              No matching files found.
            </p>
          )}
        </div>
      </div>
    );
  }
);

TreeView.displayName = "TreeView";

export default TreeView;

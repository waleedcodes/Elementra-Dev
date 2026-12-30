"use client";
import React, { useState, useMemo, useEffect, useId } from "react";
import { ArrowDown, ArrowUp, ArrowUpDown, ChevronLeft, ChevronRight, Search, X } from "lucide-react";
import { cn } from "@/lib/utils";

function resolveColumnKey(col, index) {
  return col?.key ?? col?.accessorKey ?? col?.id ?? String(index);
}

function resolveColumnTitle(col) {
  return col?.title ?? col?.header ?? col?.key ?? col?.accessorKey ?? "";
}

export function DataTable({
  data = [],
  columns = [],
  pageSize = 10,
  sortable = true,
  searchable = false,
  searchPlaceholder = "Search table...",
  emptyMessage = "No records found.",
  className,
  ...props
}) {
  const [sortConfig, setSortConfig] = useState({ key: null, direction: "asc" });
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const searchId = useId();

  const normalizedCols = useMemo(
    () =>
      columns.map((col, index) => ({
        ...col,
        _key: resolveColumnKey(col, index),
        _title: resolveColumnTitle(col),
      })),
    [columns]
  );

  const filteredData = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!searchable || !q) return data;
    return data.filter((row) =>
      normalizedCols.some((col) => {
        const val = row?.[col._key];
        return val != null && String(val).toLowerCase().includes(q);
      })
    );
  }, [data, normalizedCols, searchable, searchQuery]);

  const sortedData = useMemo(() => {
    if (!sortConfig.key) return filteredData;
    return [...filteredData].sort((a, b) => {
      const aVal = a?.[sortConfig.key];
      const bVal = b?.[sortConfig.key];
      if (aVal == null && bVal == null) return 0;
      if (aVal == null) return 1;
      if (bVal == null) return -1;
      if (typeof aVal === "number" && typeof bVal === "number") {
        return sortConfig.direction === "asc" ? aVal - bVal : bVal - aVal;
      }
      const cmp = String(aVal).localeCompare(String(bVal), undefined, { numeric: true });
      return sortConfig.direction === "asc" ? cmp : -cmp;
    });
  }, [filteredData, sortConfig]);

  const totalPages = Math.max(1, Math.ceil(sortedData.length / Math.max(1, pageSize)));

  useEffect(() => {
    if (currentPage > totalPages) setCurrentPage(totalPages);
  }, [currentPage, totalPages]);

  const paginatedData = useMemo(() => {
    const startIndex = (currentPage - 1) * pageSize;
    return sortedData.slice(startIndex, startIndex + pageSize);
  }, [sortedData, currentPage, pageSize]);

  const handleSort = (column) => {
    if (!sortable || column.sortable === false) return;
    setSortConfig((prev) => ({
      key: column._key,
      direction: prev.key === column._key && prev.direction === "asc" ? "desc" : "asc",
    }));
  };

  return (
    <div className={cn("space-y-3", className)} {...props}>
      {searchable && (
        <div className="relative max-w-xs">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            id={searchId}
            name="data-table-search"
            type="text"
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setCurrentPage(1);
            }}
            placeholder={searchPlaceholder}
            aria-label={searchPlaceholder}
            className="h-9 w-full rounded-lg border border-input bg-background pl-9 pr-8 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/20"
          />
          {searchQuery && (
            <button
              type="button"
              aria-label="Clear search"
              onClick={() => setSearchQuery("")}
              className="absolute right-2 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      )}

      <div className="w-full overflow-x-auto rounded-xl border border-border bg-card">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="border-b border-border bg-muted/40">
              {normalizedCols.map((column) => {
                const canSort = sortable && column.sortable !== false;
                const isSorted = sortConfig.key === column._key;
                const ariaSort = !canSort
                  ? undefined
                  : isSorted
                  ? sortConfig.direction === "asc"
                    ? "ascending"
                    : "descending"
                  : "none";

                return (
                  <th
                    key={column._key}
                    scope="col"
                    aria-sort={ariaSort}
                    className={cn(
                      "h-11 px-4 text-left align-middle text-xs font-medium uppercase tracking-wider text-muted-foreground first:pl-5 last:pr-5",
                      canSort && "select-none transition-colors hover:bg-muted/70 hover:text-foreground"
                    )}
                  >
                    {canSort ? (
                      <button
                        type="button"
                        onClick={() => handleSort(column)}
                        className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-sm uppercase tracking-wider focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/40"
                      >
                        <span>{column._title}</span>
                        {isSorted ? (
                          sortConfig.direction === "asc" ? (
                            <ArrowUp className="h-3.5 w-3.5 text-primary" />
                          ) : (
                            <ArrowDown className="h-3.5 w-3.5 text-primary" />
                          )
                        ) : (
                          <ArrowUpDown className="h-3.5 w-3.5 opacity-40" />
                        )}
                      </button>
                    ) : (
                      <div className="flex items-center gap-1.5 whitespace-nowrap">
                        <span>{column._title}</span>
                      </div>
                    )}
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {paginatedData.length === 0 ? (
              <tr>
                <td
                  colSpan={Math.max(1, normalizedCols.length)}
                  className="px-5 py-10 text-center text-sm text-muted-foreground"
                >
                  {emptyMessage}
                </td>
              </tr>
            ) : (
              paginatedData.map((row, index) => (
                <tr
                  key={row?.id ?? index}
                  className="transition-colors hover:bg-muted/35"
                >
                  {normalizedCols.map((column) => (
                    <td
                      key={column._key}
                      className="px-4 py-3.5 align-middle text-foreground first:pl-5 last:pr-5"
                    >
                      {column.cell
                        ? column.cell({ row: { original: row }, getValue: () => row?.[column._key] })
                        : column.render
                        ? column.render(row?.[column._key], row)
                        : row?.[column._key]}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {totalPages > 1 && (
        <DataTablePagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
        />
      )}
    </div>
  );
}

export function DataTablePagination({ currentPage, totalPages, onPageChange, className, ...props }) {
  const pages = useMemo(() => {
    if (totalPages <= 7) return Array.from({ length: totalPages }, (_, i) => i + 1);
    const result = [1];
    const left = Math.max(2, currentPage - 1);
    const right = Math.min(totalPages - 1, currentPage + 1);
    if (left > 2) result.push("...");
    for (let i = left; i <= right; i++) result.push(i);
    if (right < totalPages - 1) result.push("...");
    result.push(totalPages);
    return result;
  }, [currentPage, totalPages]);

  return (
    <div className={cn("flex flex-wrap items-center justify-between gap-3", className)} {...props}>
      <div className="font-mono text-xs text-muted-foreground">
        Page {currentPage} of {totalPages}
      </div>
      <div className="flex items-center gap-1">
        <button
          type="button"
          onClick={() => onPageChange(Math.max(1, currentPage - 1))}
          disabled={currentPage <= 1}
          className="inline-flex h-8 items-center gap-1 rounded-lg border border-border bg-background px-2.5 text-xs font-medium text-foreground transition-colors hover:bg-muted disabled:pointer-events-none disabled:opacity-40"
        >
          <ChevronLeft className="h-3.5 w-3.5" />
          Previous
        </button>

        {pages.map((page, index) => (
          <button
            key={`${page}-${index}`}
            type="button"
            aria-current={page === currentPage ? "page" : undefined}
            onClick={() => typeof page === "number" && onPageChange(page)}
            disabled={page === "..."}
            className={cn(
              "inline-flex h-8 min-w-[2rem] items-center justify-center rounded-lg px-2 text-xs font-medium transition-colors disabled:pointer-events-none disabled:opacity-50",
              page === currentPage
                ? "border border-primary/35 bg-primary/10 text-primary"
                : "border border-transparent text-muted-foreground hover:border-border hover:bg-muted hover:text-foreground"
            )}
          >
            {page}
          </button>
        ))}

        <button
          type="button"
          onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
          disabled={currentPage >= totalPages}
          className="inline-flex h-8 items-center gap-1 rounded-lg border border-border bg-background px-2.5 text-xs font-medium text-foreground transition-colors hover:bg-muted disabled:pointer-events-none disabled:opacity-40"
        >
          Next
          <ChevronRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}

export { DataTablePagination as Pagination };
export default DataTable;

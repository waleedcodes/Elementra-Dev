import React from "react";
import { cn } from "@/lib/utils";

export function PropsTable({ title, rows = [], className }) {
  return (
    <div className={cn("space-y-2.5", className)}>
      {title && (
        <h3 className="text-sm font-medium text-foreground">{title}</h3>
      )}
      <div className="overflow-x-auto rounded-lg border border-border">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-border bg-muted/50 text-xs font-medium text-muted-foreground">
              <th className="px-4 py-2.5 font-medium">Prop</th>
              <th className="px-4 py-2.5 font-medium">Type</th>
              <th className="px-4 py-2.5 font-medium">Default</th>
              <th className="px-4 py-2.5 font-medium">Description</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border bg-background">
            {rows.map((row) => (
              <tr key={row.prop} className="align-top">
                <td className="px-4 py-3 font-mono text-[13px] font-medium text-foreground whitespace-nowrap">
                  {row.prop}
                </td>
                <td className="px-4 py-3 font-mono text-xs text-muted-foreground">
                  <code className="rounded bg-muted px-1.5 py-0.5 text-foreground/90">
                    {row.type}
                  </code>
                </td>
                <td className="px-4 py-3 font-mono text-xs text-muted-foreground whitespace-nowrap">
                  {row.default ?? "—"}
                </td>
                <td className="px-4 py-3 text-sm text-muted-foreground leading-relaxed">
                  {row.description}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

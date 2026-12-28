"use client";

import React, { useState } from "react";
import { Plus, X } from "lucide-react";
import { cn } from "@/lib/utils";

const defaultColumns = [
  {
    id: "todo",
    title: "To Do",
    tasks: [
      {
        id: "task-1",
        title: "Design system tokens",
        description: "Align spacing, radius, and semantic color scales.",
        priority: "high",
        assignee: "AR",
      },
      {
        id: "task-2",
        title: "Set up auth middleware",
        description: "Add session refresh and protected route guards.",
        priority: "medium",
        assignee: "SK",
      },
    ],
  },
  {
    id: "in-progress",
    title: "In Progress",
    tasks: [
      {
        id: "task-3",
        title: "Kanban drag and drop",
        description: "Support moving tasks smoothly across columns.",
        priority: "urgent",
        assignee: "MP",
      },
    ],
  },
  {
    id: "done",
    title: "Done",
    tasks: [
      {
        id: "task-4",
        title: "Accessibility audit",
        description: "Check focus states and keyboard navigation.",
        priority: "low",
        assignee: "DK",
      },
    ],
  },
];

const PRIORITY_DOTS = {
  low: "bg-muted-foreground/40",
  medium: "bg-amber-500",
  high: "bg-primary",
  urgent: "bg-destructive",
};

/**
 * KanbanBoard — Interactive drag-and-drop task board with column counters,
 * inline task creation, and delete controls.
 * Variants: default | compact | minimal
 */
export const KanbanBoard = React.forwardRef(
  (
    {
      initialColumns = defaultColumns,
      onTaskMove,
      onTaskAdd,
      onTaskDelete,
      variant = "default",
      allowAddNew = true,
      className,
      ...props
    },
    ref
  ) => {
    const [columns, setColumns] = useState(initialColumns);
    const [draggedTaskId, setDraggedTaskId] = useState(null);
    const [sourceColId, setSourceColId] = useState(null);
    const [newTitle, setNewTitle] = useState("");
    const [addingToCol, setAddingToCol] = useState(null);

    const isCompact = variant === "compact";
    const isMinimal = variant === "minimal";

    const handleDragStart = (e, taskId, colId) => {
      setDraggedTaskId(taskId);
      setSourceColId(colId);
      e.dataTransfer.effectAllowed = "move";
    };

    const handleDragOver = (e) => {
      e.preventDefault();
      e.dataTransfer.dropEffect = "move";
    };

    const handleDrop = (e, targetColId) => {
      e.preventDefault();
      if (!draggedTaskId || !sourceColId || sourceColId === targetColId) {
        setDraggedTaskId(null);
        setSourceColId(null);
        return;
      }

      setColumns((prev) => {
        let taskToMove = null;
        const stripped = prev.map((col) => {
          if (col.id !== sourceColId) return col;
          taskToMove = col.tasks.find((t) => t.id === draggedTaskId);
          return { ...col, tasks: col.tasks.filter((t) => t.id !== draggedTaskId) };
        });

        if (!taskToMove) return prev;

        const updated = stripped.map((col) =>
          col.id === targetColId ? { ...col, tasks: [...col.tasks, taskToMove] } : col
        );

        onTaskMove?.({
          task: taskToMove,
          fromColumn: sourceColId,
          toColumn: targetColId,
        });
        return updated;
      });

      setDraggedTaskId(null);
      setSourceColId(null);
    };

    const handleCreateTask = (colId) => {
      const title = newTitle.trim();
      if (!title) return;

      const task = {
        id: `task-${Date.now()}`,
        title,
        priority: "medium",
        assignee: "YOU",
      };

      setColumns((prev) =>
        prev.map((col) =>
          col.id === colId ? { ...col, tasks: [...col.tasks, task] } : col
        )
      );
      onTaskAdd?.(task, colId);
      setNewTitle("");
      setAddingToCol(null);
    };

    const handleDeleteTask = (taskId, colId) => {
      setColumns((prev) =>
        prev.map((col) =>
          col.id === colId
            ? { ...col, tasks: col.tasks.filter((t) => t.id !== taskId) }
            : col
        )
      );
      onTaskDelete?.(taskId, colId);
    };

    return (
      <div
        ref={ref}
        className={cn(
          "w-full overflow-x-auto",
          !isMinimal && "rounded-lg border border-border bg-muted/20 p-3",
          className
        )}
        {...props}
      >
        <div className="flex min-w-[660px] items-start gap-3">
          {columns.map((col) => (
            <div
              key={col.id}
              onDragOver={handleDragOver}
              onDrop={(e) => handleDrop(e, col.id)}
              className={cn(
                "flex min-w-[210px] flex-1 flex-col rounded-lg border border-border bg-background",
                isMinimal && "bg-muted/15"
              )}
            >
              <div
                className={cn(
                  "flex items-center justify-between border-b border-border",
                  isCompact ? "px-2.5 py-2" : "px-3 py-2.5"
                )}
              >
                <div className="flex items-center gap-2">
                  <h4 className="text-xs font-medium text-foreground">{col.title}</h4>
                  <span className="rounded border border-border bg-muted/50 px-1.5 py-0 font-mono text-[10px] text-muted-foreground">
                    {col.tasks.length}
                  </span>
                </div>
                {allowAddNew && (
                  <button
                    type="button"
                    aria-label={`Add task to ${col.title}`}
                    onClick={() => setAddingToCol(addingToCol === col.id ? null : col.id)}
                    className="inline-flex h-6 w-6 items-center justify-center rounded text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>

              {addingToCol === col.id && (
                <div className="space-y-2 border-b border-border bg-muted/25 p-2.5">
                  <input
                    type="text"
                    placeholder="Task title..."
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleCreateTask(col.id)}
                    autoFocus
                    className="h-8 w-full rounded-md border border-border bg-background px-2.5 text-xs text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-ring"
                  />
                  <div className="flex justify-end gap-1.5">
                    <button
                      type="button"
                      onClick={() => setAddingToCol(null)}
                      className="h-7 rounded px-2 text-[11px] text-muted-foreground hover:text-foreground"
                    >
                      Cancel
                    </button>
                    <button
                      type="button"
                      onClick={() => handleCreateTask(col.id)}
                      className="h-7 rounded bg-foreground px-2.5 text-[11px] font-medium text-background hover:opacity-90"
                    >
                      Add
                    </button>
                  </div>
                </div>
              )}

              <div
                className={cn(
                  "flex min-h-[120px] flex-1 flex-col gap-2",
                  isCompact ? "p-2" : "p-2.5"
                )}
              >
                {col.tasks.map((task) => (
                  <div
                    key={task.id}
                    draggable
                    onDragStart={(e) => handleDragStart(e, task.id, col.id)}
                    className={cn(
                      "group cursor-grab rounded-md border border-border bg-card transition-colors hover:bg-muted/40 active:cursor-grabbing",
                      isCompact ? "space-y-1 p-2" : "space-y-1.5 p-2.5",
                      draggedTaskId === task.id && "border-dashed opacity-45"
                    )}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <h5 className="text-xs font-medium leading-4 text-foreground">
                        {task.title}
                      </h5>
                      <button
                        type="button"
                        aria-label={`Delete ${task.title}`}
                        onClick={() => handleDeleteTask(task.id, col.id)}
                        className="shrink-0 text-muted-foreground opacity-0 transition-opacity hover:text-destructive group-hover:opacity-100"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </div>

                    {!isCompact && task.description && (
                      <p className="line-clamp-2 text-[11px] leading-4 text-muted-foreground">
                        {task.description}
                      </p>
                    )}

                    <div className="flex items-center justify-between pt-0.5 text-[10px] text-muted-foreground">
                      <span className="inline-flex items-center gap-1.5 font-mono capitalize">
                        <span
                          className={cn(
                            "h-1.5 w-1.5 rounded-full",
                            PRIORITY_DOTS[task.priority] || PRIORITY_DOTS.medium
                          )}
                        />
                        {task.priority || "medium"}
                      </span>
                      {task.assignee && (
                        <span className="rounded border border-border bg-muted px-1 py-0 font-mono text-[9px] font-medium text-foreground">
                          {task.assignee}
                        </span>
                      )}
                    </div>
                  </div>
                ))}

                {col.tasks.length === 0 && (
                  <div className="flex min-h-[72px] flex-1 items-center justify-center rounded-md border border-dashed border-border text-[11px] text-muted-foreground">
                    Drop task here
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }
);

KanbanBoard.displayName = "KanbanBoard";

export default KanbanBoard;

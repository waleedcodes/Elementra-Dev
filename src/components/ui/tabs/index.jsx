"use client";
import React, { useState, createContext, useContext } from "react";
import { cn } from "@/lib/utils";

const TabsContext = createContext({
  activeTab: "",
  setActiveTab: () => {},
  variant: "default",
});

export const Tabs = React.forwardRef(
  (
    {
      defaultValue = "",
      value,
      onValueChange,
      variant = "default",
      children,
      className,
      ...props
    },
    ref
  ) => {
    const isControlled = value !== undefined;
    const [internalTab, setInternalTab] = useState(defaultValue);
    const activeTab = isControlled ? value : internalTab;

    const setActiveTab = (next) => {
      if (!isControlled) setInternalTab(next);
      onValueChange?.(next);
    };

    return (
      <TabsContext.Provider value={{ activeTab, setActiveTab, variant }}>
        <div ref={ref} className={cn("w-full", className)} {...props}>
          {children}
        </div>
      </TabsContext.Provider>
    );
  }
);

export const TabsList = React.forwardRef(
  ({ className, variant: variantProp, children, ...props }, ref) => {
    const { variant: ctxVariant } = useContext(TabsContext);
    const variant = variantProp || ctxVariant || "default";

    const listVariants = {
      default:
        "inline-flex h-10 items-center gap-1 rounded-lg border border-border/60 bg-muted/70 p-1 text-muted-foreground",
      underline:
        "flex items-center gap-4 border-b border-border bg-transparent p-0 text-muted-foreground",
      pills:
        "inline-flex items-center gap-1.5 bg-transparent p-0 text-muted-foreground",
    };

    return (
      <div
        ref={ref}
        role="tablist"
        className={cn(listVariants[variant] || listVariants.default, className)}
        {...props}
      >
        {children}
      </div>
    );
  }
);

export const TabsTrigger = React.forwardRef(
  ({ value, className, variant: variantProp, children, ...props }, ref) => {
    const { activeTab, setActiveTab, variant: ctxVariant } =
      useContext(TabsContext);
    const isActive = activeTab === value;
    const variant = variantProp || ctxVariant || "default";

    const triggerVariants = {
      default: isActive
        ? "rounded-md bg-background text-foreground shadow-sm ring-1 ring-border/60"
        : "rounded-md text-muted-foreground hover:text-foreground",
      underline: isActive
        ? "relative border-b-2 border-primary pb-2.5 pt-1 text-foreground -mb-px"
        : "border-b-2 border-transparent pb-2.5 pt-1 text-muted-foreground hover:text-foreground -mb-px",
      pills: isActive
        ? "rounded-full border border-primary/30 bg-primary/10 px-3.5 py-1.5 text-primary"
        : "rounded-full border border-transparent px-3.5 py-1.5 text-muted-foreground hover:bg-muted hover:text-foreground",
    };

    const handleKeyDown = (e) => {
      if (!["ArrowRight", "ArrowLeft", "Home", "End"].includes(e.key)) {
        props.onKeyDown?.(e);
        return;
      }
      const list = e.currentTarget.closest('[role="tablist"]');
      if (!list) return;
      const triggers = Array.from(
        list.querySelectorAll('[role="tab"]:not([disabled])')
      );
      if (triggers.length === 0) return;
      const idx = triggers.indexOf(e.currentTarget);
      if (idx === -1) return;
      let nextIdx = idx;
      if (e.key === "ArrowRight") nextIdx = (idx + 1) % triggers.length;
      else if (e.key === "ArrowLeft") nextIdx = (idx - 1 + triggers.length) % triggers.length;
      else if (e.key === "Home") nextIdx = 0;
      else if (e.key === "End") nextIdx = triggers.length - 1;
      e.preventDefault();
      triggers[nextIdx]?.focus();
      triggers[nextIdx]?.click();
      props.onKeyDown?.(e);
    };

    return (
      <button
        ref={ref}
        type="button"
        role="tab"
        aria-selected={isActive}
        tabIndex={isActive ? 0 : -1}
        data-state={isActive ? "active" : "inactive"}
        className={cn(
          "inline-flex items-center justify-center whitespace-nowrap px-3 py-1.5 text-sm font-medium transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/40",
          triggerVariants[variant] || triggerVariants.default,
          className
        )}
        onClick={() => setActiveTab(value)}
        onKeyDown={handleKeyDown}
        {...props}
      >
        {children}
      </button>
    );
  }
);

export const TabsContent = React.forwardRef(
  ({ value, className, children, ...props }, ref) => {
    const { activeTab } = useContext(TabsContext);
    if (activeTab !== value) return null;

    return (
      <div
        ref={ref}
        role="tabpanel"
        data-state="active"
        className={cn(
          "mt-3 animate-in fade-in-0 duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/40",
          className
        )}
        {...props}
      >
        {children}
      </div>
    );
  }
);

Tabs.displayName = "Tabs";
TabsList.displayName = "TabsList";
TabsTrigger.displayName = "TabsTrigger";
TabsContent.displayName = "TabsContent";

export { TabsContext };
export default Tabs;

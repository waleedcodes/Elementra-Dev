"use client";
import React, { useState } from "react";
import { PanelLeftClose, PanelLeftOpen } from "lucide-react";
import { cn } from "@/lib/utils";

const SidebarContext = React.createContext(null);

export function useSidebar() {
  const context = React.useContext(SidebarContext);
  if (!context) throw new Error("Sidebar components must be used within <Sidebar>");
  return context;
}

export function Sidebar({
  variant = "default",
  side = "left",
  collapsible = false,
  collapsed,
  defaultCollapsed = false,
  onCollapsedChange,
  width = "16rem",
  collapsedWidth = "4rem",
  className,
  children,
  ...props
}) {
  const [internalCollapsed, setInternalCollapsed] = useState(defaultCollapsed);
  const isControlled = collapsed !== undefined;
  const isCollapsed = isControlled ? collapsed : internalCollapsed;

  const setIsCollapsed = (value) => {
    if (!isControlled) setInternalCollapsed(value);
    onCollapsedChange?.(value);
  };

  const variantClasses = {
    default: "border-border bg-card",
    floating: "rounded-xl border border-border bg-card/95 shadow-lg backdrop-blur-sm",
    bordered: "border-border bg-card",
  };

  const sideClasses = {
    left: variant === "floating" ? "left-3 top-3 h-[calc(100vh-1.5rem)]" : "left-0 top-0 h-screen border-r",
    right: variant === "floating" ? "right-3 top-3 h-[calc(100vh-1.5rem)]" : "right-0 top-0 h-screen border-l",
  };

  return (
    <SidebarContext.Provider value={{ isCollapsed, setIsCollapsed, collapsible, width, collapsedWidth }}>
      <aside
        data-state={isCollapsed ? "collapsed" : "expanded"}
        className={cn(
          "fixed z-40 transition-[width] duration-200 ease-out",
          sideClasses[side] || sideClasses.left,
          variantClasses[variant] || variantClasses.default,
          className
        )}
        style={{ width: isCollapsed ? collapsedWidth : width }}
        {...props}
      >
        <div className="flex h-full flex-col">{children}</div>
      </aside>
    </SidebarContext.Provider>
  );
}

export function SidebarHeader({ className, children, ...props }) {
  return (
    <div className={cn("flex items-center justify-between border-b border-border p-3.5", className)} {...props}>
      {children}
    </div>
  );
}

export function SidebarContent({ className, children, ...props }) {
  return <div className={cn("flex-1 overflow-y-auto p-3", className)} {...props}>{children}</div>;
}

export function SidebarFooter({ className, children, ...props }) {
  return <div className={cn("border-t border-border p-3.5", className)} {...props}>{children}</div>;
}

export function SidebarBrand({ className, children, ...props }) {
  return <div className={cn("flex items-center gap-2 overflow-hidden", className)} {...props}>{children}</div>;
}

export function SidebarToggle({ className, children, ...props }) {
  const { isCollapsed, setIsCollapsed, collapsible } = useSidebar();
  if (!collapsible) return null;

  return (
    <button
      type="button"
      aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
      aria-expanded={!isCollapsed}
      onClick={() => setIsCollapsed(!isCollapsed)}
      className={cn(
        "inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/40",
        className
      )}
      {...props}
    >
      {children || (
        isCollapsed ? <PanelLeftOpen className="h-4 w-4" /> : <PanelLeftClose className="h-4 w-4" />
      )}
    </button>
  );
}

export function SidebarMenu({ className, children, ...props }) {
  return <nav className={cn("space-y-0.5", className)} {...props}>{children}</nav>;
}

export function SidebarMenuItem({ active = false, className, children, ...props }) {
  const { isCollapsed } = useSidebar();
  return (
    <div
      data-active={active || undefined}
      className={cn(
        "flex cursor-pointer items-center rounded-lg px-2.5 py-2 text-sm font-medium transition-colors",
        active ? "bg-muted text-foreground" : "text-muted-foreground hover:bg-muted/60 hover:text-foreground",
        isCollapsed && "justify-center px-2",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export function SidebarMenuItemIcon({ className, children, ...props }) {
  const { isCollapsed } = useSidebar();
  return <div className={cn("shrink-0", !isCollapsed && "mr-2.5", className)} {...props}>{children}</div>;
}

export function SidebarMenuItemText({ className, children, ...props }) {
  const { isCollapsed } = useSidebar();
  if (isCollapsed) return null;
  return <span className={cn("truncate", className)} {...props}>{children}</span>;
}

export default Sidebar;

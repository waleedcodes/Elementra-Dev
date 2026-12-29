"use client";
import React, { useState, useRef, useEffect } from "react";
import { cn } from "@/lib/utils";

const MenubarContext = React.createContext({});

export function Menubar({ className, children, ...props }) {
  const [activeMenu, setActiveMenu] = useState(null);
  const menubarRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menubarRef.current && !menubarRef.current.contains(e.target)) {
        setActiveMenu(null);
      }
    };
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setActiveMenu(null);
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <MenubarContext.Provider value={{ activeMenu, setActiveMenu }}>
      <div
        ref={menubarRef}
        role="menubar"
        className={cn(
          "inline-flex h-10 select-none items-center gap-0.5 rounded-lg border border-border bg-card p-1 shadow-xs",
          className
        )}
        {...props}
      >
        {children}
      </div>
    </MenubarContext.Provider>
  );
}

export function MenubarMenu({ value, children }) {
  return (
    <div className="relative inline-block text-left">
      {React.Children.map(children, (child) => {
        if (React.isValidElement(child)) {
          return React.cloneElement(child, { menuValue: value });
        }
        return child;
      })}
    </div>
  );
}

export function MenubarTrigger({ menuValue, className, children, ...props }) {
  const { activeMenu, setActiveMenu } = React.useContext(MenubarContext);
  const isOpen = activeMenu === menuValue;

  return (
    <button
      type="button"
      role="menuitem"
      aria-haspopup="menu"
      aria-expanded={isOpen}
      onClick={() => setActiveMenu(isOpen ? null : menuValue)}
      onMouseEnter={() => activeMenu && setActiveMenu(menuValue)}
      className={cn(
        "flex items-center rounded-md px-3 py-1.5 text-sm font-medium outline-none transition-colors",
        "focus-visible:ring-2 focus-visible:ring-ring/40",
        isOpen
          ? "bg-muted text-foreground"
          : "text-muted-foreground hover:bg-muted/70 hover:text-foreground",
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}

export function MenubarContent({ menuValue, className, children, ...props }) {
  const { activeMenu, setActiveMenu } = React.useContext(MenubarContext);
  if (activeMenu !== menuValue) return null;

  return (
    <div
      role="menu"
      className={cn(
        "absolute left-0 top-full z-50 mt-1.5 min-w-[12rem] overflow-hidden rounded-lg border border-border bg-popover p-1 text-popover-foreground shadow-lg animate-in fade-in-0 zoom-in-95 duration-150",
        className
      )}
      {...props}
    >
      {React.Children.map(children, (child) => {
        if (React.isValidElement(child)) {
          return React.cloneElement(child, {
            onClose: () => setActiveMenu(null),
          });
        }
        return child;
      })}
    </div>
  );
}

export function MenubarItem({ onClose, disabled, className, children, onClick, ...props }) {
  return (
    <button
      type="button"
      role="menuitem"
      disabled={disabled}
      onClick={(e) => {
        if (disabled) return;
        onClick?.(e);
        onClose?.();
      }}
      className={cn(
        "relative flex w-full cursor-pointer select-none items-center justify-between rounded-md px-2.5 py-1.5 text-sm text-foreground outline-none transition-colors",
        "hover:bg-muted focus-visible:bg-muted",
        "disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}

export function MenubarSeparator({ className, ...props }) {
  return <div className={cn("-mx-1 my-1 h-px bg-border", className)} {...props} />;
}

export function MenubarShortcut({ className, children, ...props }) {
  return (
    <span
      className={cn("ml-auto font-mono text-[11px] tracking-wider text-muted-foreground", className)}
      {...props}
    >
      {children}
    </span>
  );
}

export default Menubar;

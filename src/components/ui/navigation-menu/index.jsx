"use client";
import React, { useState, useRef, useEffect } from "react";
import { cn } from "@/lib/utils";

const NavigationMenuContext = React.createContext(null);

export function NavigationMenu({
  variant = "default",
  orientation = "horizontal",
  className,
  children,
  ...props
}) {
  const [activeItem, setActiveItem] = useState(null);
  const navRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setActiveItem(null);
      }
    };
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setActiveItem(null);
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <NavigationMenuContext.Provider
      value={{ activeItem, setActiveItem, variant, orientation }}
    >
      <nav
        ref={navRef}
        className={cn(
          "relative flex items-center",
          orientation === "vertical" && "flex-col items-start gap-1",
          orientation === "horizontal" && "gap-1",
          className
        )}
        {...props}
      >
        {children}
      </nav>
    </NavigationMenuContext.Provider>
  );
}

export function useNavigationMenu() {
  const context = React.useContext(NavigationMenuContext);
  if (!context) {
    throw new Error("NavigationMenu components must be used within <NavigationMenu>");
  }
  return context;
}

export function NavigationMenuList({ className, children, ...props }) {
  const { orientation } = useNavigationMenu();

  return (
    <ul
      className={cn(
        "flex list-none",
        orientation === "vertical" ? "flex-col gap-1" : "flex-row items-center gap-1",
        className
      )}
      {...props}
    >
      {children}
    </ul>
  );
}

export function NavigationMenuItem({ value, className, children, ...props }) {
  const { activeItem, setActiveItem, variant } = useNavigationMenu();
  const isActive = activeItem === value;

  const variantClasses = {
    default: cn(
      "relative cursor-pointer rounded-md px-3 py-1.5 text-sm font-medium transition-colors",
      "hover:bg-muted/70 hover:text-foreground",
      isActive ? "bg-muted text-foreground" : "text-muted-foreground"
    ),
    underline: cn(
      "relative cursor-pointer px-3 py-2 text-sm font-medium transition-colors",
      "after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-full after:bg-primary after:transition-transform after:duration-200",
      "hover:text-foreground",
      isActive ? "text-foreground after:scale-x-100" : "text-muted-foreground after:scale-x-0"
    ),
    pills: cn(
      "relative cursor-pointer rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors",
      isActive
        ? "border-primary/30 bg-primary/10 text-primary"
        : "border-transparent text-muted-foreground hover:bg-muted hover:text-foreground"
    ),
    tabs: cn(
      "relative cursor-pointer border-b-2 px-4 py-2 text-sm font-medium transition-colors",
      isActive
        ? "border-primary text-foreground"
        : "border-transparent text-muted-foreground hover:border-border hover:text-foreground"
    ),
  };

  return (
    <li
      data-state={isActive ? "active" : "inactive"}
      className={cn(variantClasses[variant] || variantClasses.default, className)}
      onClick={() => setActiveItem(isActive ? null : value)}
      {...props}
    >
      {children}
    </li>
  );
}

export function NavigationMenuTrigger({ asChild, children, className, ...props }) {
  if (asChild && React.isValidElement(children)) {
    return React.cloneElement(children, {
      className: cn(children.props?.className, className),
      ...props,
    });
  }

  return (
    <button
      type="button"
      className={cn(
        "inline-flex items-center justify-center rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/40",
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}

export function NavigationMenuContent({ className, children, ...props }) {
  return (
    <div
      className={cn(
        "absolute left-0 top-full z-50 mt-1.5 min-w-[14rem] rounded-lg border border-border bg-popover p-1.5 text-popover-foreground shadow-lg animate-in fade-in-0 zoom-in-95 duration-150",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export function NavigationMenuLink({ href, className, children, ...props }) {
  return (
    <a
      href={href}
      className={cn(
        "block rounded-md px-2.5 py-1.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/40",
        className
      )}
      {...props}
    >
      {children}
    </a>
  );
}

export default NavigationMenu;

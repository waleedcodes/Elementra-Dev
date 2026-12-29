import React from "react";
import { ChevronRight, MoreHorizontal } from "lucide-react";
import { cn } from "@/lib/utils";

export function Breadcrumb({ separator, className, children, ...props }) {
  const items = React.Children.toArray(children);
  const sep = separator ?? <ChevronRight className="h-3.5 w-3.5 text-muted-foreground/60" />;

  return (
    <nav
      aria-label="Breadcrumb"
      className={cn(
        "flex flex-wrap items-center gap-1.5 text-sm text-muted-foreground",
        className
      )}
      {...props}
    >
      {items.map((child, index) => {
        if (!React.isValidElement(child)) return child;
        const isLast = index === items.length - 1;
        return (
          <React.Fragment key={index}>
            {React.cloneElement(child, { isLast })}
            {!isLast && (
              <span className="inline-flex items-center" aria-hidden="true">
                {sep}
              </span>
            )}
          </React.Fragment>
        );
      })}
    </nav>
  );
}

export function BreadcrumbItem({ isLast, className, children, ...props }) {
  return (
    <div
      className={cn(
        "inline-flex items-center gap-1.5",
        isLast ? "font-medium text-foreground" : "transition-colors hover:text-foreground",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export function BreadcrumbLink({
  href,
  isLast,
  className,
  children,
  ...props
}) {
  if (isLast) {
    return (
      <span
        className={cn("font-medium text-foreground", className)}
        aria-current="page"
        {...props}
      >
        {children}
      </span>
    );
  }

  return (
    <a
      href={href}
      className={cn(
        "transition-colors hover:text-foreground focus-visible:outline-none focus-visible:underline",
        className
      )}
      {...props}
    >
      {children}
    </a>
  );
}

export function BreadcrumbSeparator({ children, className, ...props }) {
  return (
    <span
      className={cn("inline-flex items-center text-muted-foreground/60", className)}
      aria-hidden="true"
      {...props}
    >
      {children ?? <ChevronRight className="h-3.5 w-3.5" />}
    </span>
  );
}

export function BreadcrumbEllipsis({ className, ...props }) {
  return (
    <span
      className={cn(
        "inline-flex h-6 w-6 items-center justify-center rounded-md text-muted-foreground",
        className
      )}
      aria-hidden="true"
      {...props}
    >
      <MoreHorizontal className="h-4 w-4" />
    </span>
  );
}

export default Breadcrumb;

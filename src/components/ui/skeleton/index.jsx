import React from "react";
import { cn } from "@/lib/utils";

export function Skeleton({
  className,
  variant = "default",
  size = "md",
  width,
  height,
  animate = true,
  ...props
}) {
  const sizeClasses = {
    sm: "h-4",
    md: "h-5",
    lg: "h-7",
    xl: "h-10",
  };

  const variantClasses = {
    default: "rounded-md",
    rounded: "rounded-lg",
    circular: "rounded-full",
  };

  const style = {
    ...(width !== undefined && { width: typeof width === "number" ? `${width}px` : width }),
    ...(height !== undefined && { height: typeof height === "number" ? `${height}px` : height }),
  };

  return (
    <div
      aria-hidden="true"
      className={cn(
        "bg-muted/80",
        variantClasses[variant] || variantClasses.default,
        !width && !height && (sizeClasses[size] || sizeClasses.md),
        animate && "animate-pulse",
        className
      )}
      style={style}
      {...props}
    />
  );
}

export function SkeletonCard({ className, ...props }) {
  return (
    <div
      className={cn(
        "space-y-3 rounded-xl border border-border bg-card p-5",
        className
      )}
      {...props}
    >
      <Skeleton className="h-4 w-2/3" />
      <Skeleton className="h-3.5 w-1/2" />
      <Skeleton variant="rounded" className="h-24 w-full" />
      <div className="flex gap-2 pt-1">
        <Skeleton variant="rounded" className="h-8 w-20" />
        <Skeleton variant="rounded" className="h-8 w-20" />
      </div>
    </div>
  );
}

export function SkeletonAvatar({ size = "md", className, ...props }) {
  const sizeClasses = {
    sm: "h-8 w-8",
    md: "h-10 w-10",
    lg: "h-12 w-12",
    xl: "h-16 w-16",
  };

  return (
    <Skeleton
      variant="circular"
      className={cn(sizeClasses[size] || sizeClasses.md, className)}
      {...props}
    />
  );
}

export function SkeletonText({ lines = 3, className, ...props }) {
  return (
    <div className={cn("space-y-2", className)} {...props}>
      {Array.from({ length: lines }).map((_, i) => (
        <Skeleton
          key={i}
          className={cn("h-3.5", i === lines - 1 ? "w-2/3" : "w-full")}
        />
      ))}
    </div>
  );
}

export function SkeletonTable({ rows = 5, columns = 4, className, ...props }) {
  return (
    <div
      className={cn(
        "space-y-3 rounded-xl border border-border bg-card p-4",
        className
      )}
      {...props}
    >
      <div className="flex gap-4 border-b border-border pb-3">
        {Array.from({ length: columns }).map((_, i) => (
          <Skeleton key={i} className="h-3.5 flex-1" />
        ))}
      </div>
      {Array.from({ length: rows }).map((_, rowIndex) => (
        <div key={rowIndex} className="flex gap-4">
          {Array.from({ length: columns }).map((_, colIndex) => (
            <Skeleton key={colIndex} className="h-3.5 flex-1 bg-muted/60" />
          ))}
        </div>
      ))}
    </div>
  );
}

export function SkeletonButton({ size = "md", className, ...props }) {
  const sizeClasses = {
    sm: "h-8 w-16",
    md: "h-9 w-20",
    lg: "h-10 w-24",
  };

  return (
    <Skeleton
      variant="rounded"
      className={cn(sizeClasses[size] || sizeClasses.md, className)}
      {...props}
    />
  );
}

export default Skeleton;

"use client";
import React, { useState } from "react";
import { cn } from "@/lib/utils";

export function Avatar({
  src,
  alt,
  fallback,
  size = "md",
  shape = "circle",
  status,
  statusPosition = "bottom-right",
  className,
  ...props
}) {
  const [imageError, setImageError] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  const sizeClasses = {
    xs: "h-6 w-6 text-[10px]",
    sm: "h-8 w-8 text-xs",
    md: "h-10 w-10 text-sm",
    lg: "h-12 w-12 text-base",
    xl: "h-16 w-16 text-lg",
  };

  const statusSizeClasses = {
    xs: "h-1.5 w-1.5",
    sm: "h-2 w-2",
    md: "h-2.5 w-2.5",
    lg: "h-3 w-3",
    xl: "h-3.5 w-3.5",
  };

  const statusColorClasses = {
    online: "bg-emerald-500",
    offline: "bg-muted-foreground",
    away: "bg-amber-500",
    busy: "bg-destructive",
  };

  const statusPositionClasses = {
    "top-right": "top-0 right-0",
    "top-left": "top-0 left-0",
    "bottom-right": "bottom-0 right-0",
    "bottom-left": "bottom-0 left-0",
  };

  const getInitials = (name) => {
    if (!name) return "?";
    return name
      .split(" ")
      .map((word) => word.charAt(0))
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  const displayFallback = fallback || getInitials(alt) || "?";

  return (
    <div className={cn("relative inline-flex shrink-0", className)} {...props}>
      <div
        className={cn(
          "relative flex items-center justify-center overflow-hidden bg-muted font-medium text-muted-foreground ring-1 ring-border",
          sizeClasses[size] || sizeClasses.md,
          shape === "circle" ? "rounded-full" : "rounded-lg"
        )}
      >
        {src && !imageError ? (
          <img
            src={src}
            alt={alt}
            className={cn(
              "h-full w-full object-cover transition-opacity duration-200",
              !imageLoaded && "opacity-0"
            )}
            onLoad={() => setImageLoaded(true)}
            onError={() => setImageError(true)}
          />
        ) : (
          <span className="select-none">{displayFallback}</span>
        )}
      </div>

      {status && (
        <span
          className={cn(
            "absolute rounded-full ring-2 ring-background",
            statusSizeClasses[size] || statusSizeClasses.md,
            statusColorClasses[status] || statusColorClasses.offline,
            statusPositionClasses[statusPosition] ||
              statusPositionClasses["bottom-right"]
          )}
          aria-label={`Status: ${status}`}
        />
      )}
    </div>
  );
}

export function AvatarGroup({
  children,
  max = 3,
  size = "md",
  className,
  ...props
}) {
  const avatars = React.Children.toArray(children);
  const visibleAvatars = avatars.slice(0, max);
  const remainingCount = avatars.length - max;

  const spacingClasses = {
    xs: "-space-x-1.5",
    sm: "-space-x-2",
    md: "-space-x-2.5",
    lg: "-space-x-3",
    xl: "-space-x-3.5",
  };

  const counterSize = {
    xs: "h-6 w-6 text-[10px]",
    sm: "h-8 w-8 text-xs",
    md: "h-10 w-10 text-xs",
    lg: "h-12 w-12 text-sm",
    xl: "h-16 w-16 text-base",
  };

  return (
    <div
      className={cn(
        "flex items-center",
        spacingClasses[size] || spacingClasses.md,
        className
      )}
      {...props}
    >
      {visibleAvatars.map((avatar, index) => (
        <div key={index} className="rounded-full ring-2 ring-background">
          {React.isValidElement(avatar)
            ? React.cloneElement(avatar, { size })
            : avatar}
        </div>
      ))}
      {remainingCount > 0 && (
        <div
          className={cn(
            "flex items-center justify-center rounded-full border border-border bg-muted font-mono font-medium text-muted-foreground ring-2 ring-background",
            counterSize[size] || counterSize.md
          )}
        >
          +{remainingCount}
        </div>
      )}
    </div>
  );
}

export default Avatar;

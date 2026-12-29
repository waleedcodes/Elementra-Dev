"use client";
import React, { useState, useEffect } from "react";
import { cn } from "@/lib/utils";

const Alert = React.forwardRef(
  (
    { className, variant = "default", animation = "none", children, ...props },
    ref
  ) => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
      setIsVisible(true);
    }, []);

    const variants = {
      default:
        "border-border bg-card text-card-foreground",
      destructive:
        "border-destructive/35 bg-destructive/8 text-destructive dark:bg-destructive/12 dark:text-red-300 [&>svg]:text-destructive",
      warning:
        "border-amber-500/35 bg-amber-500/10 text-amber-900 dark:text-amber-200 [&>svg]:text-amber-500",
      info:
        "border-sky-500/35 bg-sky-500/10 text-sky-900 dark:text-sky-200 [&>svg]:text-sky-500",
      success:
        "border-emerald-500/35 bg-emerald-500/10 text-emerald-900 dark:text-emerald-200 [&>svg]:text-emerald-500",
    };

    const animations = {
      none: "",
      fade: "animate-in fade-in duration-300",
      shake: "animate-in fade-in duration-200",
      bounce: "animate-in zoom-in-95 duration-200",
      slideUp: "animate-in slide-in-from-bottom-2 fade-in duration-300",
    };

    return (
      <div
        ref={ref}
        role="alert"
        className={cn(
          "relative w-full rounded-xl border p-4 text-sm transition-all duration-200",
          "[&>svg~*]:pl-7 [&>svg+div]:translate-y-[-2px] [&>svg]:absolute [&>svg]:left-4 [&>svg]:top-4",
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-1.5",
          variants[variant] || variants.default,
          animations[animation] || "",
          className
        )}
        {...props}
      >
        {children}
      </div>
    );
  }
);

const AlertTitle = React.forwardRef(
  ({ className, children, ...props }, ref) => (
    <h5
      ref={ref}
      className={cn(
        "mb-1 font-medium leading-none tracking-tight text-foreground",
        className
      )}
      {...props}
    >
      {children}
    </h5>
  )
);

const AlertDescription = React.forwardRef(
  ({ className, children, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        "text-sm text-muted-foreground [&_p]:leading-relaxed",
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
);

Alert.displayName = "Alert";
AlertTitle.displayName = "AlertTitle";
AlertDescription.displayName = "AlertDescription";

export { Alert, AlertTitle, AlertDescription };
export default Alert;

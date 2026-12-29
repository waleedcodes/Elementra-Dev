import React from "react";
import { cn } from "@/lib/utils";

const cardVariants = {
  default:
    "rounded-xl border border-border bg-card text-card-foreground shadow-xs transition-colors",
  flat:
    "rounded-xl bg-muted/60 text-foreground transition-colors hover:bg-muted",
  elevated:
    "rounded-xl border border-border/80 bg-card text-card-foreground shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl",
  outlined:
    "rounded-xl border border-border bg-transparent text-card-foreground transition-colors hover:border-foreground/25",
  gradient:
    "rounded-xl border border-primary/20 bg-gradient-to-br from-primary/10 via-card to-card text-card-foreground shadow-sm transition-all hover:border-primary/35",
  glass:
    "relative rounded-xl border border-border/60 bg-card/70 text-card-foreground shadow-lg backdrop-blur-md transition-all hover:bg-card/85",
  neon:
    "rounded-xl border border-primary/40 bg-card text-card-foreground shadow-[0_0_24px_hsl(var(--primary)/0.16)] transition-shadow hover:shadow-[0_0_32px_hsl(var(--primary)/0.28)]",
  interactive:
    "cursor-pointer rounded-xl border border-border bg-card text-card-foreground shadow-xs transition-all duration-200 hover:border-foreground/20 hover:bg-muted/30 hover:shadow-md",
  minimal:
    "rounded-xl bg-muted/40 p-6 text-foreground transition-colors hover:bg-muted/70",
  floating:
    "rounded-xl border border-border/70 bg-card text-card-foreground shadow-xl transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl",
  ecommerce:
    "overflow-hidden rounded-xl border border-border bg-card text-card-foreground shadow-sm transition-all hover:shadow-lg",
  login:
    "rounded-xl border border-border bg-card text-card-foreground shadow-lg",
  register:
    "rounded-xl border border-primary/20 bg-gradient-to-tr from-primary/5 via-card to-card text-card-foreground shadow-lg",
  dashboard:
    "rounded-xl border border-border border-l-2 border-l-primary bg-card text-card-foreground shadow-xs transition-colors hover:border-border/80",
  testimonial:
    "rounded-xl border border-border/70 bg-muted/40 p-6 text-foreground transition-colors hover:bg-muted/60",
  pricing:
    "rounded-xl border border-border border-t-2 border-t-primary bg-card text-card-foreground shadow-sm transition-all hover:shadow-lg",
};

const Card = React.forwardRef(
  (
    {
      className,
      variant = "default",
      isLoading,
      isHoverable = false,
      isClickable = false,
      ...props
    },
    ref
  ) => {
    return (
      <div
        ref={ref}
        className={cn(
          cardVariants[variant] || cardVariants.default,
          isHoverable && "transition-transform duration-200 hover:scale-[1.01]",
          isClickable && "cursor-pointer active:scale-[0.99]",
          isLoading && "animate-pulse",
          className
        )}
        {...props}
      />
    );
  }
);
Card.displayName = "Card";

const cardHeaderVariants = {
  default: "flex flex-col space-y-1.5 p-6",
  centered: "flex flex-col items-center space-y-1.5 p-6 text-center",
  bordered: "flex flex-col space-y-1.5 border-b border-border p-6",
  gradient:
    "flex flex-col space-y-1.5 rounded-t-xl bg-gradient-to-r from-primary/10 to-transparent p-6",
  compact: "flex flex-col space-y-1 p-4",
  ecommerce: "flex items-center justify-between border-b border-border bg-muted/40 p-4",
  login: "flex flex-col items-center space-y-2 border-b border-border/60 bg-muted/30 p-6",
  dashboard: "flex items-center justify-between border-b border-border bg-muted/30 p-4",
};

const CardHeader = React.forwardRef(
  ({ className, variant = "default", ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          cardHeaderVariants[variant] || cardHeaderVariants.default,
          className
        )}
        {...props}
      />
    );
  }
);
CardHeader.displayName = "CardHeader";

const cardTitleVariants = {
  default: "text-lg font-semibold leading-none tracking-tight text-foreground",
  gradient:
    "bg-gradient-to-r from-primary to-foreground bg-clip-text text-lg font-semibold leading-none tracking-tight text-transparent",
  underlined:
    "border-b border-primary pb-2 text-lg font-semibold leading-none tracking-tight text-foreground",
  highlighted:
    "inline-block rounded-md bg-primary/10 px-2 py-1 text-lg font-semibold leading-none tracking-tight text-primary",
  animated:
    "text-lg font-semibold leading-none tracking-tight text-foreground transition-colors hover:text-primary",
  ecommerce: "text-base font-medium leading-tight text-foreground",
  login: "text-xl font-semibold leading-tight tracking-tight text-foreground",
  dashboard: "text-base font-semibold leading-tight text-foreground",
};

const CardTitle = React.forwardRef(
  ({ className, variant = "default", ...props }, ref) => {
    return (
      <h3
        ref={ref}
        className={cn(
          cardTitleVariants[variant] || cardTitleVariants.default,
          className
        )}
        {...props}
      />
    );
  }
);
CardTitle.displayName = "CardTitle";

const cardDescriptionVariants = {
  default: "text-sm text-muted-foreground",
  large: "text-base text-muted-foreground",
  emphasized: "text-sm font-medium text-muted-foreground",
  subtle: "text-sm italic text-muted-foreground/80",
  animated:
    "text-sm text-muted-foreground transition-colors hover:text-foreground",
  ecommerce: "mt-1 text-sm text-muted-foreground",
  login: "max-w-sm text-center text-sm text-muted-foreground",
  dashboard: "text-xs text-muted-foreground",
};

const CardDescription = React.forwardRef(
  ({ className, variant = "default", ...props }, ref) => {
    return (
      <p
        ref={ref}
        className={cn(
          cardDescriptionVariants[variant] || cardDescriptionVariants.default,
          className
        )}
        {...props}
      />
    );
  }
);
CardDescription.displayName = "CardDescription";

const cardContentVariants = {
  default: "p-6 pt-0",
  bordered: "mt-4 border-t border-border p-6 pt-5",
  padded: "p-8 pt-2",
  compact: "p-4 pt-0",
  separated: "divide-y divide-border p-6 pt-0",
  ecommerce: "flex flex-col space-y-4 p-4",
  login: "flex flex-col space-y-4 p-6",
  dashboard: "grid gap-4 p-4",
};

const CardContent = React.forwardRef(
  ({ className, variant = "default", ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          cardContentVariants[variant] || cardContentVariants.default,
          className
        )}
        {...props}
      />
    );
  }
);
CardContent.displayName = "CardContent";

const cardFooterVariants = {
  default: "flex items-center p-6 pt-0",
  bordered: "mt-4 flex items-center border-t border-border p-6 pt-4",
  separated: "flex items-center justify-between p-6 pt-0",
  centered: "flex items-center justify-center p-6 pt-0",
  sticky:
    "sticky bottom-0 mt-4 flex items-center border-t border-border bg-card/90 p-6 backdrop-blur-sm",
  ecommerce: "mt-2 flex items-center justify-between border-t border-border bg-muted/30 p-4",
  login: "flex flex-col space-y-3 rounded-b-xl border-t border-border/60 bg-muted/30 p-6",
  dashboard: "mt-2 flex justify-end gap-2 border-t border-border bg-muted/30 p-4",
};

const CardFooter = React.forwardRef(
  ({ className, variant = "default", ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          cardFooterVariants[variant] || cardFooterVariants.default,
          className
        )}
        {...props}
      />
    );
  }
);
CardFooter.displayName = "CardFooter";

const CardImage = React.forwardRef(({ src, alt, className, ...props }, ref) => {
  return (
    <div className="relative aspect-video overflow-hidden rounded-t-xl bg-muted">
      <img
        ref={ref}
        src={src}
        alt={alt}
        className={cn("h-full w-full object-cover", className)}
        {...props}
      />
    </div>
  );
});
CardImage.displayName = "CardImage";

const CardBadge = React.forwardRef(
  ({ children, className, variant = "default", ...props }, ref) => {
    const badgeVariants = {
      default: "border-primary/20 bg-primary/10 text-primary",
      secondary: "border-border bg-muted text-foreground",
      outline: "border-border bg-transparent text-muted-foreground",
      destructive: "border-destructive/30 bg-destructive/10 text-destructive",
    };

    return (
      <span
        ref={ref}
        className={cn(
          "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium",
          badgeVariants[variant] || badgeVariants.default,
          className
        )}
        {...props}
      >
        {children}
      </span>
    );
  }
);
CardBadge.displayName = "CardBadge";

const CardIcon = React.forwardRef(
  ({ icon: Icon, className, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          "flex h-9 w-9 items-center justify-center rounded-lg border border-primary/20 bg-primary/10 text-primary",
          className
        )}
        {...props}
      >
        <Icon className="h-4 w-4" />
      </div>
    );
  }
);
CardIcon.displayName = "CardIcon";

export {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
  CardImage,
  CardBadge,
  CardIcon,
};
export default Card;

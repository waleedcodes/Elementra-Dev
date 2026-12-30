"use client";
import React, {
  useState,
  useEffect,
  useRef,
  createContext,
  useContext,
} from "react";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

const ToastContext = createContext({
  toasts: [],
  addToast: (_message, _options) => "",
  removeToast: (_id) => {},
});

const ToastProvider = ({ children }) => {
  const [toasts, setToasts] = useState([]);

  const removeToast = (id) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== id));
  };

  const addToast = (message, options = {}) => {
    const id = Math.random().toString(36).substring(2, 9);
    const toast = {
      id,
      message,
      ...options,
      duration: options.duration ?? 4500,
      variant: options.variant || "default",
      position: options.position || "bottom-right",
      progressValue: 0,
    };

    setToasts((prev) => [...prev, toast]);

    if (toast.duration !== Infinity) {
      setTimeout(() => {
        removeToast(id);
      }, toast.duration);
    }

    setTimeout(() => {
      setToasts((prev) =>
        prev.map((t) => (t.id === id ? { ...t, progressValue: 100 } : t))
      );
    }, 50);

    return id;
  };

  return (
    <ToastContext.Provider value={{ toasts, addToast, removeToast }}>
      {children}
      <ToastContainer toasts={toasts} removeToast={removeToast} />
    </ToastContext.Provider>
  );
};

const ToastContainer = ({ toasts, removeToast }) => {
  const groupedToasts = toasts.reduce((acc, toast) => {
    const position = toast.position || "bottom-right";
    if (!acc[position]) acc[position] = [];
    acc[position].push(toast);
    return acc;
  }, {});

  const positionClasses = {
    "top-right": "top-0 right-0",
    "top-left": "top-0 left-0",
    "bottom-right": "bottom-0 right-0",
    "bottom-left": "bottom-0 left-0",
    "top-center": "top-0 left-1/2 -translate-x-1/2",
    "bottom-center": "bottom-0 left-1/2 -translate-x-1/2",
  };

  return (
    <>
      {Object.entries(groupedToasts).map(([position, positionToasts]) => (
        <div
          key={position}
          className={cn(
            "fixed z-50 flex w-full max-w-sm flex-col gap-2 p-4",
            positionClasses[position] || positionClasses["bottom-right"]
          )}
        >
          {positionToasts.map((toast) => (
            <Toast
              key={toast.id}
              toast={toast}
              onClose={() => removeToast(toast.id)}
            />
          ))}
        </div>
      ))}
    </>
  );
};

const Toast = ({ toast, onClose }) => {
  const [isVisible, setIsVisible] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => {
    const enterTimer = setTimeout(() => setIsVisible(true), 10);
    return () => clearTimeout(enterTimer);
  }, []);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const handleMouseEnter = () => {
    if (timerRef.current) clearTimeout(timerRef.current);
  };

  const handleMouseLeave = () => {
    if (toast.duration !== Infinity) {
      timerRef.current = setTimeout(() => onClose(), 1000);
    }
  };

  const variants = {
    default: "border-border bg-card/95 text-card-foreground",
    destructive:
      "border-destructive/35 bg-card/95 text-destructive dark:text-red-300",
    warning:
      "border-amber-500/35 bg-card/95 text-amber-800 dark:text-amber-300",
    info:
      "border-sky-500/35 bg-card/95 text-sky-800 dark:text-sky-300",
    success:
      "border-emerald-500/35 bg-card/95 text-emerald-800 dark:text-emerald-300",
  };

  const barColors = {
    destructive: "bg-destructive",
    warning: "bg-amber-500",
    info: "bg-sky-500",
    success: "bg-emerald-500",
    default: "bg-primary",
  };

  return (
    <div
      role={toast.variant === "destructive" ? "alert" : "status"}
      aria-live={toast.variant === "destructive" ? "assertive" : "polite"}
      aria-atomic="true"
      className={cn(
        "relative flex items-start overflow-hidden rounded-xl border p-4 shadow-xl backdrop-blur-md transition-all duration-200",
        variants[toast.variant] || variants.default,
        isVisible ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
      )}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {toast.icon && (
        <div className="mr-3 mt-0.5 shrink-0 text-base">{toast.icon}</div>
      )}
      <div className="flex-1 min-w-0">
        {toast.title && <ToastTitle>{toast.title}</ToastTitle>}
        <ToastDescription>{toast.message}</ToastDescription>
      </div>
      {toast.dismissible !== false && (
        <button
          type="button"
          onClick={onClose}
          className="ml-3 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          aria-label="Close"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      )}
      {toast.progress && (
        <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-muted">
          <div
            className={cn(
              "h-full transition-all ease-linear",
              barColors[toast.variant] || barColors.default
            )}
            style={{
              width: `${100 - (toast.progressValue ?? 0)}%`,
              transitionDuration: `${toast.duration}ms`,
            }}
          />
        </div>
      )}
    </div>
  );
};

const ToastTitle = React.forwardRef(
  ({ className, children, ...props }, ref) => (
    <div
      ref={ref}
      className={cn("text-sm font-medium text-foreground", className)}
      {...props}
    >
      {children}
    </div>
  )
);

const ToastDescription = React.forwardRef(
  ({ className, children, ...props }, ref) => (
    <div
      ref={ref}
      className={cn("mt-0.5 text-xs text-muted-foreground", className)}
      {...props}
    >
      {children}
    </div>
  )
);

const useToast = () => {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error("useToast must be used within a ToastProvider");
  }
  return context;
};

ToastTitle.displayName = "ToastTitle";
ToastDescription.displayName = "ToastDescription";

export { ToastProvider, useToast, ToastTitle, ToastDescription };
export default ToastProvider;

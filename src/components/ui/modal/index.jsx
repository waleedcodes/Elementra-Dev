"use client";
import React, { useState, useEffect, createContext, useContext } from "react";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

const ModalContext = createContext({
  isOpen: false,
  openModal: () => {},
  closeModal: () => {},
});

export const ModalProvider = ({ children }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [content, setContent] = useState(null);

  const openModal = (modalContent) => {
    setContent(modalContent);
    setIsOpen(true);
    if (typeof document !== "undefined") {
      document.body.style.overflow = "hidden";
    }
  };

  const closeModal = () => {
    setIsOpen(false);
    setTimeout(() => {
      setContent(null);
      if (typeof document !== "undefined") {
        document.body.style.overflow = "";
      }
    }, 200);
  };

  return (
    <ModalContext.Provider value={{ isOpen, openModal, closeModal }}>
      {children}
      {isOpen && (
        <Modal isOpen={isOpen} onClose={closeModal}>
          {content}
        </Modal>
      )}
    </ModalContext.Provider>
  );
};

export const useModal = () => {
  const context = useContext(ModalContext);
  if (!context) {
    throw new Error("useModal must be used within a ModalProvider");
  }
  return context;
};

export const Modal = React.forwardRef(
  ({ children, isOpen, onClose, className, ...props }, ref) => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
      const timer = setTimeout(() => setIsVisible(Boolean(isOpen)), 10);
      return () => clearTimeout(timer);
    }, [isOpen]);

    useEffect(() => {
      if (!isOpen) return;
      const onKeyDown = (e) => {
        if (e.key === "Escape") onClose?.();
      };
      document.addEventListener("keydown", onKeyDown);
      return () => document.removeEventListener("keydown", onKeyDown);
    }, [isOpen, onClose]);

    const handleBackdropClick = (e) => {
      if (e.target === e.currentTarget) {
        onClose?.();
      }
    };

    if (!isOpen && !isVisible) return null;

    return (
      <div
        ref={ref}
        role="dialog"
        aria-modal="true"
        className={cn(
          "fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm transition-opacity duration-200",
          isVisible ? "opacity-100" : "opacity-0"
        )}
        onClick={handleBackdropClick}
        {...props}
      >
        <div
          className={cn(
            "relative max-h-[90vh] w-full max-w-md overflow-auto rounded-xl border border-border bg-card p-6 text-card-foreground shadow-2xl transition-all duration-200",
            isVisible ? "scale-100 opacity-100" : "scale-95 opacity-0",
            className
          )}
        >
          <button
            type="button"
            aria-label="Close modal"
            className="absolute right-3.5 top-3.5 inline-flex h-7 w-7 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/40"
            onClick={onClose}
          >
            <X className="h-4 w-4" />
          </button>
          {children}
        </div>
      </div>
    );
  }
);

export const ModalHeader = React.forwardRef(
  ({ className, children, ...props }, ref) => (
    <div
      ref={ref}
      className={cn("mb-3 pr-6 text-lg font-semibold tracking-tight text-foreground", className)}
      {...props}
    >
      {children}
    </div>
  )
);

export const ModalBody = React.forwardRef(
  ({ className, children, ...props }, ref) => (
    <div ref={ref} className={cn("mb-5 text-sm text-muted-foreground", className)} {...props}>
      {children}
    </div>
  )
);

export const ModalFooter = React.forwardRef(
  ({ className, children, ...props }, ref) => (
    <div
      ref={ref}
      className={cn("flex items-center justify-end gap-2", className)}
      {...props}
    >
      {children}
    </div>
  )
);

Modal.displayName = "Modal";
ModalHeader.displayName = "ModalHeader";
ModalBody.displayName = "ModalBody";
ModalFooter.displayName = "ModalFooter";

export default Modal;

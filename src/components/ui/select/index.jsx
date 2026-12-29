"use client";

import React, { useState, useRef, useEffect } from "react";
import { ChevronDown, Check } from "lucide-react";
import { cn } from "@/lib/utils";

export const Select = React.forwardRef(
  (
    {
      className,
      children,
      placeholder = "Select an option",
      defaultValue,
      value: controlledValue,
      onChange,
      onValueChange,
      disabled = false,
      ...props
    },
    ref
  ) => {
    const [isOpen, setIsOpen] = useState(false);
    const [internalValue, setInternalValue] = useState(defaultValue ?? null);
    const selectRef = useRef(null);

    const selectedValue =
      controlledValue !== undefined ? controlledValue : internalValue;

    const options = React.Children.toArray(children)
      .filter(
        (child) =>
          React.isValidElement(child) &&
          (child.type === SelectOption ||
            child.type?.displayName === "SelectOption")
      )
      .map((child) => {
        const { value, children: label, icon: Icon } = child.props;
        return { value, label, icon: Icon };
      });

    const selectedOption = options.find((opt) => opt.value === selectedValue);

    useEffect(() => {
      if (!isOpen) return;
      const handleClickOutside = (event) => {
        if (selectRef.current && !selectRef.current.contains(event.target)) {
          setIsOpen(false);
        }
      };
      const handleKeyDown = (event) => {
        if (event.key === "Escape") setIsOpen(false);
      };
      document.addEventListener("mousedown", handleClickOutside);
      document.addEventListener("keydown", handleKeyDown);
      return () => {
        document.removeEventListener("mousedown", handleClickOutside);
        document.removeEventListener("keydown", handleKeyDown);
      };
    }, [isOpen]);

    const handleOptionSelect = (option) => {
      if (controlledValue === undefined) {
        setInternalValue(option.value);
      }
      setIsOpen(false);
      onChange?.(option.value);
      onValueChange?.(option.value);
    };

    return (
      <div ref={selectRef} className={cn("relative w-full max-w-xs", className)}>
        <button
          type="button"
          ref={ref}
          aria-haspopup="listbox"
          aria-expanded={isOpen}
          className={cn(
            "flex h-9 w-full items-center justify-between rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground shadow-xs transition-colors",
            "hover:border-foreground/25 focus-visible:border-ring focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/25",
            "disabled:cursor-not-allowed disabled:opacity-50",
            isOpen && "border-ring ring-2 ring-ring/25"
          )}
          onClick={() => !disabled && setIsOpen((v) => !v)}
          disabled={disabled}
          {...props}
        >
          <span
            className={cn(
              "flex items-center gap-2 truncate",
              !selectedOption && "text-muted-foreground"
            )}
          >
            {selectedOption?.icon && (
              <selectedOption.icon className="h-4 w-4 text-muted-foreground" />
            )}
            {selectedOption ? selectedOption.label : placeholder}
          </span>
          <ChevronDown
            className={cn(
              "ml-2 h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-150",
              isOpen && "rotate-180 text-foreground"
            )}
          />
        </button>

        {isOpen && (
          <div className="absolute z-50 mt-1.5 max-h-60 w-full overflow-y-auto rounded-lg border border-border bg-popover p-1 text-popover-foreground shadow-lg animate-in fade-in-0 zoom-in-95 duration-150">
            <ul role="listbox" className="space-y-0.5">
              {options.map((option, index) => {
                const isSelected = selectedOption?.value === option.value;
                return (
                  <li
                    key={option.value ?? index}
                    role="option"
                    aria-selected={isSelected}
                    className={cn(
                      "flex cursor-pointer items-center justify-between rounded-md px-2.5 py-1.5 text-sm transition-colors",
                      isSelected
                        ? "bg-muted font-medium text-foreground"
                        : "text-muted-foreground hover:bg-muted/70 hover:text-foreground"
                    )}
                    onClick={() => handleOptionSelect(option)}
                  >
                    <span className="flex items-center gap-2 truncate">
                      {option.icon && (
                        <option.icon className="h-4 w-4 shrink-0" />
                      )}
                      {option.label}
                    </span>
                    {isSelected && (
                      <Check className="h-4 w-4 shrink-0 text-primary" />
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        )}
      </div>
    );
  }
);

export const SelectOption = () => null;

Select.displayName = "Select";
SelectOption.displayName = "SelectOption";

export { SelectOption as Option };
export default Select;

"use client";
import React, { useState, useRef } from "react";
import { cn } from "@/lib/utils";

const InputOTPContext = React.createContext(null);

export function useInputOTP() {
  const context = React.useContext(InputOTPContext);
  if (!context) throw new Error("InputOTP components must be used within <InputOTP>");
  return context;
}

export function InputOTP({
  maxLength = 6,
  value: controlledValue,
  defaultValue = "",
  onChange,
  onComplete,
  disabled = false,
  className,
  children,
  ...props
}) {
  const [internalValue, setInternalValue] = useState(defaultValue);
  const value = controlledValue !== undefined ? controlledValue : internalValue;

  const handleChange = (newValue) => {
    const trimmed = String(newValue).slice(0, maxLength);
    if (controlledValue === undefined) {
      setInternalValue(trimmed);
    }
    onChange?.(trimmed);
    if (trimmed.replace(/\s/g, "").length === maxLength && !trimmed.includes(" ")) {
      onComplete?.(trimmed);
    }
  };

  return (
    <InputOTPContext.Provider value={{ value, maxLength, handleChange, disabled }}>
      <div
        role="group"
        aria-label="One-time passcode"
        className={cn("flex select-none items-center gap-2", className)}
        {...props}
      >
        {children || <InputOTPGroup length={maxLength} />}
      </div>
    </InputOTPContext.Provider>
  );
}

export function InputOTPGroup({ length = 6, numericOnly = true, className, ...props }) {
  const { value, handleChange, disabled } = useInputOTP();
  const inputRefs = useRef([]);

  const getChars = () => Array.from({ length }, (_, idx) => value[idx] ?? "");

  const updateChar = (index, ch) => {
    const chars = getChars();
    chars[index] = ch;
    handleChange(chars.join("").replace(/ +$/, ""));
  };

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace") {
      e.preventDefault();
      if (value[index] && value[index] !== " ") {
        updateChar(index, " ");
      } else if (index > 0) {
        updateChar(index - 1, " ");
        inputRefs.current[index - 1]?.focus();
      }
    } else if (e.key === "ArrowLeft" && index > 0) {
      e.preventDefault();
      inputRefs.current[index - 1]?.focus();
    } else if (e.key === "ArrowRight" && index < length - 1) {
      e.preventDefault();
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleInput = (e, index) => {
    let char = e.target.value.slice(-1);
    if (numericOnly) char = char.replace(/\D/g, "");
    if (!char) return;
    const chars = Array.from({ length }, (_, idx) => (value[idx] ? value[idx] : " "));
    chars[index] = char;
    handleChange(chars.join("").replace(/ +$/, ""));
    if (index < length - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();
    let pasted = e.clipboardData.getData("text/plain").trim();
    if (numericOnly) pasted = pasted.replace(/\D/g, "");
    if (!pasted) return;
    const clipped = pasted.slice(0, length);
    handleChange(clipped);
    const targetIndex = Math.min(clipped.length, length) - 1;
    if (targetIndex >= 0) inputRefs.current[targetIndex]?.focus();
  };

  return (
    <div className={cn("flex items-center gap-2", className)} onPaste={handlePaste} {...props}>
      {Array.from({ length }).map((_, i) => {
        const displayChar = value[i] && value[i] !== " " ? value[i] : "";
        return (
          <input
            key={i}
            ref={(el) => { inputRefs.current[i] = el; }}
            type="text"
            inputMode={numericOnly ? "numeric" : "text"}
            autoComplete={i === 0 ? "one-time-code" : "off"}
            maxLength={1}
            disabled={disabled}
            value={displayChar}
            aria-label={`Digit ${i + 1} of ${length}`}
            onKeyDown={(e) => handleKeyDown(e, i)}
            onChange={(e) => handleInput(e, i)}
            className={cn(
              "h-11 w-10 rounded-lg border border-input bg-background text-center font-mono text-base font-semibold text-foreground shadow-xs transition-colors",
              "focus-visible:border-ring focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/25",
              "disabled:cursor-not-allowed disabled:opacity-50"
            )}
          />
        );
      })}
    </div>
  );
}

export function InputOTPSeparator({ className, ...props }) {
  return (
    <span aria-hidden="true" className={cn("px-1 font-mono text-muted-foreground", className)} {...props}>
      –
    </span>
  );
}

export default InputOTP;

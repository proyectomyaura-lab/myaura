
"use client";

import {
  useId,
  useState,
  type ChangeEvent,
} from "react";

import { AuraFieldMessage } from "@/components/AuraFieldMessage";

type AuraCharacterCounterProps = {
  label?: string;
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  maxLength: number;
  enforceLimit?: boolean;
  multiline?: boolean;
  rows?: number;
  placeholder?: string;
  disabled?: boolean;
  helperText?: string;
};

export function AuraCharacterCounter({
  label,
  value,
  defaultValue = "",
  onChange,
  maxLength,
  enforceLimit = true,
  multiline = false,
  rows = 3,
  placeholder,
  disabled = false,
  helperText,
}: AuraCharacterCounterProps) {
  const generatedId = useId();

  const [internalValue, setInternalValue] =
    useState(defaultValue);

  const currentValue = value ?? internalValue;
  const safeMaxLength = Math.max(1, maxLength);

  const count = Array.from(currentValue).length;
  const percentage = (count / safeMaxLength) * 100;

  const exceeded = count > safeMaxLength;
  const nearLimit = percentage >= 80;

  const counterColor = exceeded
    ? "text-destructive"
    : nearLimit
      ? "text-amber-600 dark:text-amber-400"
      : "text-muted-foreground";

  function handleChange(
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    let next = event.target.value;

    if (enforceLimit) {
      next = Array.from(next)
        .slice(0, safeMaxLength)
        .join("");
    }

    if (value === undefined) {
      setInternalValue(next);
    }

    onChange?.(next);
  }

  const fieldClassName = [
    "w-full rounded-md border bg-background",
    "px-3 py-2 text-sm text-foreground",
    "placeholder:text-muted-foreground",
    "outline-none transition-colors",
    "focus-visible:border-ring",
    "focus-visible:ring-[3px] focus-visible:ring-ring/50",
    "disabled:cursor-not-allowed disabled:opacity-50",
    exceeded ? "border-destructive" : "border-input",
  ].join(" ");

  const counterId = `${generatedId}-counter`;
  const messageId = `${generatedId}-message`;

  const describedBy = helperText || exceeded
    ? `${counterId} ${messageId}`
    : counterId;

  return (
    <div className="w-full max-w-sm space-y-2">
      {label && (
        <label
          htmlFor={generatedId}
          className="block text-sm font-medium"
        >
          {label}
        </label>
      )}

      {multiline ? (
        <textarea
          id={generatedId}
          rows={rows}
          value={currentValue}
          onChange={handleChange}
          placeholder={placeholder}
          disabled={disabled}
          aria-invalid={exceeded}
          aria-describedby={describedBy}
          className={`${fieldClassName} min-h-20 resize-y`}
        />
      ) : (
        <input
          id={generatedId}
          type="text"
          value={currentValue}
          onChange={handleChange}
          placeholder={placeholder}
          disabled={disabled}
          aria-invalid={exceeded}
          aria-describedby={describedBy}
          className={`${fieldClassName} h-10`}
        />
      )}

      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          {exceeded ? (
            <AuraFieldMessage
              id={messageId}
              variant="error"
            >
              Has superado el límite por{" "}
              {count - safeMaxLength}{" "}
              {count - safeMaxLength === 1
                ? "carácter"
                : "caracteres"}.
            </AuraFieldMessage>
          ) : helperText ? (
            <AuraFieldMessage
              id={messageId}
              variant="help"
            >
              {helperText}
            </AuraFieldMessage>
          ) : null}
        </div>

        <p
          id={counterId}
          aria-live="polite"
          className={`shrink-0 text-xs tabular-nums ${counterColor}`}
        >
          {count} / {safeMaxLength}
        </p>
      </div>
    </div>
  );
}

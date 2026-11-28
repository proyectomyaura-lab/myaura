
"use client";

import {
  forwardRef,
  useId,
  useState,
  type ChangeEvent,
  type InputHTMLAttributes,
  type ReactNode,
} from "react";

import { AuraFieldMessage } from "@/components/AuraFieldMessage";

type InputMode = "text" | "integer" | "decimal" | "percentage";

type AuraAffixInputProps = Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "prefix" | "inputMode" | "type" | "min" | "max"
> & {
  label?: string;
  prefix?: ReactNode;
  suffix?: ReactNode;
  helperText?: string;
  error?: string;
  mode?: InputMode;
  min?: number;
  max?: number;
  type?: "text" | "email" | "password" | "search" | "tel" | "url";
};

function esEntradaPermitida(
  value: string,
  mode: InputMode
): boolean {
  if (mode === "integer") {
    return /^\d*$/.test(value);
  }

  if (mode === "decimal" || mode === "percentage") {
    return /^\d*(?:[.,]\d*)?$/.test(value);
  }

  return true;
}

function validarValor(
  value: string,
  mode: InputMode,
  min?: number,
  max?: number,
  required?: boolean,
  type?: string
): string | null {
  const trimmed = value.trim();

  if (!trimmed) {
    return required ? "Este campo es obligatorio." : null;
  }

  if (mode !== "text") {
    const numero = Number(trimmed.replace(",", "."));

    if (!Number.isFinite(numero)) {
      return "Introduce un número válido.";
    }

    if (min !== undefined && numero < min) {
      return `El valor mínimo es ${min}.`;
    }

    if (max !== undefined && numero > max) {
      return `El valor máximo es ${max}.`;
    }
  }

  if (type === "url") {
    const dominioValido =
      /^(?=.{1,253}$)(?:[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?\.)+[a-zA-Z]{2,}(?::\d{1,5})?(?:[/?#][^\s]*)?$/;

    if (!dominioValido.test(trimmed)) {
      return "Introduce un dominio válido, por ejemplo myaura.cl.";
    }
  }

  return null;
}

export const AuraAffixInput = forwardRef<
  HTMLInputElement,
  AuraAffixInputProps
>(function AuraAffixInput(
  {
    label,
    prefix,
    suffix,
    helperText,
    error,
    mode = "text",
    min,
    max,
    type = "text",
    id,
    disabled,
    className = "",
    onChange,
    onBlur,
    value,
    defaultValue,
    required,
    ...inputProps
  },
  ref
) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const descriptionId = `${inputId}-description`;

  const [internalValue, setInternalValue] = useState(
    String(defaultValue ?? "")
  );
  const [touched, setTouched] = useState(false);

  const currentValue =
    value !== undefined ? String(value) : internalValue;

  const validationError = touched
    ? validarValor(
      currentValue,
      mode,
      min,
      max,
      required,
      type
    )
    : null;

  const activeError = error || validationError;

  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    const nextValue = event.target.value;

    if (!esEntradaPermitida(nextValue, mode)) {
      return;
    }

    if (value === undefined) {
      setInternalValue(nextValue);
    }

    onChange?.(event);
  }

  return (
    <div className="w-full max-w-sm space-y-2">
      {label && (
        <label
          htmlFor={inputId}
          className="block text-sm font-medium"
        >
          {label}
        </label>
      )}

      <div
        className={[
          "flex min-h-10 w-full items-center overflow-hidden",
          "rounded-md border border-input bg-background",
          "transition-colors",
          "focus-within:border-ring",
          "focus-within:ring-[3px] focus-within:ring-ring/50",
          activeError ? "border-destructive" : "",
          disabled ? "cursor-not-allowed opacity-50" : "",
          className,
        ].join(" ")}
      >
        {prefix != null && (
          <span className="flex shrink-0 items-center pl-3 text-sm text-muted-foreground select-none">
            {prefix}
          </span>
        )}

        <input
          {...inputProps}
          ref={ref}
          id={inputId}
          type={mode === "text" ? type : "text"}
          value={currentValue}
          required={required}
          disabled={disabled}
          inputMode={
            mode === "integer"
              ? "numeric"
              : mode === "decimal" || mode === "percentage"
                ? "decimal"
                : type === "tel"
                  ? "tel"
                  : type === "email"
                    ? "email"
                    : type === "url"
                      ? "url"
                      : type === "search"
                        ? "search"
                        : "text"
          }
          onChange={handleChange}
          onBlur={(event) => {
            setTouched(true);
            onBlur?.(event);
          }}
          aria-invalid={Boolean(activeError)}
          aria-describedby={
            activeError || helperText
              ? descriptionId
              : undefined
          }
          className={[
            "h-10 min-w-0 flex-1 bg-transparent px-3",
            "text-sm text-foreground outline-none",
            "placeholder:text-muted-foreground",
            "disabled:cursor-not-allowed",
          ].join(" ")}
        />

        {suffix != null && (
          <span className="flex shrink-0 items-center pr-3 text-sm text-muted-foreground select-none">
            {suffix}
          </span>
        )}
      </div>

      {(activeError || helperText) && (
        <AuraFieldMessage
          id={descriptionId}
          variant={activeError ? "error" : "help"}
        >
          {activeError ?? helperText}
        </AuraFieldMessage>
      )}
    </div>
  );
});

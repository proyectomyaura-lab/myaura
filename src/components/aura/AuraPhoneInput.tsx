"use client";

import * as React from "react";
import PhoneInput, {
  isValidPhoneNumber,
} from "react-phone-number-input";
import "react-phone-number-input/style.css";

import { AuraCountrySelect } from "./AuraCountrySelect";
import {
  auraSizePx,
  type AuraSize,
} from "./AuraSizeConfig";

type AuraPhoneInputProps = {
  value: string;
  onChange: (value: string) => void;
  onValidChange?: (valid: boolean) => void;
  disabled?: boolean;
  required?: boolean;
  size?: AuraSize;
  compact?: boolean;
};

const AuraPhoneNumberField = React.forwardRef<
  HTMLInputElement,
  React.InputHTMLAttributes<HTMLInputElement>
>(function AuraPhoneNumberField(
  { onChange, ...props },
  ref
) {
  return (
    <input
      {...props}
      ref={ref}
      type="tel"
      inputMode="numeric"
      onChange={(event) => {
        let digits = event.target.value.replace(/\D/g, "");

        // Si se introduce un móvil chileno completo
        // (569XXXXXXXX), eliminamos el código de país
        // porque +56 ya está seleccionado.
        if (
          digits.length === 11 &&
          digits.startsWith("569")
        ) {
          digits = digits.slice(2);
        }

        event.target.value = digits;
        onChange?.(event);
      }}
    />
  );
});

export function AuraPhoneInput({
  value,
  onChange,
  onValidChange,
  disabled = false,
  required = false,
  size = "md",
  compact = false,
}: AuraPhoneInputProps) {
  const isInvalid =
    value.length > 0 &&
    !isValidPhoneNumber(value);

  React.useEffect(() => {
    onValidChange?.(
      value.length > 0 && !isInvalid
    );
  }, [value, isInvalid, onValidChange]);

  return (
    <div className="flex min-w-0 flex-col gap-1.5">
      {!compact && (
        <label className="text-sm font-medium">
          Teléfono {required ? "*" : "(opcional)"}
        </label>
      )}

      <div
        className={[
          "flex min-w-0 items-center",
          "rounded-lg border",
          "border-[var(--aura-border)]",
          "bg-[var(--aura-input-background)]",
          "px-3",
          "focus-within:border-[var(--aura-focus)]",
          "focus-within:ring-1",
          "focus-within:ring-[var(--aura-focus)]",
        ].join(" ")}
        style={{
          height: auraSizePx[size],
        }}
      >
        <PhoneInput
          inputComponent={AuraPhoneNumberField}
          defaultCountry="CL"
          international={false}
          countryCallingCodeEditable={false}
          countrySelectComponent={AuraCountrySelect}
          value={value}
          onChange={(phone) => onChange(phone ?? "")}
          disabled={disabled}
          required={required}
          numberInputProps={{
            placeholder: compact
              ? "Teléfono (opcional)"
              : "Número de teléfono",
            "aria-label": "Número de teléfono",
          }}
          className="aura-phone-input w-full min-w-0"
        />
      </div>

      {isInvalid && (
        <p role="alert" className="text-xs text-red-500">
          Ingresa un número válido para el país seleccionado.
        </p>
      )}

      {!compact && (
        <p className="text-xs text-[var(--aura-text-secondary)]">
          Selecciona tu país e ingresa tu número.
        </p>
      )}
    </div>
  );
}
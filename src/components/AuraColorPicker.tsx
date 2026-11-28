
"use client";

import { useState } from "react";
import { Check } from "lucide-react";

export type AuraColor = {
  name: string;
  hex: string;
};

export const AURA_COLORS: AuraColor[] = [
  { name: "Negro", hex: "#171717" },
  { name: "Blanco", hex: "#FFFFFF" },
  { name: "Gris", hex: "#9CA3AF" },
  { name: "Rojo", hex: "#DC2626" },
  { name: "Naranjo", hex: "#EA580C" },
  { name: "Amarillo", hex: "#EAB308" },
  { name: "Verde", hex: "#16A34A" },
  { name: "Turquesa", hex: "#0D9488" },
  { name: "Azul", hex: "#2563EB" },
  { name: "Celeste", hex: "#38BDF8" },
  { name: "Morado", hex: "#9333EA" },
  { name: "Rosado", hex: "#EC4899" },
];

type AuraColorPickerProps = {
  value?: string;
  defaultValue?: string;
  onChange?: (hex: string) => void;
  colors?: AuraColor[];
  disabled?: boolean;
  showSelected?: boolean;
};

export function AuraColorPicker({
  value,
  defaultValue,
  onChange,
  colors = AURA_COLORS,
  disabled = false,
  showSelected = true,
}: AuraColorPickerProps) {
  const [internalValue, setInternalValue] = useState(
    defaultValue ?? ""
  );

  const selected = value !== undefined
    ? value
    : internalValue;

  const selectedColor = colors.find(
    (color) =>
      color.hex.toLowerCase() === selected.toLowerCase()
  );

  function selectColor(hex: string) {
    if (disabled) return;

    if (value === undefined) {
      setInternalValue(hex);
    }

    onChange?.(hex);
  }

  return (
    <div className="w-full max-w-[320px] space-y-3">
      <div className="grid grid-cols-6 gap-2">
        {colors.map((color) => {
          const isSelected =
            color.hex.toLowerCase() === selected.toLowerCase();

          const lightColor = [
            "#ffffff",
            "#eab308",
            "#38bdf8",
            "#9ca3af",
          ].includes(color.hex.toLowerCase());

          return (
            <button
              key={color.hex}
              type="button"
              title={color.name}
              aria-label={`Seleccionar ${color.name}`}
              aria-pressed={isSelected}
              disabled={disabled}
              onClick={() => selectColor(color.hex)}
              className={[
                "flex min-w-0 flex-col items-center gap-1",
                "disabled:cursor-not-allowed disabled:opacity-50",
              ].join(" ")}
            >
              <span
                className={[
                  "flex aspect-square w-full items-center justify-center",
                  "rounded-lg border border-border",
                  "transition-all",
                  "focus-visible:outline-none",
                  isSelected
                    ? "ring-2 ring-primary ring-offset-2 ring-offset-background"
                    : "hover:scale-105",
                ].join(" ")}
                style={{ backgroundColor: color.hex }}
              >
                {isSelected && (
                  <Check
                    className="size-5"
                    style={{
                      color: lightColor ? "#171717" : "#FFFFFF",
                    }}
                  />
                )}
              </span>

              <span className="w-full truncate text-center text-[10px] text-muted-foreground">
                {color.name}
              </span>
            </button>
          );
        })}
      </div>

      {showSelected && (
        <div className="flex items-center gap-2 border-t pt-3">
          {selectedColor ? (
            <>
              <span
                className="size-6 shrink-0 rounded-md border border-border"
                style={{
                  backgroundColor: selectedColor.hex,
                }}
              />

              <span className="text-sm font-medium">
                {selectedColor.name}
              </span>

              <span className="ml-auto font-mono text-xs text-muted-foreground">
                {selectedColor.hex}
              </span>
            </>
          ) : (
            <span className="text-sm text-muted-foreground">
              Ningún color seleccionado
            </span>
          )}
        </div>
      )}
    </div>
  );
}

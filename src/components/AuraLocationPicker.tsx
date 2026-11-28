
"use client";

import { useState } from "react";
import { Check, ChevronsUpDown, Search } from "lucide-react";

import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

import { Button } from "@/components/ui/button";

export type AuraLocationOption = {
  id: string;
  label: string;
  parentId?: string;
};

export type AuraLocationValue = {
  country: string;
  area_1: string;
  area_2: string;
  area_3: string;
};

type LocationLevel = keyof AuraLocationValue;

type AuraLocationPickerProps = {
  value?: AuraLocationValue;
  defaultValue?: Partial<AuraLocationValue>;
  onChange?: (value: AuraLocationValue) => void;
  options: Record<LocationLevel, AuraLocationOption[]>;
  labels?: Partial<Record<LocationLevel, string>>;
  visibleLevels?: LocationLevel[];
  disabled?: boolean;
};

const EMPTY_VALUE: AuraLocationValue = {
  country: "",
  area_1: "",
  area_2: "",
  area_3: "",
};

const DEFAULT_LABELS: Record<LocationLevel, string> = {
  country: "País",
  area_1: "Región / Estado",
  area_2: "Provincia / Departamento",
  area_3: "Comuna / Municipio",
};

const LEVELS: LocationLevel[] = [
  "country",
  "area_1",
  "area_2",
  "area_3",
];

// -----------------------------------------
// Combobox reutilizable para cada nivel
// -----------------------------------------

function LocationCombobox({
  label,
  value,
  options,
  disabled,
  onChange,
}: {
  label: string;
  value: string;
  options: AuraLocationOption[];
  disabled: boolean;
  onChange: (value: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");

  const selected = options.find(
    (option) => option.id === value
  );

  const filtered = options.filter((option) =>
    option.label
      .toLocaleLowerCase("es")
      .includes(search.toLocaleLowerCase("es"))
  );

  return (
    <Popover
      open={open && !disabled}
      onOpenChange={(nextOpen) => {
        setOpen(nextOpen);

        if (!nextOpen) {
          setSearch("");
        }
      }}
    >
      <PopoverTrigger
        render={
          <Button
            type="button"
            variant="outline"
            disabled={disabled}
            className="h-10 w-full justify-between font-normal"
          />
        }
      >
        <span className="truncate text-left">
          {selected?.label ??
            (disabled
              ? "Selecciona el nivel anterior"
              : `Seleccionar ${label.toLowerCase()}`)}
        </span>

        <ChevronsUpDown className="ml-2 size-4 shrink-0 opacity-50" />
      </PopoverTrigger>

      <PopoverContent
        align="start"
        className="w-[var(--anchor-width)] min-w-[240px] p-1"
      >
        <div className="flex items-center gap-2 border-b px-2 py-2">
          <Search className="size-4 shrink-0 text-muted-foreground" />

          <input
            type="search"
            value={search}
            onChange={(event) =>
              setSearch(event.target.value)
            }
            placeholder={`Buscar ${label.toLowerCase()}...`}
            aria-label={`Buscar ${label.toLowerCase()}`}
            className="w-full min-w-0 bg-transparent text-sm outline-none"
          />
        </div>

        <div className="max-h-56 overflow-y-auto py-1">
          {filtered.length === 0 ? (
            <p className="px-3 py-4 text-center text-sm text-muted-foreground">
              Sin resultados
            </p>
          ) : (
            filtered.map((option) => (
              <button
                key={option.id}
                type="button"
                onClick={() => {
                  onChange(option.id);
                  setOpen(false);
                  setSearch("");
                }}
                className={[
                  "flex w-full items-center justify-between",
                  "rounded-md px-3 py-2 text-left text-sm",
                  "hover:bg-accent hover:text-accent-foreground",
                  "focus-visible:bg-accent focus-visible:outline-none",
                ].join(" ")}
              >
                <span className="truncate">
                  {option.label}
                </span>

                {value === option.id && (
                  <Check className="ml-2 size-4 shrink-0" />
                )}
              </button>
            ))
          )}
        </div>
      </PopoverContent>
    </Popover>
  );
}

// -----------------------------------------
// Selector geográfico jerárquico
// -----------------------------------------

export function AuraLocationPicker({
  value,
  defaultValue,
  onChange,
  options,
  labels = {},
  visibleLevels = LEVELS,
  disabled = false,
}: AuraLocationPickerProps) {
  const [internalValue, setInternalValue] =
    useState<AuraLocationValue>({
      ...EMPTY_VALUE,
      ...defaultValue,
    });

  const selected = value ?? internalValue;

  function getOptions(level: LocationLevel) {
    const index = LEVELS.indexOf(level);

    if (index === 0) {
      return options.country;
    }

    const parentLevel = LEVELS[index - 1];
    const parentValue = selected[parentLevel];

    if (!parentValue) {
      return [];
    }

    return options[level].filter(
      (option) => option.parentId === parentValue
    );
  }

  function changeValue(
    level: LocationLevel,
    id: string
  ) {
    const next: AuraLocationValue = {
      ...selected,
      [level]: id,
    };

    const index = LEVELS.indexOf(level);

    // Limpiar todos los niveles inferiores
    for (let i = index + 1; i < LEVELS.length; i++) {
      next[LEVELS[i]] = "";
    }

    if (value === undefined) {
      setInternalValue(next);
    }

    onChange?.(next);
  }

  return (
    <div className="grid w-full max-w-xl gap-4">
      {LEVELS.filter((level) =>
        visibleLevels.includes(level)
      ).map((level) => {
        const index = LEVELS.indexOf(level);
        const parentLevel = LEVELS[index - 1];

        const isDisabled =
          disabled ||
          (index > 0 && !selected[parentLevel]);

        const available = getOptions(level);

        const label =
          labels[level] ?? DEFAULT_LABELS[level];

        return (
          <div key={level} className="space-y-2">
            <label className="text-sm font-medium">
              {label}
            </label>

            <LocationCombobox
              label={label}
              value={selected[level]}
              options={available}
              disabled={isDisabled}
              onChange={(id) =>
                changeValue(level, id)
              }
            />
          </div>
        );
      })}
    </div>
  );
}

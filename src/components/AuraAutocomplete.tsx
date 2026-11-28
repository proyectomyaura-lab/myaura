
"use client";

import {
  useEffect,
  useId,
  useRef,
  useState,
  type KeyboardEvent,
} from "react";
import { Check, ChevronDown, X } from "lucide-react";

export type AuraAutocompleteOption = {
  value: string;
  label: string;
};

type AuraAutocompleteProps = {
  options: AuraAutocompleteOption[];
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
  allowCustomValue?: boolean;
  disabled?: boolean;
  emptyMessage?: string;
};

export function AuraAutocomplete({
  options,
  value,
  defaultValue = "",
  onChange,
  placeholder = "Buscar...",
  allowCustomValue = false,
  disabled = false,
  emptyMessage = "Sin resultados",
}: AuraAutocompleteProps) {
  const id = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const [internalValue, setInternalValue] =
    useState(defaultValue);
  const selectedValue = value ?? internalValue;

  const selectedOption = options.find(
    (option) => option.value === selectedValue
  );

  const [query, setQuery] = useState(
    selectedOption?.label ??
      (allowCustomValue ? selectedValue : "")
  );
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);

  const filtered = options.filter((option) =>
    option.label
      .toLocaleLowerCase("es")
      .includes(query.toLocaleLowerCase("es"))
  );

  function updateValue(next: string) {
    if (value === undefined) {
      setInternalValue(next);
    }
    onChange?.(next);
  }

  function choose(option: AuraAutocompleteOption) {
    updateValue(option.value);
    setQuery(option.label);
    setOpen(false);
    setActiveIndex(-1);
  }

  function restoreSelection() {
    const current = options.find(
      (option) => option.value === selectedValue
    );

    setQuery(
      current?.label ??
        (allowCustomValue ? selectedValue : "")
    );
    setOpen(false);
    setActiveIndex(-1);
  }

  useEffect(() => {
    if (!open) {
      setQuery(
        selectedOption?.label ??
          (allowCustomValue ? selectedValue : "")
      );
    }
  }, [selectedValue, selectedOption?.label, allowCustomValue, open]);

  useEffect(() => {
    function handlePointerDown(event: PointerEvent) {
      if (
        rootRef.current &&
        !rootRef.current.contains(event.target as Node)
      ) {
        restoreSelection();
      }
    }

    document.addEventListener("pointerdown", handlePointerDown);
    return () =>
      document.removeEventListener(
        "pointerdown",
        handlePointerDown
      );
  });

  function handleInput(next: string) {
    setQuery(next);
    setOpen(true);
    setActiveIndex(-1);

    if (allowCustomValue) {
      updateValue(next);
    } else {
      updateValue("");
    }
  }

  function handleKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === "Escape") {
      restoreSelection();
      return;
    }

    if (event.key === "ArrowDown") {
      event.preventDefault();
      setOpen(true);
      setActiveIndex((current) =>
        Math.min(current + 1, filtered.length - 1)
      );
      return;
    }

    if (event.key === "ArrowUp") {
      event.preventDefault();
      setOpen(true);
      setActiveIndex((current) =>
        current <= 0 ? 0 : current - 1
      );
      return;
    }

    if (event.key === "Enter" && open) {
      event.preventDefault();

      if (activeIndex >= 0 && filtered[activeIndex]) {
        choose(filtered[activeIndex]);
      } else if (filtered.length === 1) {
        choose(filtered[0]);
      } else if (allowCustomValue) {
        updateValue(query);
        setOpen(false);
      }

      return;
    }

    if (event.key === "Tab") {
      if (allowCustomValue) {
        updateValue(query);
        setOpen(false);
      } else {
        restoreSelection();
      }
    }
  }

  return (
    <div ref={rootRef} className="relative w-full max-w-sm">
      <div
        className={[
          "flex h-10 items-center rounded-md border",
          "border-input bg-background px-3",
          "focus-within:border-ring",
          "focus-within:ring-[3px] focus-within:ring-ring/50",
          disabled ? "opacity-50" : "",
        ].join(" ")}
      >
        <input
          ref={inputRef}
          role="combobox"
          aria-autocomplete="list"
          aria-expanded={open}
          aria-controls={`${id}-list`}
          aria-activedescendant={
            open && activeIndex >= 0
              ? `${id}-option-${activeIndex}`
              : undefined
          }
          disabled={disabled}
          value={query}
          placeholder={placeholder}
          onChange={(event) =>
            handleInput(event.target.value)
          }
          onFocus={() => {
            setOpen(true);
            setActiveIndex(-1);
          }}
          onKeyDown={handleKeyDown}
          className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
        />

        {query && !disabled && (
          <button
            type="button"
            aria-label="Limpiar"
            onClick={() => {
              updateValue("");
              setQuery("");
              setOpen(false);
              inputRef.current?.focus();
            }}
            className="ml-2 text-muted-foreground hover:text-foreground"
          >
            <X className="size-4" />
          </button>
        )}

        <button
          type="button"
          aria-label="Mostrar sugerencias"
          disabled={disabled}
          onClick={() => {
            setOpen((current) => !current);
            inputRef.current?.focus();
          }}
          className="ml-2 text-muted-foreground hover:text-foreground"
        >
          <ChevronDown className="size-4" />
        </button>
      </div>

      {open && !disabled && (
        <div
          id={`${id}-list`}
          role="listbox"
          className="absolute z-50 mt-1 max-h-60 w-full overflow-y-auto rounded-md border bg-popover p-1 text-popover-foreground shadow-md"
        >
          {filtered.length === 0 ? (
            <p className="px-3 py-3 text-center text-sm text-muted-foreground">
              {emptyMessage}
            </p>
          ) : (
            filtered.map((option, index) => (
              <button
                key={option.value}
                id={`${id}-option-${index}`}
                role="option"
                aria-selected={
                  option.value === selectedValue
                }
                type="button"
                onMouseEnter={() => setActiveIndex(index)}
                onMouseDown={(event) =>
                  event.preventDefault()
                }
                onClick={() => choose(option)}
                className={[
                  "flex w-full items-center justify-between",
                  "rounded-sm px-3 py-2 text-left text-sm",
                  index === activeIndex
                    ? "bg-accent text-accent-foreground"
                    : "hover:bg-accent",
                ].join(" ")}
              >
                <span>{option.label}</span>
                {option.value === selectedValue && (
                  <Check className="size-4" />
                )}
              </button>
            ))
          )}
        </div>
      )}
    </div>
  );
}

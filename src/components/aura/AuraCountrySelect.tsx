
"use client";

import * as React from "react";
import {
  getCountries,
  getCountryCallingCode,
} from "react-phone-number-input";
import es from "react-phone-number-input/locale/es.json";
import { Check, ChevronDown, Search } from "lucide-react";

type CountryOption = {
  value: string;
  label: string;
};

type AuraCountrySelectProps = {
  value?: string;
  onChange: (country?: string) => void;
  options: CountryOption[];
  disabled?: boolean;
};

export function AuraCountrySelect({
  value,
  onChange,
  options,
  disabled,
}: AuraCountrySelectProps) {
  const [open, setOpen] = React.useState(false);
  const [search, setSearch] = React.useState("");
  const containerRef = React.useRef<HTMLDivElement>(null);
  const searchRef = React.useRef<HTMLInputElement>(null);

  const countries = React.useMemo(() => {
    const available = new Set(getCountries());

    return options
      .filter((option) => option.value && available.has(option.value as never))
      .map((option) => ({
        ...option,
        label:
          (es as Record<string, string>)[option.value] ||
          option.label,
        prefix: getCountryCallingCode(option.value as never),
      }));
  }, [options]);

  const selected = countries.find((country) => country.value === value);

  const filtered = countries.filter((country) => {
    const query = search.trim().toLocaleLowerCase("es");

    return (
      country.label.toLocaleLowerCase("es").includes(query) ||
      country.prefix.includes(query) ||
      country.value.toLowerCase().includes(query)
    );
  });

  React.useEffect(() => {
    if (!open) return;

    searchRef.current?.focus();

    const closeOnOutsideClick = (event: PointerEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    document.addEventListener("pointerdown", closeOnOutsideClick);

    return () =>
      document.removeEventListener("pointerdown", closeOnOutsideClick);
  }, [open]);

  return (
    <div ref={containerRef} className="relative shrink-0">
      <button
        type="button"
        disabled={disabled}
        aria-label="Seleccionar país"
        aria-expanded={open}
        aria-haspopup="listbox"
        onClick={() => {
          setSearch("");
          setOpen((previous) => !previous);
        }}
        className="flex h-9 items-center gap-2 rounded-lg px-2 text-sm text-[var(--aura-text)] transition-colors hover:bg-[var(--aura-surface)] disabled:opacity-50"
      >
        <span className="text-lg">
          {selected
            ? String.fromCodePoint(
                ...selected.value
                  .toUpperCase()
                  .split("")
                  .map((letter) => 127397 + letter.charCodeAt(0))
              )
            : "🌐"}
        </span>

        <span className="font-medium">
          {selected ? `+${selected.prefix}` : "+"}
        </span>

        <ChevronDown size={14} className="text-[var(--aura-text-secondary)]" />
      </button>

      {open && (
        <div
          role="dialog"
          aria-label="Seleccionar país"
          className="absolute left-0 top-full z-[100] mt-2 w-[min(320px,calc(100vw-32px))] overflow-hidden rounded-2xl border border-[var(--aura-border)] bg-[var(--aura-surface-raised)] shadow-2xl"
        >
          <div className="flex items-center gap-2 border-b border-[var(--aura-border)] px-3 py-3">
            <Search size={17} className="text-[var(--aura-text-secondary)]" />
            <input
              ref={searchRef}
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Escape") setOpen(false);
              }}
              placeholder="Buscar país o prefijo"
              aria-label="Buscar país"
              className="w-full bg-transparent text-sm text-[var(--aura-text)] outline-none placeholder:text-[var(--aura-text-secondary)]"
            />
          </div>

          <div className="max-h-64 overflow-y-auto p-2">
            {filtered.length === 0 && (
              <p className="px-3 py-5 text-center text-sm text-[var(--aura-text-secondary)]">
                No encontramos ese país.
              </p>
            )}

            {filtered.map((country) => {
              const flag = String.fromCodePoint(
                ...country.value
                  .toUpperCase()
                  .split("")
                  .map((letter) => 127397 + letter.charCodeAt(0))
              );

              return (
                <button
                  key={country.value}
                  type="button"
                  role="option"
                  aria-selected={country.value === value}
                  onClick={() => {
                    onChange(country.value);
                    setOpen(false);
                    setSearch("");
                  }}
                  className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm text-[var(--aura-text)] transition-colors hover:bg-[var(--aura-surface)]"
                >
                  <span className="text-lg">{flag}</span>
                  <span className="min-w-0 flex-1 truncate">
                    {country.label}
                  </span>
                  <span className="text-[var(--aura-text-secondary)]">
                    +{country.prefix}
                  </span>
                  {country.value === value && (
                    <Check size={15} className="text-[var(--aura-primary)]" />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

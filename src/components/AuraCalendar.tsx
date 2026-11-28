"use client";

import { useState } from "react";
import type { DateRange } from "react-day-picker";
import { es } from "react-day-picker/locale";

import { Calendar } from "@/components/ui/calendar";
import {
  Combobox,
  ComboboxInput,
  ComboboxContent,
  ComboboxList,
  ComboboxItem,
  ComboboxEmpty,
} from "@/components/ui/combobox";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";

const meses = [
  "Enero", "Febrero", "Marzo", "Abril",
  "Mayo", "Junio", "Julio", "Agosto",
  "Septiembre", "Octubre", "Noviembre", "Diciembre",
];

type PropsComunes = {
  minYear?: number;
  maxYear?: number;
  initialMonth?: Date;
  month?: Date;
  onMonthChange?: (month: Date) => void;
  highlightedRange?: DateRange;
};

type AuraCalendarProps =
  | (PropsComunes & {
      mode: "single";
      selected?: Date;
      onSelect?: (date: Date | undefined) => void;
    })
  | (PropsComunes & {
      mode: "range";
      selected?: DateRange;
      onSelect?: (range: DateRange | undefined) => void;
    });

function compararDia(a: Date, b: Date) {
  return (
    new Date(a.getFullYear(), a.getMonth(), a.getDate()).getTime() -
    new Date(b.getFullYear(), b.getMonth(), b.getDate()).getTime()
  );
}

export function AuraCalendar(props: AuraCalendarProps) {
  const {
    minYear = 1900,
    maxYear = 2100,
    highlightedRange,
  } = props;

  const fechaSeleccionada =
    props.mode === "single"
      ? props.selected
      : props.selected?.from;

  const [mesInterno, setMesInterno] = useState(
    props.initialMonth ??
      fechaSeleccionada ??
      new Date(minYear, 0, 1)
  );

  const mesVisible = props.month ?? mesInterno;

  const [busquedaAnio, setBusquedaAnio] = useState("");

  const anios = Array.from(
    { length: Math.max(0, maxYear - minYear + 1) },
    (_, indice) => String(maxYear - indice)
  );

  const aniosFiltrados = anios.filter((anio) =>
    anio.includes(busquedaAnio)
  );

  function actualizarMes(fecha: Date) {
    const nuevoMes = new Date(
      fecha.getFullYear(),
      fecha.getMonth(),
      1
    );

    if (
      nuevoMes.getFullYear() < minYear ||
      nuevoMes.getFullYear() > maxYear
    ) {
      return;
    }

    setMesInterno(nuevoMes);
    props.onMonthChange?.(nuevoMes);
  }

  function cambiarAnio(anio: number) {
    actualizarMes(new Date(anio, mesVisible.getMonth(), 1));
    setBusquedaAnio("");
  }

  function cambiarMes(mes: number) {
    actualizarMes(
      new Date(mesVisible.getFullYear(), mes, 1)
    );
  }

  const modificadores = highlightedRange
    ? {
        auraDentroRango: (dia: Date) =>
          Boolean(
            highlightedRange.from &&
            highlightedRange.to &&
            compararDia(dia, highlightedRange.from) >= 0 &&
            compararDia(dia, highlightedRange.to) <= 0
          ),
        auraInicioRango: (dia: Date) =>
          Boolean(
            highlightedRange.from &&
            compararDia(dia, highlightedRange.from) === 0
          ),
        auraFinRango: (dia: Date) =>
          Boolean(
            highlightedRange.to &&
            compararDia(dia, highlightedRange.to) === 0
          ),
      }
    : undefined;

  const estilosModificadores = {
    auraDentroRango:
      "bg-primary/15 rounded-md",
    auraInicioRango:
      "!bg-primary !text-primary-foreground rounded-md",
    auraFinRango:
      "!bg-primary !text-primary-foreground rounded-md",
  };

  return (
    <div className="w-fit max-w-full">
      <div className="mb-3 flex items-end gap-1.5">
        <div className="w-[80px] min-w-0 space-y-1">
          <span className="text-xs text-muted-foreground">
            Año
          </span>

          <Combobox
            items={aniosFiltrados}
            value={String(mesVisible.getFullYear())}
            inputValue={busquedaAnio}
            onInputValueChange={setBusquedaAnio}
            onValueChange={(anio) => {
              if (anio) cambiarAnio(Number(anio));
            }}
          >
            <ComboboxInput
              placeholder={String(mesVisible.getFullYear())}
              className="w-full"
            />

            <ComboboxContent>
              <ComboboxEmpty>
                Sin resultados
              </ComboboxEmpty>

              <ComboboxList>
                {aniosFiltrados.map((anio) => (
                  <ComboboxItem key={anio} value={anio}>
                    {anio}
                  </ComboboxItem>
                ))}
              </ComboboxList>
            </ComboboxContent>
          </Combobox>
        </div>

        <div className="w-[116px] min-w-0 space-y-1">
          <span className="text-xs text-muted-foreground">
            Mes
          </span>

          <Select
            value={String(mesVisible.getMonth())}
            onValueChange={(mes) => {
              if (mes !== null) cambiarMes(Number(mes));
            }}
          >
            <SelectTrigger className="w-full">
              <SelectValue>
                {meses[mesVisible.getMonth()]}
              </SelectValue>
            </SelectTrigger>

            <SelectContent>
              {meses.map((mes, indice) => (
                <SelectItem key={mes} value={String(indice)}>
                  {mes}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {props.mode === "single" ? (
        <Calendar
          mode="single"
          locale={es}
          today={new Date(2026, 0, 1)}
          selected={props.selected}
          onSelect={props.onSelect}
          month={mesVisible}
          onMonthChange={actualizarMes}
          startMonth={new Date(minYear, 0, 1)}
          endMonth={new Date(maxYear, 11, 31)}
          showOutsideDays={false}
          modifiers={modificadores}
          modifiersClassNames={estilosModificadores}
          className="p-0"
        />
      ) : (
        <Calendar
          mode="range"
          locale={es}
          today={new Date(2026, 0, 1)}
          selected={props.selected}
          onSelect={props.onSelect}
          month={mesVisible}
          onMonthChange={actualizarMes}
          startMonth={new Date(minYear, 0, 1)}
          endMonth={new Date(maxYear, 11, 31)}
          showOutsideDays={false}
          modifiers={modificadores}
          modifiersClassNames={estilosModificadores}
          className="p-0"
        />
      )}
    </div>
  );
}

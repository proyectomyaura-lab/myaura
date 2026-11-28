
"use client";

import { useId, useState } from "react";
import { CalendarDays } from "lucide-react";

import { AuraCalendar } from "@/components/AuraCalendar";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

type AuraDatePickerProps = {
  value?: Date;
  onChange?: (date: Date | undefined) => void;
  minYear?: number;
  maxYear?: number;
  placeholder?: string;
};

function formatearFecha(date: Date): string {
  return [
    String(date.getDate()).padStart(2, "0"),
    String(date.getMonth() + 1).padStart(2, "0"),
    date.getFullYear(),
  ].join("/");
}

function interpretarFecha(texto: string): Date | undefined {
  const limpio = texto.replace(/\D/g, "");

  if (limpio.length !== 8) return undefined;

  const dia = Number(limpio.slice(0, 2));
  const mes = Number(limpio.slice(2, 4));
  const anio = Number(limpio.slice(4, 8));

  if (
    anio < 100 ||
    mes < 1 ||
    mes > 12 ||
    dia < 1 ||
    dia > 31
  ) {
    return undefined;
  }

  const fecha = new Date(anio, mes - 1, dia);

  if (
    fecha.getFullYear() !== anio ||
    fecha.getMonth() !== mes - 1 ||
    fecha.getDate() !== dia
  ) {
    return undefined;
  }

  return fecha;
}

export function AuraDatePicker({
  value,
  onChange,
  minYear = 1900,
  maxYear = 2100,
  placeholder = "DD/MM/AAAA",
}: AuraDatePickerProps) {
  const errorId = useId();

  const [fechaInterna, setFechaInterna] = useState<
    Date | undefined
  >();

  const fecha = value ?? fechaInterna;

  const [texto, setTexto] = useState(
    fecha ? formatearFecha(fecha) : ""
  );

  const [abierto, setAbierto] = useState(false);
  const [fechaTocada, setFechaTocada] = useState(false);

  const [mesVisible, setMesVisible] = useState(
    fecha ?? new Date(2026, 0, 1)
  );

  function actualizarFecha(nuevaFecha: Date | undefined) {
    setFechaInterna(nuevaFecha);
    setTexto(
      nuevaFecha ? formatearFecha(nuevaFecha) : ""
    );
    setFechaTocada(false);
    onChange?.(nuevaFecha);

    if (nuevaFecha) {
      setMesVisible(nuevaFecha);
    }
  }

  function cambiarTexto(nuevoTexto: string) {
    const permitido = nuevoTexto
      .replace(/[^0-9/-]/g, "")
      .slice(0, 10);

    setTexto(permitido);

    const fechaInterpretada = interpretarFecha(permitido);

    if (
      fechaInterpretada &&
      fechaInterpretada.getFullYear() >= minYear &&
      fechaInterpretada.getFullYear() <= maxYear
    ) {
      setFechaInterna(fechaInterpretada);
      setMesVisible(fechaInterpretada);
      onChange?.(fechaInterpretada);
    } else {
      setFechaInterna(undefined);
      onChange?.(undefined);
    }
  }

  const fechaInterpretada = interpretarFecha(texto);

  const fechaValida =
    fechaInterpretada !== undefined &&
    fechaInterpretada.getFullYear() >= minYear &&
    fechaInterpretada.getFullYear() <= maxYear;

  const fechaInvalida =
    fechaTocada && texto.length > 0 && !fechaValida;

  return (
    <div className="w-full max-w-sm space-y-1">
      <div className="flex items-center gap-2">
        <Input
          value={texto}
          placeholder={placeholder}
          inputMode="numeric"
          maxLength={10}
          onChange={(e) => cambiarTexto(e.target.value)}
          onBlur={() => {
            setFechaTocada(true);

            if (fechaValida && fechaInterpretada) {
              setTexto(formatearFecha(fechaInterpretada));
            }
          }}
          aria-label="Fecha en formato día, mes y año"
          aria-invalid={fechaInvalida}
          aria-describedby={
            fechaInvalida ? errorId : undefined
          }
        />

        <Popover
          open={abierto}
          onOpenChange={(nuevoEstado) => {
            setAbierto(nuevoEstado);

            if (nuevoEstado && fecha) {
              setMesVisible(fecha);
            }
          }}
        >
          <PopoverTrigger
            render={
              <Button
                variant="outline"
                size="icon"
                aria-label="Abrir calendario"
              />
            }
          >
            <CalendarDays className="size-4" />
          </PopoverTrigger>

          <PopoverContent
            align="end"
            className="w-auto max-w-[calc(100vw-2rem)] p-3"
          >
            <AuraCalendar
              key={`${mesVisible.getFullYear()}-${mesVisible.getMonth()}`}
              mode="single"
              selected={fecha}
              onSelect={(nuevaFecha) => {
                actualizarFecha(nuevaFecha);

                if (nuevaFecha) {
                  setAbierto(false);
                }
              }}
              initialMonth={mesVisible}
              minYear={minYear}
              maxYear={maxYear}
            />
          </PopoverContent>
        </Popover>
      </div>

      {fechaInvalida && (
        <p
          id={errorId}
          role="alert"
          className="text-sm text-destructive"
        >
          Ingresa una fecha válida entre los años{" "}
          {minYear} y {maxYear}.
        </p>
      )}
    </div>
  );
}

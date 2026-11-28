
"use client";

import { useId, useState } from "react";
import { CalendarDays } from "lucide-react";
import type { DateRange } from "react-day-picker";

import { AuraCalendar } from "@/components/AuraCalendar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

type AuraDateRangePickerProps = {
  value?: DateRange;
  onChange?: (range: DateRange | undefined) => void;
  minYear?: number;
  maxYear?: number;
};

function fechaParaInput(fecha?: Date): string {
  if (!fecha) return "";

  return [
    String(fecha.getDate()).padStart(2, "0"),
    String(fecha.getMonth() + 1).padStart(2, "0"),
    fecha.getFullYear(),
  ].join("/");
}

function fechaBreve(fecha?: Date): string {
  if (!fecha) return "Seleccionar";

  return fecha.toLocaleDateString("es-CL", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function interpretarFecha(
  texto: string,
  minYear: number,
  maxYear: number
): Date | undefined {
  if (!/^(\d{8}|\d{2}([/-])\d{2}\2\d{4})$/.test(texto)) {
    return undefined;
  }

  const digitos = texto.replace(/\D/g, "");
  const dia = Number(digitos.slice(0, 2));
  const mes = Number(digitos.slice(2, 4));
  const anio = Number(digitos.slice(4, 8));

  if (
    anio < minYear ||
    anio > maxYear ||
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

function compararFechas(a: Date, b: Date): number {
  return (
    new Date(a.getFullYear(), a.getMonth(), a.getDate()).getTime() -
    new Date(b.getFullYear(), b.getMonth(), b.getDate()).getTime()
  );
}

export function AuraDateRangePicker({
  value,
  onChange,
  minYear = 1900,
  maxYear = 2100,
}: AuraDateRangePickerProps) {
  const id = useId();

  const [rangoInterno, setRangoInterno] = useState<
    DateRange | undefined
  >();

  const rango = value ?? rangoInterno;

  const [borrador, setBorrador] = useState<
    DateRange | undefined
  >();

  const [abierto, setAbierto] = useState(false);
  const [textoDesde, setTextoDesde] = useState("");
  const [textoHasta, setTextoHasta] = useState("");

  const [campoTocado, setCampoTocado] = useState<
    "desde" | "hasta" | null
  >(null);

  // Fechas fijas de inicio para evitar new Date() durante
  // el prerenderizado de Next.js 16.4.
  const [mesDesde, setMesDesde] = useState(
    new Date(2026, 0, 1)
  );
  const [mesHasta, setMesHasta] = useState(
    new Date(2026, 1, 1)
  );

  const desdeValida = interpretarFecha(
    textoDesde,
    minYear,
    maxYear
  );

  const hastaValida = interpretarFecha(
    textoHasta,
    minYear,
    maxYear
  );

  const ordenValido =
    desdeValida !== undefined &&
    hastaValida !== undefined &&
    compararFechas(desdeValida, hastaValida) <= 0;

  const errorDesde =
    campoTocado === "desde" &&
    textoDesde.length > 0 &&
    !desdeValida;

  const errorHasta =
    campoTocado === "hasta" &&
    textoHasta.length > 0 &&
    !hastaValida;

  const errorOrden =
    desdeValida !== undefined &&
    hastaValida !== undefined &&
    !ordenValido;

  function abrirSelector() {
    setBorrador(rango);
    setTextoDesde(fechaParaInput(rango?.from));
    setTextoHasta(fechaParaInput(rango?.to));
    setCampoTocado(null);

    const mesInicial = rango?.from ?? new Date();
    const mesFinal = rango?.to ?? new Date(
      mesInicial.getFullYear(),
      mesInicial.getMonth() + 1,
      1
    );

    setMesDesde(mesInicial);
    setMesHasta(mesFinal);
    setAbierto(true);
  }

  function cambiarFechaManual(
    campo: "desde" | "hasta",
    nuevoTexto: string
  ) {
    const permitido = nuevoTexto
      .replace(/[^0-9/-]/g, "")
      .slice(0, 10);

    const fecha = interpretarFecha(
      permitido,
      minYear,
      maxYear
    );

    setCampoTocado(null);

    if (campo === "desde") {
      setTextoDesde(permitido);
      setBorrador((actual) => ({
        from: fecha,
        to: actual?.to,
      }));

      if (fecha) setMesDesde(fecha);
    } else {
      setTextoHasta(permitido);
      setBorrador((actual) => ({
        from: actual?.from,
        to: fecha,
      }));

      if (fecha) setMesHasta(fecha);
    }
  }

  function finalizarEdicion(campo: "desde" | "hasta") {
    setCampoTocado(campo);

    if (campo === "desde" && desdeValida) {
      setTextoDesde(fechaParaInput(desdeValida));
    }

    if (campo === "hasta" && hastaValida) {
      setTextoHasta(fechaParaInput(hastaValida));
    }
  }

  function seleccionarDesde(fecha: Date | undefined) {
    setBorrador((actual) => ({
      from: fecha,
      to: actual?.to,
    }));

    setTextoDesde(fechaParaInput(fecha));
    setCampoTocado(null);
  }

  function seleccionarHasta(fecha: Date | undefined) {
    setBorrador((actual) => ({
      from: actual?.from,
      to: fecha,
    }));

    setTextoHasta(fechaParaInput(fecha));
    setCampoTocado(null);
  }

  function limpiarRango() {
    setBorrador(undefined);
    setTextoDesde("");
    setTextoHasta("");
    setCampoTocado(null);
  }

  function aplicarRango() {
    if (!desdeValida || !hastaValida || !ordenValido) {
      return;
    }

    const nuevoRango: DateRange = {
      from: desdeValida,
      to: hastaValida,
    };

    setRangoInterno(nuevoRango);
    onChange?.(nuevoRango);
    setAbierto(false);
  }

  return (
    <div className="w-full max-w-md">
      <Popover
        open={abierto}
        onOpenChange={(nuevoEstado) => {
          if (nuevoEstado) abrirSelector();
          else setAbierto(false);
        }}
      >
        <PopoverTrigger
          render={
            <Button
              type="button"
              variant="outline"
              className="h-auto w-full justify-start gap-3 px-4 py-3"
            />
          }
        >
          <CalendarDays className="size-5 shrink-0" />

          <span className="grid flex-1 grid-cols-2 gap-3 text-left">
            <span>
              <span className="block text-xs text-muted-foreground">
                Desde
              </span>
              <span className="text-sm font-medium">
                {fechaBreve(rango?.from)}
              </span>
            </span>

            <span>
              <span className="block text-xs text-muted-foreground">
                Hasta
              </span>
              <span className="text-sm font-medium">
                {fechaBreve(rango?.to)}
              </span>
            </span>
          </span>
        </PopoverTrigger>

        <PopoverContent
  align="start"
  className="max-h-[85dvh] w-[min(320px,calc(100vw-2rem))] overflow-y-auto p-3"
>
          <div className="mb-4">
            <p className="font-semibold">
              Seleccionar período
            </p>
            <p className="text-xs text-muted-foreground">
              Selecciona las fechas de inicio y término.
            </p>
          </div>

          <div className="space-y-5">
            <section className="space-y-2">
              <p className="text-sm font-medium">
                Fecha de inicio
              </p>

              <AuraCalendar
                mode="single"
                selected={borrador?.from}
                onSelect={seleccionarDesde}
                month={mesDesde}
                onMonthChange={setMesDesde}
                highlightedRange={borrador}
                minYear={minYear}
                maxYear={maxYear}
              />
            </section>

            <div className="border-t" />

            <section className="space-y-2">
              <p className="text-sm font-medium">
                Fecha de término
              </p>

              <AuraCalendar
                mode="single"
                selected={borrador?.to}
                onSelect={seleccionarHasta}
                month={mesHasta}
                onMonthChange={setMesHasta}
                highlightedRange={borrador}
                minYear={minYear}
                maxYear={maxYear}
              />
            </section>
          </div>

          <div className="mt-4 grid min-w-0 grid-cols-2 gap-2 rounded-lg bg-muted p-2">
            <div className="min-w-0 space-y-1">
              <label
                htmlFor={`${id}-desde`}
                className="text-xs text-muted-foreground"
              >
                Desde
              </label>

              <Input
                id={`${id}-desde`}
                value={textoDesde}
                placeholder="DD/MM/AAAA"
                inputMode="numeric"
                maxLength={10}
                onChange={(e) =>
                  cambiarFechaManual("desde", e.target.value)
                }
                onBlur={() => finalizarEdicion("desde")}
                aria-invalid={errorDesde}
                className="w-full min-w-0 bg-background px-2 text-xs"
              />
            </div>

            <div className="min-w-0 space-y-1">
              <label
                htmlFor={`${id}-hasta`}
                className="text-xs text-muted-foreground"
              >
                Hasta
              </label>

              <Input
                id={`${id}-hasta`}
                value={textoHasta}
                placeholder="DD/MM/AAAA"
                inputMode="numeric"
                maxLength={10}
                onChange={(e) =>
                  cambiarFechaManual("hasta", e.target.value)
                }
                onBlur={() => finalizarEdicion("hasta")}
                aria-invalid={errorHasta}
                className="w-full min-w-0 bg-background px-2 text-xs"
              />
            </div>
          </div>

          {(errorDesde || errorHasta) && (
            <p
              role="alert"
              className="mt-2 text-sm text-destructive"
            >
              Ingresa una fecha válida entre los años{" "}
              {minYear} y {maxYear}.
            </p>
          )}

          {errorOrden && (
            <p
              role="alert"
              className="mt-2 text-sm text-destructive"
            >
              La fecha de término no puede ser anterior
              a la fecha de inicio.
            </p>
          )}

          <div className="mt-4 flex justify-between gap-3">
            <Button
              type="button"
              variant="ghost"
              onClick={limpiarRango}
            >
              Limpiar
            </Button>

            <Button
              type="button"
              disabled={!ordenValido}
              onClick={aplicarRango}
            >
              Aplicar
            </Button>
          </div>
        </PopoverContent>
      </Popover>
    </div>
  );
}

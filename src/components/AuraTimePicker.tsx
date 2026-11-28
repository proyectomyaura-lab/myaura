
"use client";

import { useRef, useState } from "react";
import { Clock3 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

type AuraTimePickerProps = {
  value?: string;
  onChange?: (value: string | undefined) => void;
  placeholder?: string;
};

function validarHora(texto: string): boolean {
  if (!/^\d{2}:\d{2}$/.test(texto)) return false;

  const [hora, minuto] = texto.split(":").map(Number);

  return hora >= 0 && hora <= 23 && minuto >= 0 && minuto <= 59;
}

function normalizarHora(texto: string): string | undefined {
  const digitos = texto.replace(/\D/g, "");

  if (digitos.length !== 4) return undefined;

  const normalizada = `${digitos.slice(0, 2)}:${digitos.slice(2)}`;

  return validarHora(normalizada) ? normalizada : undefined;
}

function Rueda({
  valor,
  maximo,
  etiqueta,
  onChange,
}: {
  valor: number;
  maximo: number;
  etiqueta: string;
  onChange: (valor: number) => void;
}) {
  const inicioY = useRef<number | null>(null);

  function mover(delta: number) {
    onChange(Math.max(0, Math.min(maximo, valor + delta)));
  }

  function manejarRueda(evento: React.WheelEvent<HTMLDivElement>) {
    evento.preventDefault();
    mover(evento.deltaY > 0 ? 1 : -1);
  }

  function iniciarToque(evento: React.TouchEvent<HTMLDivElement>) {
    inicioY.current = evento.touches[0].clientY;
  }

  function terminarToque(evento: React.TouchEvent<HTMLDivElement>) {
    if (inicioY.current === null) return;

    const diferencia = inicioY.current - evento.changedTouches[0].clientY;

    if (Math.abs(diferencia) >= 15) {
      const pasos = Math.max(1, Math.round(Math.abs(diferencia) / 35));
      mover(diferencia > 0 ? pasos : -pasos);
    }

    inicioY.current = null;
  }

  return (
    <div className="flex flex-col items-center gap-1">
      <span className="text-xs text-muted-foreground">{etiqueta}</span>

      <Button
        type="button"
        size="icon"
        variant="ghost"
        disabled={valor === 0}
        onClick={() => mover(-1)}
        aria-label={`Disminuir ${etiqueta}`}
      >
        <span className="text-lg">⌃</span>
      </Button>

      <div
        className="flex w-20 touch-none select-none flex-col items-center gap-1"
        onWheel={manejarRueda}
        onTouchStart={iniciarToque}
        onTouchEnd={terminarToque}
        aria-label={`Rueda de ${etiqueta}`}
      >
        <span className="h-6 text-sm tabular-nums text-muted-foreground">
          {valor > 0 ? String(valor - 1).padStart(2, "0") : "—"}
        </span>

        <div className="flex h-14 w-full items-center justify-center rounded-lg bg-muted text-2xl font-semibold tabular-nums">
          {String(valor).padStart(2, "0")}
        </div>

        <span className="h-6 text-sm tabular-nums text-muted-foreground">
          {valor < maximo ? String(valor + 1).padStart(2, "0") : "—"}
        </span>
      </div>

      <Button
        type="button"
        size="icon"
        variant="ghost"
        disabled={valor === maximo}
        onClick={() => mover(1)}
        aria-label={`Aumentar ${etiqueta}`}
      >
        <span className="text-lg">⌄</span>
      </Button>
    </div>
  );
}

export function AuraTimePicker({
  value,
  onChange,
  placeholder = "HH:MM",
}: AuraTimePickerProps) {
  const [horaInterna, setHoraInterna] = useState("");
  const [tocado, setTocado] = useState(false);
  const [abierto, setAbierto] = useState(false);

  const texto = value ?? horaInterna;
  const horaNormalizada = normalizarHora(texto);

  const invalido = tocado && texto.length > 0 && !horaNormalizada;

  const [horaRueda, setHoraRueda] = useState(12);
  const [minutoRueda, setMinutoRueda] = useState(0);

  function cambiarTexto(nuevoTexto: string) {
    const permitido = nuevoTexto.replace(/[^\d:]/g, "").slice(0, 5);

    setHoraInterna(permitido);
    setTocado(false);

    onChange?.(normalizarHora(permitido));
  }

  function finalizarEdicion() {
    setTocado(true);

    if (horaNormalizada) {
      setHoraInterna(horaNormalizada);
      onChange?.(horaNormalizada);
    }
  }

  function abrirRuedas() {
    if (horaNormalizada) {
      const [h, m] = horaNormalizada.split(":").map(Number);
      setHoraRueda(h);
      setMinutoRueda(m);
    }

    setAbierto(true);
  }

  function confirmarHora() {
    const nuevaHora = `${String(horaRueda).padStart(2, "0")}:${String(
      minutoRueda
    ).padStart(2, "0")}`;

    setHoraInterna(nuevaHora);
    setTocado(false);
    onChange?.(nuevaHora);
    setAbierto(false);
  }

  return (
    <div className="w-full max-w-sm space-y-1">
      <div className="flex items-center gap-2">
        <Input
          value={texto}
          placeholder={placeholder}
          inputMode="numeric"
          maxLength={5}
          onChange={(evento) => cambiarTexto(evento.target.value)}
          onBlur={finalizarEdicion}
          aria-label="Hora en formato de 24 horas"
          aria-invalid={invalido}
          aria-describedby={invalido ? "aura-hora-error" : undefined}
        />

        <Popover open={abierto} onOpenChange={setAbierto}>
          <PopoverTrigger
            render={
              <Button
                type="button"
                variant="outline"
                size="icon"
                aria-label="Abrir selector de hora"
                onClick={abrirRuedas}
              />
            }
          >
            <Clock3 className="size-4" />
          </PopoverTrigger>

          <PopoverContent align="end" className="w-auto p-4">
            <div className="flex items-center justify-center gap-3">
              <Rueda
                etiqueta="Horas"
                valor={horaRueda}
                maximo={23}
                onChange={setHoraRueda}
              />

              <span className="mt-5 text-2xl font-bold">:</span>

              <Rueda
                etiqueta="Minutos"
                valor={minutoRueda}
                maximo={59}
                onChange={setMinutoRueda}
              />
            </div>

            <Button
              type="button"
              className="mt-4 w-full"
              onClick={confirmarHora}
            >
              Confirmar hora
            </Button>
          </PopoverContent>
        </Popover>
      </div>

      {invalido && (
        <p
          id="aura-hora-error"
          role="alert"
          className="text-sm text-destructive"
        >
          Ingresa una hora válida entre 00:00 y 23:59.
        </p>
      )}
    </div>
  );
}

"use client";

import { useState } from "react";
import {
  ChevronDown,
  Plus,
  UserRound,
  PawPrint,
} from "lucide-react";

import { Button } from "@/components/ui/button";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

type TipoAura = "persona" | "mascota" | null;

export default function SplitButtonShowcase() {
  const [tipoSeleccionado, setTipoSeleccionado] =
    useState<TipoAura>(null);

  const [ultimaAccion, setUltimaAccion] =
    useState<string | null>(null);

  const IconoSeleccionado =
    tipoSeleccionado === "persona"
      ? UserRound
      : tipoSeleccionado === "mascota"
        ? PawPrint
        : ChevronDown;

  function crearAura() {
    const tipo =
      tipoSeleccionado === "persona"
        ? "Persona"
        : tipoSeleccionado === "mascota"
          ? "Mascota"
          : "Sin especificar";

    setUltimaAccion(`Crear Aura · ${tipo}`);
  }

  return (
    <div className="space-y-5">
      <div className="inline-flex items-stretch">
        <Button
          type="button"
          className="rounded-r-none"
          onClick={crearAura}
        >
          <Plus />
          Crear Aura
        </Button>

        <DropdownMenu>
          <DropdownMenuTrigger
            render={
              <Button
                type="button"
                aria-label="Seleccionar tipo de Aura"
                title="Seleccionar tipo de Aura"
                className="rounded-l-none border-l border-primary-foreground/30 px-3"
              >
                <IconoSeleccionado size={18} />
              </Button>
            }
          />

          <DropdownMenuContent align="end">
            <DropdownMenuItem
              onClick={() => {
                setTipoSeleccionado("persona");
                setUltimaAccion(null);
              }}
            >
              <UserRound />
              Persona
            </DropdownMenuItem>

            <DropdownMenuItem
              onClick={() => {
                setTipoSeleccionado("mascota");
                setUltimaAccion(null);
              }}
            >
              <PawPrint />
              Mascota
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <p
        className="text-sm text-muted-foreground"
        role="status"
      >
        {ultimaAccion ??
          (tipoSeleccionado
            ? `Tipo seleccionado: ${
                tipoSeleccionado === "persona"
                  ? "Persona"
                  : "Mascota"
              }`
            : "Selecciona el tipo de Aura.")}
      </p>
    </div>
  );
}
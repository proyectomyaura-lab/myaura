
"use client";

import { useState } from "react";
import { UserRound, PawPrint, List, LayoutGrid } from "lucide-react";
import { Button } from "@/components/ui/button";

type TipoAura = "persona" | "mascota";
type Vista = "lista" | "cuadricula";

export default function SelectionControlsShowcase() {
  const [tipoAura, setTipoAura] = useState<TipoAura>("persona");
  const [vista, setVista] = useState<Vista>("lista");

  return (
    <div className="grid max-w-4xl gap-8 md:grid-cols-2">
      <div className="space-y-4">
        <h3 className="font-semibold">
          DS-046 · Botones radio
        </h3>

        <p className="text-sm text-muted-foreground">
          Selección exclusiva entre varias opciones.
        </p>

        <fieldset className="space-y-3">
          <legend className="text-sm font-medium">
            Tipo de Aura
          </legend>

          <label className="flex cursor-pointer items-center gap-3">
            <input
              type="radio"
              name="tipo-aura-demo"
              value="persona"
              checked={tipoAura === "persona"}
              onChange={() => setTipoAura("persona")}
              className="accent-primary"
            />
            <UserRound size={18} />
            Persona
          </label>

          <label className="flex cursor-pointer items-center gap-3">
            <input
              type="radio"
              name="tipo-aura-demo"
              value="mascota"
              checked={tipoAura === "mascota"}
              onChange={() => setTipoAura("mascota")}
              className="accent-primary"
            />
            <PawPrint size={18} />
            Mascota
          </label>
        </fieldset>

        <p className="text-sm text-muted-foreground">
          Seleccionado:{" "}
          <strong>
            {tipoAura === "persona" ? "Persona" : "Mascota"}
          </strong>
        </p>
      </div>

      <div className="space-y-4">
        <h3 className="font-semibold">
          DS-048 · Selector segmentado
        </h3>

        <p className="text-sm text-muted-foreground">
          Cambia entre opciones relacionadas sin abrir un menú.
        </p>

        <div
          role="group"
          aria-label="Seleccionar vista"
          className="inline-flex overflow-hidden rounded-lg border border-border"
        >
          <Button
            type="button"
            variant={vista === "lista" ? "default" : "ghost"}
            aria-pressed={vista === "lista"}
            onClick={() => setVista("lista")}
            className="rounded-none"
          >
            <List />
            Lista
          </Button>

          <Button
            type="button"
            variant={
              vista === "cuadricula" ? "default" : "ghost"
            }
            aria-pressed={vista === "cuadricula"}
            onClick={() => setVista("cuadricula")}
            className="rounded-none border-l border-border"
          >
            <LayoutGrid />
            Cuadrícula
          </Button>
        </div>

        <p className="text-sm text-muted-foreground">
          Vista seleccionada:{" "}
          <strong>
            {vista === "lista" ? "Lista" : "Cuadrícula"}
          </strong>
        </p>
      </div>
    </div>
  );
}

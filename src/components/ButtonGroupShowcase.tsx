"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { List, LayoutGrid, Table2 } from "lucide-react";

type Vista = "lista" | "cuadricula" | "tabla";

const opciones = [
  { valor: "lista", nombre: "Lista", Icono: List },
  { valor: "cuadricula", nombre: "Cuadrícula", Icono: LayoutGrid },
  { valor: "tabla", nombre: "Tabla", Icono: Table2 },
] as const;

export default function ButtonGroupShowcase() {
  const [vista, setVista] = useState<Vista>("lista");

  return (
    <div className="space-y-5">
      <div
        role="group"
        aria-label="Seleccionar vista"
        className="inline-flex max-w-full overflow-hidden rounded-lg border border-border"
      >
        {opciones.map(({ valor, nombre, Icono }, indice) => (
          <Button
            key={valor}
            type="button"
            variant={vista === valor ? "default" : "ghost"}
            aria-pressed={vista === valor}
            onClick={() => setVista(valor)}
            className={`rounded-none px-3 sm:px-4 ${
              indice > 0 ? "border-l border-border" : ""
            }`}
          >
            <Icono size={18} />
            <span className="hidden sm:inline">{nombre}</span>
          </Button>
        ))}
      </div>

      <div className="rounded-xl border border-border bg-card p-5">
        <p className="text-sm text-muted-foreground">
          Vista seleccionada
        </p>
        <p className="mt-2 text-lg font-semibold">
          {opciones.find((opcion) => opcion.valor === vista)?.nombre}
        </p>
      </div>
    </div>
  );
}
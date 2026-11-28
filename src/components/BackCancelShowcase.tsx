
"use client";

import { useState } from "react";
import { ArrowLeft, X, Pencil } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function BackCancelShowcase() {
  const [editando, setEditando] = useState(false);
  const [mensaje, setMensaje] = useState(
    "Pantalla de ejemplo. Ninguna acción se ha ejecutado."
  );

  function volver() {
    setMensaje("Simulación: regresar a la pantalla anterior.");
  }

  function cancelar() {
    setEditando(false);
    setMensaje("Edición cancelada. Los cambios se descartaron.");
  }

  function editar() {
    setEditando(true);
    setMensaje("Modo edición activado.");
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center gap-3">
        <Button variant="outline" onClick={volver}>
          <ArrowLeft />
          Volver
        </Button>

        <Button
          variant="ghost"
          size="icon"
          aria-label="Volver"
          title="Volver"
          onClick={volver}
        >
          <ArrowLeft />
        </Button>

        <Button
          variant="outline"
          onClick={cancelar}
          disabled={!editando}
        >
          <X />
          Cancelar
        </Button>

        <Button
          variant="ghost"
          size="icon"
          aria-label="Cancelar"
          title="Cancelar"
          onClick={cancelar}
          disabled={!editando}
        >
          <X />
        </Button>
      </div>

      <div className="rounded-xl border border-border bg-card p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="font-semibold">Formulario de ejemplo</p>
            <p className="mt-1 text-sm text-muted-foreground">
              {editando ? "Modo edición" : "Modo lectura"}
            </p>
          </div>

          <Button
            size="sm"
            variant="secondary"
            onClick={editar}
            disabled={editando}
          >
            <Pencil />
            Editar
          </Button>
        </div>

        <p className="mt-4 text-sm" role="status">
          {mensaje}
        </p>
      </div>
    </div>
  );
}

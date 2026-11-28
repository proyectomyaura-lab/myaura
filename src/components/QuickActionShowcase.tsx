
"use client";

import { useState } from "react";
import {
  Ellipsis,
  Eye,
  Pencil,
  Copy,
  Check,
} from "lucide-react";

import { Button } from "@/components/ui/button";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export default function QuickActionShowcase() {
  const [mensaje, setMensaje] = useState(
    "Selecciona una acción rápida."
  );

  const codigo = "ML-123-456";

  async function copiarCodigo() {
    try {
      await navigator.clipboard.writeText(codigo);
      setMensaje(`Código ${codigo} copiado.`);
    } catch {
      setMensaje("No se pudo copiar el código.");
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-3 rounded-xl border border-border bg-card p-4">
        <div className="min-w-0">
          <p className="font-semibold">Aura de ejemplo</p>
          <p className="text-sm text-muted-foreground">
            {codigo}
          </p>
        </div>

        <DropdownMenu>
          <DropdownMenuTrigger
            render={
              <Button
                type="button"
                variant="outline"
                size="icon"
                aria-label="Acciones rápidas"
                title="Acciones rápidas"
              >
                <Ellipsis />
              </Button>
            }
          />

          <DropdownMenuContent align="end">
            <DropdownMenuItem
              onClick={() =>
                setMensaje("Simulación: ver detalle de Aura.")
              }
            >
              <Eye />
              Ver detalle
            </DropdownMenuItem>

            <DropdownMenuItem
              onClick={() =>
                setMensaje("Simulación: editar Aura.")
              }
            >
              <Pencil />
              Editar
            </DropdownMenuItem>

            <DropdownMenuItem onClick={copiarCodigo}>
              <Copy />
              Copiar código
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <div
        className="flex items-center gap-2 text-sm text-muted-foreground"
        role="status"
        aria-live="polite"
      >
        <Check size={16} />
        {mensaje}
      </div>
    </div>
  );
}

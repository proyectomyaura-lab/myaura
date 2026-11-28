
"use client";

import { useState } from "react";
import { LoaderCircle, Check } from "lucide-react";
import { Button } from "@/components/ui/button";


export default function LoadingButtonShowcase() {
  const [estado, setEstado] = useState<
    "idle" | "loading" | "success"
  >("idle");

  async function simularOperacion() {
    if (estado === "loading") return;

    setEstado("loading");

    await new Promise<void>((resolve) => {
      setTimeout(resolve, 2000);
    });

    setEstado("success");
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center gap-4">
        <Button
          onClick={simularOperacion}
          disabled={estado === "loading"}
          aria-busy={estado === "loading"}
        >
          {estado === "loading" ? (
            <>
              <LoaderCircle className="animate-spin" />
              Procesando...
            </>
          ) : estado === "success" ? (
            <>
              <Check />
              Completado
            </>
          ) : (
            "Guardar cambios"
          )}
        </Button>

        <Button
          variant="outline"
          onClick={() => setEstado("idle")}
          disabled={estado === "loading"}
        >
          Reiniciar
        </Button>
      </div>

      <p className="text-sm text-muted-foreground" role="status">
        {estado === "idle"
          ? "Listo para ejecutar la operación."
          : estado === "loading"
            ? "Operación en curso. El botón está bloqueado."
            : "Operación completada correctamente."}
      </p>
    </div>
  );
}

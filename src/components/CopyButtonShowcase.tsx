
"use client";

import { useEffect, useState } from "react";
import { Check, Copy } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function CopyButtonShowcase() {
  const [copiado, setCopiado] = useState(false);
  const [error, setError] = useState(false);

  const codigoEjemplo = "ML-123-456";

  useEffect(() => {
    if (!copiado) return;

    const timeout = setTimeout(() => {
      setCopiado(false);
    }, 2000);

    return () => clearTimeout(timeout);
  }, [copiado]);

  async function copiarCodigo() {
    try {
      await navigator.clipboard.writeText(codigoEjemplo);
      setCopiado(true);
      setError(false);
    } catch {
      setCopiado(false);
      setError(true);
    }
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center gap-3">
        <div className="rounded-lg border border-border bg-card px-4 py-2 font-mono text-sm">
          {codigoEjemplo}
        </div>

        <Button
          type="button"
          variant="outline"
          onClick={copiarCodigo}
        >
          {copiado ? <Check /> : <Copy />}
          {copiado ? "Copiado" : "Copiar código"}
        </Button>

        <Button
          type="button"
          size="icon"
          variant="outline"
          aria-label={copiado ? "Código copiado" : "Copiar código"}
          title={copiado ? "Copiado" : "Copiar código"}
          onClick={copiarCodigo}
        >
          {copiado ? <Check /> : <Copy />}
        </Button>
      </div>

      <p
        role="status"
        aria-live="polite"
        className="text-sm text-muted-foreground"
      >
        {error
          ? "No se pudo copiar el código."
          : copiado
            ? "Código copiado al portapapeles."
            : "Prueba cualquiera de los dos botones para copiar el código."}
      </p>
    </div>
  );
}

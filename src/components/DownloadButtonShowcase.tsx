
"use client";

import { useState } from "react";
import { Download, Check, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function DownloadButtonShowcase() {
  const [descargado, setDescargado] = useState(false);

  function descargar() {
    const contenido =
      "Código,Tipo,Estado\nML-123-456,RETAIL,Pendiente\nCP-234-567,MASS_PROMO,Disponible\n";

    const blob = new Blob(["\uFEFF", contenido], {
      type: "text/csv;charset=utf-8",
    });

    const url = URL.createObjectURL(blob);
    const enlace = document.createElement("a");

    enlace.href = url;
    enlace.download = "aura-ejemplo.csv";
    document.body.appendChild(enlace);
    enlace.click();
    enlace.remove();

    URL.revokeObjectURL(url);
    setDescargado(true);

    window.setTimeout(() => setDescargado(false), 2000);
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-3">
        <Button onClick={descargar}>
          {descargado ? <Check /> : <Download />}
          {descargado ? "Descarga iniciada" : "Descargar CSV"}
        </Button>

        <Button
          variant="outline"
          size="icon"
          aria-label="Descargar CSV"
          title="Descargar CSV"
          onClick={descargar}
        >
          <Download />
        </Button>
      </div>

      <div className="flex items-center gap-2 text-sm text-muted-foreground">
        <FileText size={18} />
        Archivo de prueba: aura-ejemplo.csv
      </div>
    </div>
  );
}

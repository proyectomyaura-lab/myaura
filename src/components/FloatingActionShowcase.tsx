
"use client";

import { useState } from "react";
import { Plus, X } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function FloatingActionShowcase() {
  const [visible, setVisible] = useState(false);

  return (
    <div className="space-y-4">
      <Button
        variant="outline"
        onClick={() => setVisible(!visible)}
      >
        {visible ? "Ocultar FAB" : "Mostrar FAB"}
      </Button>

      <div className="relative min-h-72 overflow-hidden rounded-xl border border-border bg-muted p-6">
        <p className="max-w-sm text-sm text-muted-foreground">
          Esta área simula una pantalla de myAura.
          El botón flotante permanece en su esquina inferior derecha.
        </p>

        {visible && (
          <Button
            type="button"
            size="icon"
            aria-label="Crear Aura"
            title="Crear Aura"
            onClick={() => setVisible(false)}
            className="absolute bottom-5 right-5 h-14 w-14 rounded-full shadow-lg transition-transform hover:scale-105 active:scale-95"
          >
            <Plus size={26} />
          </Button>
        )}
      </div>

      <p className="text-xs text-muted-foreground">
        El FAB está limitado a esta área de demostración.
        En una pantalla real podrá mantenerse fijo durante el desplazamiento.
      </p>
    </div>
  );
}

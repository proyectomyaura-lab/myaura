
"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { Monitor, Sun, Moon } from "lucide-react";

const opciones = [
  { valor: "system", nombre: "Automático", Icono: Monitor },
  { valor: "light", nombre: "Claro", Icono: Sun },
  { valor: "dark", nombre: "Oscuro", Icono: Moon },
] as const;

export default function ThemeSelector() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className="grid gap-3 sm:grid-cols-3">
      {opciones.map(({ valor, nombre, Icono }) => {
        const seleccionado = mounted && theme === valor;

        return (
          <button
            key={valor}
            type="button"
            disabled={!mounted}
            onClick={() => setTheme(valor)}
            aria-pressed={seleccionado}
            className={`flex items-center justify-center gap-3 rounded-xl border p-5 transition-colors ${
              seleccionado
                ? "border-primary bg-accent text-accent-foreground"
                : "border-border bg-card text-card-foreground hover:bg-muted"
            }`}
          >
            <Icono size={22} strokeWidth={1.75} />
            <span className="font-semibold">{nombre}</span>
          </button>
        );
      })}
    </div>
  );
}


"use client";

import { useState } from "react";

export default function AnimationShowcase() {
  const [activo, setActivo] = useState(false);

  function repetir() {
    setActivo(false);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => setActivo(true));
    });
  }

  return (
    <div className="space-y-6">
      <button
        type="button"
        onClick={repetir}
        className="rounded-lg bg-primary px-5 py-3 font-semibold text-primary-foreground transition-colors hover:opacity-80"
      >
        Reproducir animaciones
      </button>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="rounded-xl border border-border p-6">
          <h3 className="font-semibold">Transición de color</h3>
          <p className="mt-2 text-sm text-muted-foreground">
            Pasa el cursor sobre el elemento.
          </p>
          <div className="mt-5 rounded-lg bg-primary p-5 text-center font-semibold text-primary-foreground transition-colors duration-300 hover:bg-[var(--aura-primary-hover)]">
            Hover · 300 ms
          </div>
        </div>

        <div className="rounded-xl border border-border p-6">
          <h3 className="font-semibold">Desplazamiento</h3>
          <p className="mt-2 text-sm text-muted-foreground">
            Movimiento horizontal de 24 px.
          </p>
          <div
            className={`mt-5 h-12 w-12 rounded-lg bg-primary transition-transform duration-500 ${
              activo ? "translate-x-6" : "translate-x-0"
            }`}
          />
        </div>

        <div className="rounded-xl border border-border p-6">
          <h3 className="font-semibold">Escala</h3>
          <p className="mt-2 text-sm text-muted-foreground">
            Aumento progresivo de tamaño.
          </p>
          <div className="mt-5 flex h-16 items-center justify-center">
            <div
              className={`h-12 w-12 rounded-lg bg-primary transition-transform duration-500 ${
                activo ? "scale-125" : "scale-100"
              }`}
            />
          </div>
        </div>

        <div className="rounded-xl border border-border p-6">
          <h3 className="font-semibold">Aparición gradual</h3>
          <p className="mt-2 text-sm text-muted-foreground">
            Cambio de opacidad.
          </p>
          <div
            className={`mt-5 rounded-lg bg-primary p-4 text-center font-semibold text-primary-foreground transition-opacity duration-700 ${
              activo ? "opacity-100" : "opacity-0"
            }`}
          >
            Contenido visible
          </div>
        </div>
      </div>
    </div>
  );
}

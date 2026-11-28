"use client";

import * as React from "react";
import { AuraButton } from "@/components/aura/AuraButton";
import { createClient } from "@/lib/supabase/client";

export function WorkspaceSignOut() {
  const [busy, setBusy] = React.useState(false);
  const [error, setError] = React.useState("");

  async function handleSignOut() {
    if (busy) return;

    setBusy(true);
    setError("");

    try {
      const supabase = createClient();

      const { error: signOutError } =
        await supabase.auth.signOut();

      if (signOutError) {
        throw signOutError;
      }

      // Navegación completa: evita recuperar el estado
      // anterior del Workspace desde la caché de React.
      window.location.replace("/dev/login");

    } catch {
      setError(
        "No se pudo cerrar sesión. Inténtalo nuevamente."
      );
      setBusy(false);
    }
  }

  return (
    <div className="flex flex-col items-end gap-1">
      <AuraButton
        type="button"
        size="md"
        variant="outline"
        onClick={() => void handleSignOut()}
        disabled={busy}
      >
        {busy ? "Cerrando sesión..." : "Cerrar sesión"}
      </AuraButton>

      {error && (
        <p role="alert" className="text-xs text-red-500">
          {error}
        </p>
      )}
    </div>
  );
}
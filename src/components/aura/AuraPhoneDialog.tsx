"use client";

import * as React from "react";
import { isValidPhoneNumber } from "react-phone-number-input";
import { AuraDialog } from "./AuraDialog";
import { AuraPhoneInput } from "./AuraPhoneInput";
import { AuraButton } from "./AuraButton";

type AuraPhoneDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSave: (phone: string) => void | Promise<void>;
  onSignOut: () => void | Promise<void>;
  loading?: boolean;
};

export function AuraPhoneDialog({ open, onOpenChange, onSave, onSignOut, loading = false }: AuraPhoneDialogProps) {
  const [phone, setPhone] = React.useState("");
  const [saveError, setSaveError] = React.useState<string | null>(null);
  const [isSaving, setIsSaving] = React.useState(false);
  const savingRef = React.useRef(false);
  const valid = isValidPhoneNumber(phone);
  const busy = loading || isSaving;

  async function handleSave() {
    if (!valid || busy || savingRef.current) return;
    savingRef.current = true;
    setIsSaving(true);
    setSaveError(null);
    try {
      await onSave(phone);
      setPhone("");
    } catch (error) {
      setSaveError(error instanceof Error ? error.message : "No fue posible guardar el teléfono. Inténtalo nuevamente.");
    } finally {
      savingRef.current = false;
      setIsSaving(false);
    }
  }

  return (
    <AuraDialog
      open={open}
      onOpenChange={(nextOpen) => {
        if (!nextOpen) { setPhone(""); setSaveError(null); }
        onOpenChange(nextOpen);
      }}
      title="Completar teléfono"
      description="Para utilizar myAura necesitas registrar un número de teléfono, como se indica en los términos y condiciones."
      dismissible={false}
    >
      <AuraPhoneInput value={phone} onChange={(value) => { setPhone(value); setSaveError(null); }} disabled={busy} required />
      {saveError && <p role="alert" className="mt-2 text-sm text-red-500">{saveError}</p>}
      <div className="mt-6 flex flex-col gap-3">
        <AuraButton type="button" size="lg" className="w-full" disabled={!valid || busy} onClick={() => void handleSave()}>
          {busy ? "Guardando..." : "Guardar y continuar"}
        </AuraButton>
        <AuraButton type="button" size="lg" variant="outline" className="w-full" disabled={busy} onClick={() => void onSignOut()}>
          Cerrar sesión
        </AuraButton>
      </div>
    </AuraDialog>
  );
}

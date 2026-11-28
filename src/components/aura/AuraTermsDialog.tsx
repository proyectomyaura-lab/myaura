"use client";

import * as React from "react";
import { AuraDialog } from "./AuraDialog";
import { AuraButton } from "./AuraButton";

type AuraTermsDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onAccept: () => void | Promise<void>;
  onSignOut: () => void | Promise<void>;
  termsContent: React.ReactNode;
  version?: string | null;
  modifiedText?: string | null;
  scope?: string | null;
  loading?: boolean;
};

export function AuraTermsDialog({
  open,
  onOpenChange,
  onAccept,
  onSignOut,
  termsContent,
  version,
  modifiedText,
  scope,
  loading = false,
}: AuraTermsDialogProps) {
  const [accepted, setAccepted] = React.useState(false);
  const [saveError, setSaveError] = React.useState<string | null>(null);
  const [isSaving, setIsSaving] = React.useState(false);
  const savingRef = React.useRef(false);
  const busy = loading || isSaving;

  const handleAccept = async () => {
    if (!accepted || busy || savingRef.current) return;
    savingRef.current = true;
    setIsSaving(true);
    setSaveError(null);
    try {
      await onAccept();
      setAccepted(false);
    } catch (error) {
      setSaveError(error instanceof Error ? error.message : "No fue posible registrar la aceptación.");
    } finally {
      savingRef.current = false;
      setIsSaving(false);
    }
  };

  return (
    <AuraDialog
      open={open}
      onOpenChange={(nextOpen) => {
        if (!nextOpen) {
          setAccepted(false);
          setSaveError(null);
        }
        onOpenChange(nextOpen);
      }}
      title="Términos y condiciones"
      description="Lee y acepta los términos vigentes para continuar utilizando myAura."
      dismissible={false}
      size="lg"
    >
      {(version || scope) && (
        <p className="mb-3 text-sm text-[var(--aura-text-secondary)]">
          {version ? `Versión ${version}` : ""}{version && scope ? " · " : ""}{scope ?? ""}
        </p>
      )}
      {modifiedText?.trim() && (
        <section className="mb-4 rounded-xl border border-[var(--aura-border)] p-3">
          <h3 className="mb-2 text-sm font-semibold">Resumen de cambios</h3>
          <p className="whitespace-pre-wrap text-sm text-[var(--aura-text-secondary)]">{modifiedText}</p>
        </section>
      )}
      <section aria-label="Texto completo de términos y condiciones" className="max-h-64 overflow-y-auto rounded-xl border border-[var(--aura-border)] p-4 text-sm text-[var(--aura-text-secondary)]">
        {termsContent}
      </section>
      <label className="mt-5 flex cursor-pointer items-start gap-3">
        <input
          type="checkbox"
          checked={accepted}
          onChange={(event) => {
            setAccepted(event.target.checked);
            setSaveError(null);
          }}
          disabled={busy}
          className="mt-1 accent-[var(--aura-primary)]"
        />
        <span className="text-sm">He leído y acepto los términos y condiciones indicados.</span>
      </label>
      {saveError && <p role="alert" className="mt-3 text-sm text-red-500">{saveError}</p>}
      <div className="mt-6 flex flex-col gap-3">
        <AuraButton type="button" size="lg" className="w-full" disabled={!accepted || busy} onClick={() => void handleAccept()}>
          {busy ? "Guardando aceptación..." : "Aceptar y continuar"}
        </AuraButton>
        <AuraButton type="button" size="lg" variant="outline" className="w-full" disabled={busy} onClick={() => void onSignOut()}>
          Cerrar sesión
        </AuraButton>
      </div>
    </AuraDialog>
  );
}

"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { AuraButton } from "@/components/aura/AuraButton";
import { AuraPhoneDialog } from "@/components/aura/AuraPhoneDialog";
import { AuraTermsDialog } from "@/components/aura/AuraTermsDialog";
import { createClient } from "@/lib/supabase/client";

type NextStep = "PHONE_REQUIRED" | "TERMS_REQUIRED" | "EMAIL_VERIFICATION_REQUIRED" | "ACCOUNT_BLOCKED" | "ACCOUNT_NOT_FOUND" | "READY";
type OnboardingStatus = { next_step: NextStep; can_access_workspace: boolean };
type Terms = { terms_version_id: string; version: string; full_text: string; modified_text: string | null; scope: string };
type View = "checking" | "phone" | "terms" | "message";

const allowedSteps = new Set<string>(["PHONE_REQUIRED", "TERMS_REQUIRED", "EMAIL_VERIFICATION_REQUIRED", "ACCOUNT_BLOCKED", "ACCOUNT_NOT_FOUND", "READY"]);

function firstRow(data: unknown): Record<string, unknown> {
  const row = Array.isArray(data) ? data[0] : data;
  if (typeof row !== "object" || row === null || Array.isArray(row)) throw new Error("Supabase devolvió una respuesta inesperada.");
  return row as Record<string, unknown>;
}

function readStatus(data: unknown): OnboardingStatus {
  const row = firstRow(data);
  if (typeof row.next_step !== "string" || !allowedSteps.has(row.next_step) || typeof row.can_access_workspace !== "boolean") {
    throw new Error("El estado de acceso recibido no tiene el formato esperado.");
  }
  return { next_step: row.next_step as NextStep, can_access_workspace: row.can_access_workspace };
}

function readTerms(data: unknown): Terms {
  const row = firstRow(data);
  if (typeof row.terms_version_id !== "string" || !row.terms_version_id ||
      typeof row.version !== "string" || typeof row.full_text !== "string" || !row.full_text.trim() ||
      typeof row.scope !== "string") {
    throw new Error("No pudimos obtener la versión y el texto completo de los términos vigentes.");
  }
  return {
    terms_version_id: row.terms_version_id,
    version: row.version,
    full_text: row.full_text,
    modified_text: typeof row.modified_text === "string" ? row.modified_text : null,
    scope: row.scope,
  };
}

export default function DevAccessPage() {
  const router = useRouter();
  const supabase = React.useMemo(() => createClient(), []);
  const [view, setView] = React.useState<View>("checking");
  const [message, setMessage] = React.useState("");
  const [detail, setDetail] = React.useState("");
  const [busy, setBusy] = React.useState(false);
  const [terms, setTerms] = React.useState<Terms | null>(null);
  const requestId = React.useRef(0);

  const checkAccess = React.useCallback(async () => {
    const request = ++requestId.current;
    setView("checking");
    setMessage("");
    setDetail("");
    try {
      const { data: auth, error: authError } = await supabase.auth.getUser();
      if (request !== requestId.current) return;
      if (authError || !auth.user) {
        router.replace("/dev/login");
        return;
      }

      const { data, error } = await supabase.rpc("get_onboarding_status");
      if (error) throw error;
      if (request !== requestId.current) return;
      const status = readStatus(data);

      switch (status.next_step) {
        case "TERMS_REQUIRED": {
          const { data: termsData, error: termsError } = await supabase.rpc("get_current_terms");
          if (termsError) throw termsError;
          const currentTerms = readTerms(termsData);
          if (request !== requestId.current) return;
          setTerms(currentTerms);
          setView("terms");
          return;
        }
        case "PHONE_REQUIRED":
          setView("phone");
          return;
        case "EMAIL_VERIFICATION_REQUIRED":
          setMessage("Confirma tu correo electrónico");
          setDetail("Revisa el mensaje de confirmación antes de continuar.");
          break;
        case "ACCOUNT_BLOCKED":
          setMessage("Cuenta bloqueada");
          setDetail("Esta cuenta no está autorizada para ingresar. Contacta a soporte.");
          break;
        case "ACCOUNT_NOT_FOUND":
          setMessage("Cuenta no encontrada");
          setDetail("Existe una identidad autenticada, pero no encontramos su cuenta myAura.");
          break;
        case "READY": {
          if (!status.can_access_workspace) throw new Error("El acceso todavía no está autorizado.");
          const { data: allowed, error: accessError } = await supabase.rpc("can_access_workspace");
          if (accessError) throw accessError;
          if (request !== requestId.current) return;
          if (allowed !== true) throw new Error("La autorización final fue denegada.");
          router.replace("/dev/workspace");
          return;
        }
      }
      setView("message");
    } catch (error) {
      if (request !== requestId.current) return;
      setMessage("No pudimos completar la validación");
      setDetail(error instanceof Error ? error.message : "Inténtalo nuevamente.");
      setView("message");
    }
  }, [router, supabase]);

  React.useEffect(() => {
    void checkAccess();
    return () => { requestId.current += 1; };
  }, [checkAccess]);

  async function signOut() {
    setBusy(true);
    try {
      const { error } = await supabase.auth.signOut();
      if (error) throw error;
      router.replace("/dev/login");
      router.refresh();
    } catch (error) {
      setMessage("No se pudo cerrar la sesión");
      setDetail(error instanceof Error ? error.message : "Inténtalo nuevamente.");
      setView("message");
    } finally {
      setBusy(false);
    }
  }

  async function savePhone(phone: string) {
    const { error } = await supabase.rpc("complete_account_phone", { p_phone: phone });
    if (error) throw error;
    await checkAccess();
  }

  async function acceptTerms() {
    if (!terms) throw new Error("No se identificó la versión legal vigente.");
    const { error: prepareError } = await supabase.rpc("prepare_terms_acceptance");
    if (prepareError) throw prepareError;
    const { error } = await supabase.rpc("accept_current_terms", { p_terms_version_id: terms.terms_version_id });
    if (error) throw error;
    setTerms(null);
    await checkAccess();
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[var(--aura-surface)] px-4 py-8 text-[var(--aura-text)]">
      <div className="w-full max-w-md rounded-2xl border border-[var(--aura-border)] bg-[var(--aura-surface-raised)] p-6 text-center shadow-xl">
        <p className="text-sm text-[var(--aura-text-secondary)]">myAura / Acceso</p>
        {view === "checking" ? (
          <><h1 className="mt-3 text-xl font-semibold">Validando acceso…</h1><p className="mt-2 text-sm text-[var(--aura-text-secondary)]">Comprobando las condiciones de tu cuenta.</p></>
        ) : view === "message" ? (
          <><h1 className="mt-3 text-xl font-semibold">{message}</h1><p role="status" className="mt-2 text-sm text-[var(--aura-text-secondary)]">{detail}</p>
            <div className="mt-6 flex flex-col gap-3">
              <AuraButton size="lg" className="w-full" onClick={() => void checkAccess()} disabled={busy}>Volver a comprobar</AuraButton>
              <AuraButton size="lg" variant="outline" className="w-full" onClick={() => void signOut()} disabled={busy}>Cerrar sesión</AuraButton>
            </div></>
        ) : (
          <><h1 className="mt-3 text-xl font-semibold">Completar acceso</h1><p className="mt-2 text-sm text-[var(--aura-text-secondary)]">Completa el requisito pendiente para continuar.</p></>
        )}
      </div>
      <AuraPhoneDialog open={view === "phone"} onOpenChange={() => {}} onSave={savePhone} onSignOut={() => void signOut()} loading={busy} />
      <AuraTermsDialog
        open={view === "terms"}
        onOpenChange={() => {}}
        onAccept={acceptTerms}
        onSignOut={() => void signOut()}
        termsContent={<p className="whitespace-pre-wrap">{terms?.full_text}</p>}
        version={terms?.version}
        modifiedText={terms?.modified_text}
        scope={terms?.scope}
        loading={busy}
      />
    </main>
  );
}

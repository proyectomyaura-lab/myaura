import { Suspense } from "react";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { AuraButton } from "@/components/aura/AuraButton";
import { WorkspaceSignOut } from "./WorkspaceSignOut";

async function ProtectedWorkspace() {
  await connection();
  const supabase = await createClient();
  const { data: auth, error: authError } = await supabase.auth.getUser();
  if (authError || !auth.user) redirect("/dev/login");

  const { data: statusData, error: statusError } = await supabase.rpc("get_onboarding_status");
  if (statusError) redirect("/dev/access");
  const status = Array.isArray(statusData) ? statusData[0] : statusData;
  if (!status || status.next_step !== "READY" || status.can_access_workspace !== true) redirect("/dev/access");

  const { data: permitted, error: permissionError } = await supabase.rpc("can_access_workspace");
  if (permissionError || permitted !== true) redirect("/dev/access");

  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="mx-auto max-w-5xl px-6 py-12">
        <header className="mb-10 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="mb-2 text-sm text-muted-foreground">myAura / Workspace</p>
            <h1 className="text-3xl font-semibold">Mi Workspace</h1>
            <p className="mt-2 text-muted-foreground">Bienvenido a tu espacio personal.</p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-full border border-border px-4 py-2 text-xs text-muted-foreground">Versión borrador</span>
            <WorkspaceSignOut />
          </div>
        </header>
        <section className="rounded-2xl border border-border bg-card p-6">
          <h2 className="text-xl font-semibold">Mis Auras</h2>
          <p className="mt-3 text-sm text-muted-foreground">Aquí podrás administrar tus Auras, identificadores y servicios.</p>
          <div className="mt-6"><AuraButton size="lg" disabled>Crear Aura</AuraButton></div>
        </section>
      </div>
    </main>
  );
}

export default function DevWorkspacePage() {
  return (
    <Suspense fallback={
      <main className="flex min-h-screen items-center justify-center bg-background text-foreground">
        <p className="text-sm text-muted-foreground">Verificando acceso al Workspace...</p>
      </main>
    }>
      <ProtectedWorkspace />
    </Suspense>
  );
}

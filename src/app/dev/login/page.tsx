"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Eye, EyeOff } from "lucide-react";

import { AuraInput } from "@/components/aura/AuraInput";
import { AuraButton } from "@/components/aura/AuraButton";
import { createClient } from "@/lib/supabase/client";

function GoogleIcon() {
  return (
    <svg width="19" height="19" viewBox="0 0 48 48" aria-hidden="true">
      <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
      <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.28 5.48-4.82 7.18l7.73 6C44.36 38.03 46.98 31.91 46.98 24.55z" />
      <path fill="#FBBC05" d="M10.53 28.59A14.4 14.4 0 0 1 9.75 24c0-1.59.27-3.13.77-4.59l-7.98-6.2A23.85 23.85 0 0 0 0 24c0 3.87.93 7.52 2.56 10.78l7.97-6.19z" />
      <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.9-5.8l-7.73-6c-2.15 1.45-4.92 2.3-8.17 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
    </svg>
  );
}

export default function DevLoginPage() {
  const router = useRouter();
  const supabase = React.useMemo(() => createClient(), []);
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [showPassword, setShowPassword] = React.useState(false);
  const [loading, setLoading] = React.useState(false);
  const [googleLoading, setGoogleLoading] = React.useState(false);
  const [errorMessage, setErrorMessage] = React.useState("");
  const [checkingSession, setCheckingSession] = React.useState(true);

  React.useEffect(() => {
    let mounted = true;
    void (async () => {
      try {
        const { data: { user }, error } = await supabase.auth.getUser();
        if (!mounted) return;
        if (!error && user) {
          router.replace("/dev/access");
        } else {
          setCheckingSession(false);
        }
      } catch {
        if (mounted) setCheckingSession(false);
      }
    })();
    return () => { mounted = false; };
  }, [router, supabase]);

  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
  const canLogin = emailValid && password.length > 0 && !loading && !googleLoading && !checkingSession;

  async function handleLogin(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!canLogin) return;
    setErrorMessage("");
    setLoading(true);

    try {
      const { error } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });

      if (error) {
        setErrorMessage(
          error.code === "email_not_confirmed"
            ? "Debes confirmar tu correo electrónico antes de iniciar sesión."
            : error.code === "invalid_credentials"
              ? "Correo electrónico o contraseña incorrectos."
              : "No fue posible iniciar sesión. Inténtalo nuevamente."
        );
        return;
      }

      router.replace("/dev/access");
      router.refresh();
    } catch {
      setErrorMessage("No pudimos conectar con Supabase. Revisa tu conexión e inténtalo nuevamente.");
    } finally {
      setLoading(false);
    }
  }

  async function handleGoogle() {
    setErrorMessage("");
    setGoogleLoading(true);
    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: {
          redirectTo: `${window.location.origin}/auth/callback?next=/dev/access`,
        },
      });
      if (error) {
        setErrorMessage("No fue posible iniciar sesión con Google. Inténtalo nuevamente.");
        setGoogleLoading(false);
      }
    } catch {
      setErrorMessage("No pudimos conectar con Google. Inténtalo nuevamente.");
      setGoogleLoading(false);
    }
  }

  if (checkingSession) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[var(--aura-surface)] text-[var(--aura-text)]">
        <p role="status" className="text-sm text-[var(--aura-text-secondary)]">Verificando sesión...</p>
      </main>
    );
  }

  return (
    <main className={[
      "flex min-h-screen items-center justify-center",
      "bg-[var(--aura-surface)]",
      "px-4 py-7",
      "text-[var(--aura-text)]",
    ].join(" ")}>
      <div className="w-full max-w-md">
        <Link href="/dev/landing" className={[
          "mb-4 inline-flex items-center gap-2",
          "text-sm",
          "text-[var(--aura-text-secondary)]",
          "hover:text-[var(--aura-text)]",
        ].join(" ")}>
          <ArrowLeft size={16} />
          Volver al inicio
        </Link>

        <div className={[
          "rounded-2xl border",
          "border-[var(--aura-border)]",
          "bg-[var(--aura-surface-raised)]",
          "p-5 sm:p-6",
          "shadow-xl",
        ].join(" ")}>
          <h1 className="text-2xl font-semibold">Iniciar sesión</h1>
          <p className="mt-1 text-sm text-[var(--aura-text-secondary)]">
            Accede a tu espacio en myAura.
          </p>

          <div className="mt-5">
            <AuraButton
              type="button"
              size="lg"
              variant="outline"
              className="w-full gap-3"
              onClick={handleGoogle}
              disabled={loading || googleLoading || checkingSession}
            >
              <GoogleIcon />
              {googleLoading ? "Conectando con Google..." : "Continuar con Google"}
            </AuraButton>
          </div>

          <div className="my-4 flex items-center gap-3">
            <div className="h-px flex-1 bg-[var(--aura-border)]" />
            <span className="text-xs text-[var(--aura-text-secondary)]">o con tu correo</span>
            <div className="h-px flex-1 bg-[var(--aura-border)]" />
          </div>

          <form onSubmit={handleLogin} className="space-y-3">
            <AuraInput
              size="md"
              type="email"
              autoComplete="email"
              aria-label="Correo electrónico"
              placeholder="Correo electrónico"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
              disabled={loading || googleLoading || checkingSession}
            />

            <div className="relative">
              <AuraInput
                size="md"
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                aria-label="Contraseña"
                placeholder="Contraseña"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                className="pr-11"
                required
                disabled={loading || googleLoading || checkingSession}
              />
              <button
                type="button"
                tabIndex={-1}
                onClick={() => setShowPassword((current) => !current)}
                aria-label={showPassword ? "Ocultar contraseña" : "Mostrar contraseña"}
                className={[
                  "absolute right-3 top-1/2",
                  "-translate-y-1/2",
                  "text-[var(--aura-text-secondary)]",
                  "hover:text-[var(--aura-text)]",
                ].join(" ")}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>

            <div className="flex justify-end">
              <Link
                href="/dev/recovery"
                className="text-xs font-medium text-[var(--aura-primary)] hover:underline"
              >
                ¿Olvidaste tu contraseña?
              </Link>
            </div>

            {errorMessage && (
              <p role="alert" className="text-sm text-red-500">
                {errorMessage}
              </p>
            )}

            <div className="pt-1">
              <AuraButton
                type="submit"
                size="lg"
                disabled={!canLogin}
                className="w-full"
              >
                {loading ? "Iniciando sesión..." : "Iniciar sesión"}
              </AuraButton>
            </div>
          </form>

          <p className="mt-4 text-center text-sm text-[var(--aura-text-secondary)]">
            ¿No tienes una cuenta?{" "}
            <Link
              href="/dev/register"
              className="font-semibold text-[var(--aura-primary)] hover:underline"
            >
              Crear cuenta
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}

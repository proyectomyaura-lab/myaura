"use client";

import * as React from "react";

import Link from "next/link";

import { useRouter } from "next/navigation";

import { ArrowLeft, Check, Eye, EyeOff, X } from "lucide-react";

import { isValidPhoneNumber } from "react-phone-number-input";

import { AuraInput } from "@/components/aura/AuraInput";

import { AuraButton } from "@/components/aura/AuraButton";

import { AuraPhoneInput } from "@/components/aura/AuraPhoneInput";
import { AuraDialog } from "@/components/aura/AuraDialog";

import { createClient } from "@/lib/supabase/client";

function PasswordRequirement({ valid, children }: { valid: boolean; children: React.ReactNode }) {

  return (

    <div className={`flex items-center gap-1.5 text-xs ${valid ? "text-green-500" : "text-red-500"}`}>

      {valid ? <Check size={13} /> : <X size={13} />}

      <span>{children}</span>

    </div>

  );

}

function GoogleIcon() {

  return (

    <svg width="19" height="19" viewBox="0 0 48 48" aria-hidden="true">

      <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0c-9.38 0-17.74 5.38-21.44 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />

      <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.28 5.48-4.82 7.18l7.73 6C44.36 38.03 46.98 31.91 46.98 24.55z" />

      <path fill="#FBBC05" d="M10.53 28.59A14.4 14.4 0 0 1 9.75 24c0-1.59.27-3.13.77-4.59l-7.98-6.2A23.85 23.85 0 0 0 0 24c0 3.87.93 7.52 2.56 10.78l7.97-6.19z" />

      <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.9-5.8l-7.73-6c-2.15 1.45-4.92 2.3-8.17 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />

    </svg>

  );

}

export default function DevRegisterPage() {

  const router = useRouter();

  const [name, setName] = React.useState("");

  const [phone, setPhone] = React.useState("");

  const [address, setAddress] = React.useState("");

  const [email, setEmail] = React.useState("");

  const [password, setPassword] = React.useState("");

  const [confirmPassword, setConfirmPassword] = React.useState("");

  const [showPassword, setShowPassword] = React.useState(false);

  const [showConfirmPassword, setShowConfirmPassword] = React.useState(false);

  const [termsOpen, setTermsOpen] = React.useState(false);
  const [termsLoading, setTermsLoading] = React.useState(false);
  const [termsError, setTermsError] = React.useState<string | null>(null);
  const [terms, setTerms] = React.useState<{
    version: string;
    full_text: string;
    modified_text: string | null;
    scope: string;
  } | null>(null);

  const [loading, setLoading] = React.useState(false);

  const [googleLoading, setGoogleLoading] = React.useState(false);

  const [errorMessage, setErrorMessage] = React.useState<string | null>(null);

  const [successMessage, setSuccessMessage] = React.useState<string | null>(null);
  const [registeredEmail, setRegisteredEmail] = React.useState("");
  const [resendLoading, setResendLoading] = React.useState(false);
  const [resendSent, setResendSent] = React.useState(false);
  const [resendError, setResendError] = React.useState<string | null>(null);

  const submittingRef = React.useRef(false);

  const nameValid = name.trim().length > 0;

  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());

  const phoneValid = phone.length === 0 || isValidPhoneNumber(phone);

  const hasMinLength = password.length >= 8;

  const hasUppercase = /[A-Z]/.test(password);

  const hasNumber = /[0-9]/.test(password);

  const passwordValid = hasMinLength && hasUppercase && hasNumber;

  const passwordsMatch = password === confirmPassword;

  const busy = loading || googleLoading;

  const canRegister = nameValid && emailValid && phoneValid && passwordValid && confirmPassword.length > 0 && passwordsMatch;

  async function openTerms() {
    setTermsOpen(true);
    setTermsLoading(true);
    setTermsError(null);
    setTerms(null);
    try {
      const supabase = createClient();
      const { data, error } = await supabase.rpc("get_public_terms");
      if (error) throw error;
      const row = Array.isArray(data) ? data[0] : data;
      if (!row || typeof row !== "object") throw new Error("No hay términos publicados.");
      const t = row as Record<string, unknown>;
      if (t.scope !== "USER" || typeof t.full_text !== "string" || !t.full_text.trim()) {
        throw new Error("No fue posible obtener los términos públicos USER.");
      }
      setTerms({
        version: typeof t.version === "string" ? t.version : "—",
        full_text: t.full_text,
        modified_text: typeof t.modified_text === "string" ? t.modified_text : null,
        scope: "USER",
      });
    } catch (error) {
      setTermsError(error instanceof Error ? error.message : "No fue posible cargar los términos vigentes. Inténtalo nuevamente.");
    } finally {
      setTermsLoading(false);
    }
  }

  async function handleRegister(event: React.FormEvent<HTMLFormElement>) {

    event.preventDefault();

    if (!canRegister || submittingRef.current || busy || successMessage) return;

    submittingRef.current = true;

    setLoading(true);

    setErrorMessage(null);

    try {

      const supabase = createClient();

      const { data, error } = await supabase.auth.signUp({

        email: email.trim().toLowerCase(),

        password,

        options: {

          emailRedirectTo: `${window.location.origin}/auth/callback`,

          data: {

            display_name: name.trim(),

            full_name: name.trim(),

            name: name.trim(),

            // Son metadatos de registro, no escrituras directas en public.accounts.

            ...(phone ? { registration_phone: phone } : {}),

            ...(address.trim() ? { registration_address: address.trim() } : {}),

          },

        },

      });

      if (error) throw error;

      if (data.session) {

        router.replace("/dev/access");

        router.refresh();

        return;

      }

      setRegisteredEmail(email.trim().toLowerCase());
      setSuccessMessage("Te enviamos un enlace para confirmar tu cuenta.");

      setPassword("");

      setConfirmPassword("");

    } catch (error) {

      const message = error instanceof Error ? error.message : "No fue posible crear la cuenta.";

      if (/already registered|already exists|user already|already been registered/i.test(message)) {

        setErrorMessage("Este correo ya está registrado. Prueba iniciar sesión o recuperar tu contraseña.");

      } else if (/password/i.test(message)) {

        setErrorMessage("Supabase rechazó la contraseña. Revisa sus requisitos e inténtalo nuevamente.");

      } else if (/rate limit|too many requests/i.test(message)) {

        setErrorMessage("Demasiados intentos. Espera unos minutos antes de volver a intentarlo.");

      } else {

        setErrorMessage(message || "No fue posible crear la cuenta. Inténtalo nuevamente.");

      }

    } finally {

      submittingRef.current = false;

      setLoading(false);

    }

  }

  async function handleResend() {
    if (!registeredEmail || resendLoading || resendSent) return;
    setResendLoading(true);
    setResendError(null);
    try {
      const { error } = await createClient().auth.resend({
        type: "signup",
        email: registeredEmail,
        options: { emailRedirectTo: `${window.location.origin}/auth/callback` },
      });
      if (error) throw error;
      setResendSent(true);
    } catch (error) {
      setResendError(error instanceof Error ? error.message : "No se pudo reenviar el enlace.");
    } finally {
      setResendLoading(false);
    }
  }

  async function handleGoogle() {

    if (busy || submittingRef.current) return;

    submittingRef.current = true;

    setGoogleLoading(true);

    setErrorMessage(null);

    try {

      const supabase = createClient();

      const { error } = await supabase.auth.signInWithOAuth({

        provider: "google",

        options: { redirectTo: `${window.location.origin}/auth/callback` },

      });

      if (error) throw error;

    } catch (error) {

      setErrorMessage(error instanceof Error ? error.message : "No fue posible conectar con Google.");

      setGoogleLoading(false);

      submittingRef.current = false;

    }

  }

  return (

    <main className="flex min-h-screen items-center justify-center bg-[var(--aura-surface)] px-4 py-7 text-[var(--aura-text)]">

      {successMessage ? (
        <div className="w-full max-w-md rounded-2xl border border-[var(--aura-border)] bg-[var(--aura-surface-raised)] p-6 text-center shadow-xl">
          <h1 className="text-2xl font-semibold">Revisa tu correo</h1>
          <p role="status" className="mt-3 text-sm text-[var(--aura-text-secondary)]">
            {successMessage}
          </p>
          <p className="mt-2 break-all text-sm font-medium">{registeredEmail}</p>
          <p className="mt-3 text-sm text-[var(--aura-text-secondary)]">
            Abre el enlace de confirmación para continuar con myAura. Revisa también spam.
          </p>
          {resendError && <p role="alert" className="mt-3 text-sm text-red-500">{resendError}</p>}
          {resendSent && <p role="status" className="mt-3 text-sm text-green-500">Solicitud de reenvío realizada. Revisa tu correo.</p>}
          <div className="mt-6 flex flex-col gap-3">
            <AuraButton type="button" size="lg" variant="outline" className="w-full" onClick={() => void handleResend()} disabled={resendLoading || resendSent}>
              {resendLoading ? "Reenviando..." : resendSent ? "Enlace solicitado" : "Reenviar enlace de confirmación"}
            </AuraButton>
            <Link href="/dev/login" className="text-sm font-semibold text-[var(--aura-primary)] hover:underline">Ir a iniciar sesión</Link>
          </div>
        </div>
      ) : (
      <div className="w-full max-w-md">

        <Link href="/dev/landing" className="mb-4 inline-flex items-center gap-2 text-sm text-[var(--aura-text-secondary)] hover:text-[var(--aura-text)]">

          <ArrowLeft size={16} /> Volver al inicio

        </Link>

        <div className="rounded-2xl border border-[var(--aura-border)] bg-[var(--aura-surface-raised)] p-5 shadow-xl sm:p-6">

          <h1 className="text-2xl font-semibold">Crear cuenta</h1>

          <p className="mt-1 text-sm text-[var(--aura-text-secondary)]">Regístrate para comenzar a utilizar myAura.</p>

          <div className="mt-5">

            <AuraButton type="button" size="lg" variant="outline" className="w-full gap-3" onClick={handleGoogle} disabled={busy || Boolean(successMessage)}>

              <GoogleIcon />{googleLoading ? "Conectando con Google..." : "Continuar con Google"}

            </AuraButton>

          </div>

          <div className="my-4 flex items-center gap-3">

            <div className="h-px flex-1 bg-[var(--aura-border)]" />

            <span className="text-xs text-[var(--aura-text-secondary)]">o con tu correo</span>

            <div className="h-px flex-1 bg-[var(--aura-border)]" />

          </div>

          {errorMessage && <p role="alert" className="mb-4 text-sm text-red-500">{errorMessage}</p>}

          <form onSubmit={handleRegister} className="space-y-3">

            <h2 className="pb-0.5 text-sm font-semibold">Datos de registro</h2>

            <AuraInput size="md" type="text" autoComplete="name" aria-label="Nombre completo" placeholder="Nombre completo" value={name} onChange={(event) => setName(event.target.value)} required disabled={busy || Boolean(successMessage)} />

            <AuraPhoneInput size="md" compact value={phone} onChange={setPhone} disabled={busy || Boolean(successMessage)} />

            <AuraInput size="md" type="text" autoComplete="street-address" aria-label="Dirección" placeholder="Dirección (opcional)" value={address} onChange={(event) => setAddress(event.target.value)} disabled={busy || Boolean(successMessage)} />

            <div>

              <AuraInput size="md" type="email" autoComplete="email" aria-label="Correo electrónico" placeholder="Correo electrónico" value={email} onChange={(event) => setEmail(event.target.value)} required disabled={busy || Boolean(successMessage)} />

              {email.length > 0 && !emailValid && <p className="mt-1.5 text-xs text-red-500">Ingresa un correo electrónico válido.</p>}

            </div>

            <div>

              <div className="relative">

                <AuraInput size="md" type={showPassword ? "text" : "password"} autoComplete="new-password" aria-label="Contraseña" placeholder="Contraseña" value={password} onChange={(event) => setPassword(event.target.value)} className="pr-11" required disabled={busy || Boolean(successMessage)} />

                <button type="button" tabIndex={-1} onClick={() => setShowPassword((current) => !current)} aria-label={showPassword ? "Ocultar contraseña" : "Mostrar contraseña"} className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--aura-text-secondary)] hover:text-[var(--aura-text)]">

                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}

                </button>

              </div>

              {password.length > 0 && (

                <div className="mt-2 space-y-1">

                  <PasswordRequirement valid={hasMinLength}>Mínimo 8 caracteres</PasswordRequirement>

                  <PasswordRequirement valid={hasUppercase}>Al menos una letra mayúscula</PasswordRequirement>

                  <PasswordRequirement valid={hasNumber}>Al menos un número</PasswordRequirement>

                </div>

              )}

            </div>

            <div>

              <div className="relative">

                <AuraInput size="md" type={showConfirmPassword ? "text" : "password"} autoComplete="new-password" aria-label="Confirmar contraseña" placeholder="Confirmar contraseña" value={confirmPassword} onChange={(event) => setConfirmPassword(event.target.value)} className="pr-11" required disabled={busy || Boolean(successMessage)} />

                <button type="button" tabIndex={-1} onClick={() => setShowConfirmPassword((current) => !current)} aria-label={showConfirmPassword ? "Ocultar confirmación" : "Mostrar confirmación"} className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--aura-text-secondary)] hover:text-[var(--aura-text)]">

                  {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}

                </button>

              </div>

              {confirmPassword.length > 0 && (

                <p className={`mt-1.5 flex items-center gap-1.5 text-xs ${passwordsMatch ? "text-green-500" : "text-red-500"}`}>

                  {passwordsMatch ? <Check size={13} /> : <X size={13} />}

                  {passwordsMatch ? "Las contraseñas coinciden." : "Las contraseñas no coinciden."}

                </p>

              )}

            </div>

            <div className="pt-1 text-xs leading-5 text-[var(--aura-text-secondary)]">
            Puedes consultar los {" "}
            <button
              type="button"
              onClick={() => void openTerms()}
              className="font-semibold text-[var(--aura-primary)] underline underline-offset-2"
            >
              Términos y Condiciones vigentes
            </button>
            {" "}antes de registrarte. Su aceptación se solicitará en tu primer ingreso y cada vez que exista una nueva versión.
          </div>

          <div className="pt-1">

              <AuraButton type="submit" size="lg" disabled={!canRegister || busy || Boolean(successMessage)} className="w-full">

                {loading ? "Creando cuenta..." : "Crear cuenta"}

              </AuraButton>

            </div>

          </form>

          <p className="mt-4 text-center text-sm text-[var(--aura-text-secondary)]">

            ¿Ya tienes una cuenta?{" "}

            <Link href="/dev/login" className="font-semibold text-[var(--aura-primary)] hover:underline">Iniciar sesión</Link>

          </p>

        </div>

      </div>

      )}

      <AuraDialog
        open={termsOpen}
        onOpenChange={setTermsOpen}
        title="Términos y Condiciones"
        description="Consulta de los términos vigentes para usuarios de myAura. No se solicita aceptación en el registro."
        size="lg"
      >
        {termsLoading ? (
          <p className="text-sm text-[var(--aura-text-secondary)]">Cargando términos…</p>
        ) : termsError ? (
          <p role="alert" className="text-sm text-red-500">{termsError}</p>
        ) : terms ? (
          <div className="space-y-4">
            <p className="text-sm font-semibold">Versión {terms.version} · {terms.scope}</p>
            {terms.modified_text?.trim() && (
              <section className="rounded-xl border border-[var(--aura-border)] p-3">
                <h2 className="mb-2 text-sm font-semibold">Resumen de cambios</h2>
                <p className="whitespace-pre-wrap text-sm text-[var(--aura-text-secondary)]">{terms.modified_text}</p>
              </section>
            )}
            <section className="max-h-[55vh] overflow-y-auto rounded-xl border border-[var(--aura-border)] p-4">
              <h2 className="mb-2 text-sm font-semibold">Contenido completo</h2>
              <p className="whitespace-pre-wrap text-sm text-[var(--aura-text-secondary)]">{terms.full_text}</p>
            </section>
            <AuraButton type="button" size="lg" className="w-full" onClick={() => setTermsOpen(false)}>
              Cerrar
            </AuraButton>
          </div>
        ) : null}
      </AuraDialog>
    </main>

  );

}

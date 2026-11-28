
"use client";

import * as React from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
    ArrowLeft,
    Check,
    Eye,
    EyeOff,
    MailCheck,
    X,
} from "lucide-react";

import { AuraInput } from "@/components/aura/AuraInput";
import { AuraButton } from "@/components/aura/AuraButton";

function PasswordRequirement({
    valid,
    children,
}: {
    valid: boolean;
    children: React.ReactNode;
}) {
    return (
        <div
            className={`flex items-center gap-1.5 text-xs ${valid ? "text-green-500" : "text-red-500"
                }`}
        >
            {valid ? <Check size={13} /> : <X size={13} />}
            <span>{children}</span>
        </div>
    );
}

function PasswordField({
    value,
    onChange,
    placeholder,
    visible,
    onToggle,
}: {
    value: string;
    onChange: (value: string) => void;
    placeholder: string;
    visible: boolean;
    onToggle: () => void;
}) {
    return (
        <div className="relative">
            <AuraInput
                size="md"
                type={visible ? "text" : "password"}
                autoComplete="new-password"
                aria-label={placeholder}
                placeholder={placeholder}
                value={value}
                onChange={(event) =>
                    onChange(event.target.value)
                }
                className="pr-11"
                required
            />

            <button
                type="button"
                onClick={onToggle}
                aria-label={
                    visible
                        ? "Ocultar contraseña"
                        : "Mostrar contraseña"
                }
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--aura-text-secondary)] hover:text-[var(--aura-text)]"
            >
                {visible ? (
                    <EyeOff size={18} />
                ) : (
                    <Eye size={18} />
                )}
            </button>
        </div>
    );
}

function RecoveryContent() {
    const searchParams = useSearchParams();

    // Solo para probar el diseño.
    // En producción, Supabase validará el enlace de recuperación.
    const isResetMode =
        searchParams.get("mode") === "reset";

    const [email, setEmail] = React.useState("");
    const [emailSent, setEmailSent] =
        React.useState(false);

    const [password, setPassword] =
        React.useState("");
    const [confirmPassword, setConfirmPassword] =
        React.useState("");

    const [showPassword, setShowPassword] =
        React.useState(false);
    const [
        showConfirmPassword,
        setShowConfirmPassword,
    ] = React.useState(false);

    const [passwordChanged, setPasswordChanged] =
        React.useState(false);

    const emailValid =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
            email.trim()
        );

    const hasMinLength = password.length >= 8;
    const hasUppercase = /[A-Z]/.test(password);
    const hasNumber = /[0-9]/.test(password);

    const passwordValid =
        hasMinLength &&
        hasUppercase &&
        hasNumber;

    const passwordsMatch =
        password === confirmPassword;

    const canChangePassword =
        passwordValid &&
        confirmPassword.length > 0 &&
        passwordsMatch;

    return (
        <main className="flex min-h-screen items-center justify-center bg-[var(--aura-surface)] px-4 py-7 text-[var(--aura-text)]">
            <div className="w-full max-w-md">
                <Link
                    href="/dev/login"
                    className="mb-4 inline-flex items-center gap-2 text-sm text-[var(--aura-text-secondary)] hover:text-[var(--aura-text)]"
                >
                    <ArrowLeft size={16} />
                    Volver al inicio de sesión
                </Link>

                <div className="rounded-2xl border border-[var(--aura-border)] bg-[var(--aura-surface-raised)] p-5 shadow-xl sm:p-6">
                    {isResetMode ? (
                        passwordChanged ? (
                            <>
                                <h1 className="text-2xl font-semibold">
                                    Contraseña actualizada
                                </h1>

                                <p className="mt-2 text-sm text-[var(--aura-text-secondary)]">
                                    Tu contraseña se ha cambiado
                                    correctamente.
                                </p>

                                <div className="mt-5">
                                    <Link href="/dev/login" className="block">
                                        <AuraButton
                                            type="button"
                                            size="lg"
                                            className="w-full"
                                        >
                                            Iniciar sesión
                                        </AuraButton>
                                    </Link>
                                </div>
                            </>
                        ) : (
                            <>
                                <h1 className="text-2xl font-semibold">
                                    Nueva contraseña
                                </h1>

                                <p className="mt-1 text-sm text-[var(--aura-text-secondary)]">
                                    Elige una nueva contraseña para
                                    acceder a myAura.
                                </p>

                                <form
                                    onSubmit={(event) => {
                                        event.preventDefault();

                                        if (canChangePassword) {
                                            setPasswordChanged(true);
                                        }
                                    }}
                                    className="mt-5 space-y-3"
                                >
                                    <div>
                                        <PasswordField
                                            value={password}
                                            onChange={setPassword}
                                            placeholder="Nueva contraseña"
                                            visible={showPassword}
                                            onToggle={() =>
                                                setShowPassword((current) => !current)
                                            }
                                        />

                                        {password.length > 0 && (
                                            <div className="mt-2 space-y-1">
                                                <PasswordRequirement
                                                    valid={hasMinLength}
                                                >
                                                    Mínimo 8 caracteres
                                                </PasswordRequirement>

                                                <PasswordRequirement
                                                    valid={hasUppercase}
                                                >
                                                    Al menos una letra mayúscula
                                                </PasswordRequirement>

                                                <PasswordRequirement
                                                    valid={hasNumber}
                                                >
                                                    Al menos un número
                                                </PasswordRequirement>
                                            </div>
                                        )}
                                    </div>

                                    <div>
                                        <PasswordField
                                            value={confirmPassword}
                                            onChange={setConfirmPassword}
                                            placeholder="Confirmar contraseña"
                                            visible={showConfirmPassword}
                                            onToggle={() =>
                                                setShowConfirmPassword(
                                                    (current) => !current
                                                )
                                            }
                                        />

                                        {confirmPassword.length > 0 && (
                                            <p
                                                className={`mt-1.5 flex items-center gap-1.5 text-xs ${passwordsMatch
                                                        ? "text-green-500"
                                                        : "text-red-500"
                                                    }`}
                                            >
                                                {passwordsMatch ? (
                                                    <Check size={13} />
                                                ) : (
                                                    <X size={13} />
                                                )}

                                                {passwordsMatch
                                                    ? "Las contraseñas coinciden."
                                                    : "Las contraseñas no coinciden."}
                                            </p>
                                        )}
                                    </div>

                                    <AuraButton
                                        type="submit"
                                        size="lg"
                                        disabled={!canChangePassword}
                                        className="w-full"
                                    >
                                        Cambiar contraseña e ingresar
                                    </AuraButton>
                                </form>
                            </>
                        )
                    ) : emailSent ? (
                        <>
                            <div className="mb-3 flex justify-center">
                                <MailCheck
                                    size={38}
                                    className="text-[var(--aura-primary)]"
                                />
                            </div>

                            <h1 className="text-center text-2xl font-semibold">
                                Revisa tu correo
                            </h1>

                            <p className="mt-2 text-center text-sm text-[var(--aura-text-secondary)]">
                                Si existe una cuenta asociada a{" "}
                                <span className="font-medium text-[var(--aura-text)]">
                                    {email.trim()}
                                </span>
                                , recibirás un enlace para
                                restablecer tu contraseña.
                            </p>

                            <div className="mt-5">
                                <AuraButton
                                    size="lg"
                                    variant="outline"
                                    className="w-full"
                                    onClick={() => setEmailSent(false)}
                                >
                                    Usar otro correo
                                </AuraButton>
                            </div>
                        </>
                    ) : (
                        <>
                            <h1 className="text-2xl font-semibold">
                                Recuperar contraseña
                            </h1>

                            <p className="mt-1 text-sm text-[var(--aura-text-secondary)]">
                                Ingresa tu correo y te enviaremos
                                un enlace para restablecerla.
                            </p>

                            <form
                                onSubmit={(event) => {
                                    event.preventDefault();

                                    if (emailValid) {
                                        setEmailSent(true);
                                    }
                                }}
                                className="mt-5 space-y-3"
                            >
                                <AuraInput
                                    size="md"
                                    type="email"
                                    autoComplete="email"
                                    aria-label="Correo electrónico"
                                    placeholder="Correo electrónico"
                                    value={email}
                                    onChange={(event) =>
                                        setEmail(event.target.value)
                                    }
                                    required
                                />

                                <AuraButton
                                    type="submit"
                                    size="lg"
                                    disabled={!emailValid}
                                    className="w-full"
                                >
                                    Enviar enlace de recuperación
                                </AuraButton>
                            </form>
                        </>
                    )}
                </div>

                {!isResetMode && (
                    <p className="mt-4 text-center text-sm text-[var(--aura-text-secondary)]">
                        ¿No tienes una cuenta?{" "}
                        <Link
                            href="/dev/register"
                            className="font-semibold text-[var(--aura-primary)] hover:underline"
                        >
                            Crear cuenta
                        </Link>
                    </p>
                )}
            </div>
        </main>
    );
}

export default function DevRecoveryPage() {
    return (
        <React.Suspense fallback={null}>
            <RecoveryContent />
        </React.Suspense>
    );
}

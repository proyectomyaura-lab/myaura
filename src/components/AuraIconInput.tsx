
"use client";

import {
  useState,
  type ComponentProps,
  type ReactNode,
} from "react";

import {
  CheckCircle2,
  Eye,
  EyeOff,
  XCircle,
} from "lucide-react";

import { AuraAffixInput } from "@/components/AuraAffixInput";

type AuraIconInputProps = Omit<
  ComponentProps<typeof AuraAffixInput>,
  "prefix" | "suffix" | "type"
> & {
  icon?: ReactNode;
  iconPosition?: "start" | "end";
  type?: "text" | "email" | "password" | "search" | "tel" | "url";
  status?: "default" | "success" | "error";
  iconAction?: () => void;
  iconActionLabel?: string;
};

export function AuraIconInput({
  icon,
  iconPosition = "start",
  type = "text",
  status = "default",
  iconAction,
  iconActionLabel = "Acción del icono",
  error,
  ...props
}: AuraIconInputProps) {
  const [passwordVisible, setPasswordVisible] = useState(false);

  const isPassword = type === "password";
  const hasError = status === "error" || Boolean(error);

  const statusIcon = hasError ? (
    <XCircle
      aria-hidden="true"
      className="size-4 text-destructive"
    />
  ) : status === "success" ? (
    <CheckCircle2
      aria-hidden="true"
      className="size-4 text-emerald-600 dark:text-emerald-400"
    />
  ) : null;

  const visualIcon = iconAction ? (
    <button
      type="button"
      aria-label={iconActionLabel}
      onClick={iconAction}
      disabled={props.disabled}
      className="inline-flex items-center justify-center rounded-sm hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
    >
      {icon}
    </button>
  ) : (
    <span
      aria-hidden="true"
      className="inline-flex items-center"
    >
      {icon}
    </span>
  );

  const passwordButton = (
    <button
      type="button"
      aria-label={
        passwordVisible
          ? "Ocultar contraseña"
          : "Mostrar contraseña"
      }
      aria-pressed={passwordVisible}
      disabled={props.disabled}
      onClick={() =>
        setPasswordVisible((current) => !current)
      }
      className="inline-flex items-center justify-center rounded-sm hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
    >
      {passwordVisible ? (
        <EyeOff aria-hidden="true" className="size-4" />
      ) : (
        <Eye aria-hidden="true" className="size-4" />
      )}
    </button>
  );

  const leadingIcon =
    icon && iconPosition === "start"
      ? visualIcon
      : undefined;

  const trailingIcon = (
    <span className="inline-flex items-center gap-2">
      {icon && iconPosition === "end" && visualIcon}
      {isPassword && passwordButton}
      {statusIcon}
    </span>
  );

  return (
    <AuraAffixInput
      {...props}
      type={
        isPassword
          ? passwordVisible
            ? "text"
            : "password"
          : type
      }
      prefix={leadingIcon}
      suffix={
        isPassword ||
        statusIcon ||
        (icon && iconPosition === "end")
          ? trailingIcon
          : undefined
      }
      error={
        error ??
        (status === "error"
          ? "Valor no válido."
          : undefined)
      }
    />
  );
}

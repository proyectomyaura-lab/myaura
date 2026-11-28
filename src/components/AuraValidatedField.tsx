
"use client";

import { useState } from "react";
import { CheckCircle2, XCircle } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { AuraFieldMessage } from "@/components/AuraFieldMessage";

type AuraValidatedFieldProps = {
    id: string;
    label: string;
    placeholder?: string;
    type?: React.HTMLInputTypeAttribute;
    required?: boolean;
    value: string;
    onChange: (value: string) => void;
    validate: (value: string) => string | null;
};

export function AuraValidatedField({
    id,
    label,
    placeholder,
    type = "text",
    required = false,
    value,
    onChange,
    validate,
}: AuraValidatedFieldProps) {
    const [tocado, setTocado] = useState(false);

    const error = validate(value);
    const invalido = tocado && error !== null;
    const valido = tocado && error === null;

    return (
        <div className="space-y-2">
            <Label htmlFor={id}>
                {label}
                {required ? " *" : ""}
            </Label>

            <div className="relative">
                <Input
                    id={id}
                    type={type}
                    placeholder={placeholder}
                    required={required}
                    value={value}
                    onChange={(e) => onChange(e.target.value)}
                    onBlur={() => setTocado(true)}
                    aria-invalid={invalido}
                    aria-describedby={
                        invalido || valido ? `${id}-estado` : undefined
                    }
                    className={
                        invalido || valido ? "pr-10" : undefined
                    }
                />

                {invalido && (
                    <XCircle
                        aria-hidden="true"
                        className="absolute right-3 top-1/2 size-4 -translate-y-1/2 text-destructive"
                    />
                )}

                {valido && (
                    <CheckCircle2
                        aria-hidden="true"
                        className="absolute right-3 top-1/2 size-4 -translate-y-1/2 text-emerald-600"
                    />
                )}
            </div>

            {invalido && (
                <AuraFieldMessage
                    id={`${id}-estado`}
                    variant="error"
                >
                    {error}
                </AuraFieldMessage>
            )}

            {valido && (
                <AuraFieldMessage
                    id={`${id}-estado`}
                    variant="success"
                >
                    Campo válido
                </AuraFieldMessage>
            )}
        </div>
    );
}


"use client";

import { useId, useState } from "react";
import { Check, Copy } from "lucide-react";

type AuraReadOnlyFieldProps = {
  label: string;
  value: string;
  copyable?: boolean;
  helperText?: string;
};

export function AuraReadOnlyField({
  label,
  value,
  copyable = false,
  helperText,
}: AuraReadOnlyFieldProps) {
  const generatedId = useId();
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="w-full max-w-sm space-y-2">
      <label
        htmlFor={generatedId}
        className="block text-sm font-medium"
      >
        {label}
      </label>

      <div className="flex min-h-10 items-center rounded-md border border-input bg-muted/40">
        <input
          id={generatedId}
          type="text"
          value={value}
          readOnly
          aria-describedby={
            helperText ? `${generatedId}-help` : undefined
          }
          className="h-10 min-w-0 flex-1 cursor-text bg-transparent px-3 text-sm text-foreground outline-none selection:bg-primary/20"
        />

        {copyable && (
          <button
            type="button"
            onClick={handleCopy}
            aria-label={copied ? "Copiado" : `Copiar ${label}`}
            title={copied ? "Copiado" : "Copiar"}
            className="mr-2 inline-flex h-8 items-center gap-2 rounded-md px-2 text-sm text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            {copied ? (
              <>
                <Check aria-hidden="true" className="size-4" />
                <span>Copiado</span>
              </>
            ) : (
              <>
                <Copy aria-hidden="true" className="size-4" />
                <span>Copiar</span>
              </>
            )}
          </button>
        )}
      </div>

      {helperText && (
        <p
          id={`${generatedId}-help`}
          className="text-sm text-muted-foreground"
        >
          {helperText}
        </p>
      )}
    </div>
  );
}


"use client";

import * as React from "react";
import { Dialog } from "@base-ui/react/dialog";
import { X } from "lucide-react";

type AuraDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description?: string;
  children: React.ReactNode;
  size?: "sm" | "md" | "lg";
  dismissible?: boolean;
};

const sizes = {
  sm: "max-w-sm",
  md: "max-w-md",
  lg: "max-w-2xl",
};

export function AuraDialog({
  open,
  onOpenChange,
  title,
  description,
  children,
  size = "md",
  dismissible = true,
}: AuraDialogProps) {
  return (
    <Dialog.Root
      open={open}
      onOpenChange={(nextOpen) => {
        if (dismissible || nextOpen) {
          onOpenChange(nextOpen);
        }
      }}
    >
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm transition-opacity data-[starting-style]:opacity-0 data-[ending-style]:opacity-0" />

        <Dialog.Popup
          className={[
            "fixed left-1/2 top-1/2 z-[51]",
            "w-[calc(100%-32px)] -translate-x-1/2 -translate-y-1/2",
            "max-h-[calc(100dvh-32px)] overflow-y-auto",
            "rounded-2xl border border-[var(--aura-border)]",
            "bg-[var(--aura-surface-raised)] text-[var(--aura-text)]",
            "p-6 shadow-2xl outline-none",
            "transition-[opacity,scale] duration-200",
            "data-[starting-style]:scale-95 data-[starting-style]:opacity-0",
            "data-[ending-style]:scale-95 data-[ending-style]:opacity-0",
            sizes[size],
          ].join(" ")}
        >
          <div className="mb-5 flex items-start justify-between gap-4">
            <div className="space-y-1">
              <Dialog.Title className="text-xl font-semibold tracking-tight">
                {title}
              </Dialog.Title>

              {description && (
                <Dialog.Description className="text-sm leading-relaxed text-[var(--aura-text-secondary)]">
                  {description}
                </Dialog.Description>
              )}
            </div>

            {dismissible && (
              <Dialog.Close
                aria-label="Cerrar ventana"
                className="rounded-lg p-2 text-[var(--aura-text-secondary)] transition-colors hover:bg-[var(--aura-surface)] hover:text-[var(--aura-text)]"
              >
                <X size={18} />
              </Dialog.Close>
            )}
          </div>

          <div>{children}</div>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

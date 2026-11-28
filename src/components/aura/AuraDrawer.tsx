
"use client";

import * as React from "react";
import { Dialog } from "@base-ui/react/dialog";
import { X } from "lucide-react";

type AuraDrawerProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  closeLabel?: string;
  children: React.ReactNode;
};

export function AuraDrawer({
  open,
  onOpenChange,
  title,
  closeLabel = "Cerrar",
  children,
}: AuraDrawerProps) {
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Backdrop
          className="
            fixed inset-0 z-50 bg-black/65
            transition-opacity duration-200
            data-[starting-style]:opacity-0
            data-[ending-style]:opacity-0
            motion-reduce:transition-none
          "
        />

        <Dialog.Popup
          className="
            fixed inset-y-0 right-0 z-50
            flex w-full max-w-md flex-col
            overflow-y-auto
            bg-background p-6 shadow-2xl
            outline-none sm:p-8
            transition-transform duration-200
            data-[starting-style]:translate-x-full
            data-[ending-style]:translate-x-full
            motion-reduce:transition-none
          "
        >
          <div className="flex items-center justify-between gap-4">
            <Dialog.Title className="text-2xl font-bold">
              {title}
            </Dialog.Title>

            <Dialog.Close
              aria-label={closeLabel}
              className="
                flex size-10 shrink-0
                items-center justify-center
                rounded-lg border border-border
                hover:bg-[var(--aura-surface)]
                focus-visible:outline-2
                focus-visible:outline-[var(--aura-focus)]
              "
            >
              <X className="size-5" aria-hidden="true" />
            </Dialog.Close>
          </div>

          <div className="mt-8 flex-1">
            {children}
          </div>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
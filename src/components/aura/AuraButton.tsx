"use client";

import * as React from "react";
import { LoaderCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  auraSizePx,
  type AuraSize,
} from "./AuraSizeConfig";

type AuraButtonProps = Omit<
  React.ComponentProps<typeof Button>,
  "size"
> & {
  size?: AuraSize;
  loading?: boolean;
};

export function AuraButton({
  children,
  size = "md",
  loading = false,
  disabled,
  className = "",
  style,
  ...props
}: AuraButtonProps) {
  return (
    <Button
      {...props}
      size="default"
      disabled={disabled || loading}
      aria-busy={loading}
      className={`rounded-full px-4 ${className}`}
      style={{
        ...style,
        height: auraSizePx[size],
      }}
    >
      {loading && (
        <LoaderCircle
          className="size-4 animate-spin"
          aria-hidden="true"
        />
      )}
      {children}
    </Button>
  );
}

"use client";

import * as React from "react";
import { Input } from "@/components/ui/input";
import {
  auraSizePx,
  type AuraSize,
} from "./AuraSizeConfig";

type AuraInputProps = Omit<
  React.ComponentProps<typeof Input>,
  "size"
> & {
  size?: AuraSize;
};

export function AuraInput({
  size = "md",
  className = "",
  style,
  ...props
}: AuraInputProps) {
  return (
    <Input
      {...props}
      className={[
        "rounded-lg",
        "bg-[var(--aura-input-background)]",
        "px-4",
        "focus-visible:border-[var(--aura-focus)]",
        className,
      ].join(" ")}
      style={{
        ...style,
        height: auraSizePx[size],
      }}
    />
  );
}

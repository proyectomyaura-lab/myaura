
"use client";

import type { ReactNode } from "react";

type AuraConditionalFieldProps = {
  when: boolean;
  children: ReactNode;
};

export function AuraConditionalField({
  when,
  children,
}: AuraConditionalFieldProps) {
  if (!when) return null;

  return <>{children}</>;
}

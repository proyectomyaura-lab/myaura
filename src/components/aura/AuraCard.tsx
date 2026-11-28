
import * as React from "react";

type AuraCardProps = React.ComponentProps<"div"> & {
  variant?: "default" | "outlined" | "flat";
  padding?: "none" | "sm" | "md" | "lg";
};

const variants = {
  default: "bg-[var(--aura-card-background)] border border-[var(--aura-border)] text-inherit",
  outlined: "bg-transparent border border-border",
  flat: "bg-[var(--aura-surface)] border border-transparent",
};

const paddings = {
  none: "p-0",
  sm: "p-3",
  md: "p-5",
  lg: "p-8",
};

export function AuraCard({
  variant = "default",
  padding = "md",
  className = "",
  children,
  ...props
}: AuraCardProps) {
  return (
    <div
      {...props}
      className={[
        "rounded-2xl",
        "transition-colors",
        variants[variant],
        paddings[padding],
        className,
      ].join(" ")}
    >
      {children}
    </div>
  );
}

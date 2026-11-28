
import {
  Info,
  CircleAlert,
  TriangleAlert,
  CircleCheck,
} from "lucide-react";

type MessageVariant = "help" | "error" | "warning" | "success";

type AuraFieldMessageProps = {
  id?: string;
  variant?: MessageVariant;
  children: React.ReactNode;
};

const styles = {
  help: {
    icon: Info,
    color: "text-muted-foreground",
  },
  error: {
    icon: CircleAlert,
    color: "text-destructive",
  },
  warning: {
    icon: TriangleAlert,
    color: "text-amber-600 dark:text-amber-400",
  },
  success: {
    icon: CircleCheck,
    color: "text-emerald-600 dark:text-emerald-400",
  },
};

export function AuraFieldMessage({
  id,
  variant = "help",
  children,
}: AuraFieldMessageProps) {
  const { icon: Icon, color } = styles[variant];

  return (
    <p
      id={id}
      className={`flex items-start gap-2 text-sm ${color}`}
      role={variant === "error" ? "alert" : undefined}
    >
      <Icon
        aria-hidden="true"
        className="mt-0.5 size-4 shrink-0"
      />
      <span>{children}</span>
    </p>
  );
}

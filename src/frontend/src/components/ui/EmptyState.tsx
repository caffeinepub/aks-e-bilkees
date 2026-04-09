import { Button } from "@/components/ui/button";
import type { ReactNode } from "react";

interface EmptyStateProps {
  icon?: ReactNode;
  title: string;
  description?: string;
  action?: {
    label: string;
    onClick: () => void;
  };
  "data-ocid"?: string;
}

export function EmptyState({
  icon,
  title,
  description,
  action,
  "data-ocid": ocid,
}: EmptyStateProps) {
  return (
    <div
      className="flex flex-col items-center justify-center py-16 px-6 text-center"
      data-ocid={ocid ?? "empty-state"}
    >
      {icon && (
        <div className="mb-4 text-muted-foreground/50 opacity-60">{icon}</div>
      )}
      <h3 className="font-display text-xl text-foreground mb-2">{title}</h3>
      {description && (
        <p className="text-sm text-muted-foreground max-w-sm mb-6">
          {description}
        </p>
      )}
      {action && (
        <Button
          onClick={action.onClick}
          variant="outline"
          className="border-accent/30 text-accent hover:bg-accent/10"
        >
          {action.label}
        </Button>
      )}
    </div>
  );
}

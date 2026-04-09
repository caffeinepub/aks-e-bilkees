import { cn } from "../../lib/utils";

interface LoadingSpinnerProps {
  fullScreen?: boolean;
  size?: "sm" | "md" | "lg";
  className?: string;
  message?: string;
}

export function LoadingSpinner({
  fullScreen,
  size = "md",
  message,
  className,
}: LoadingSpinnerProps) {
  const sizeClasses = {
    sm: "h-4 w-4 border-2",
    md: "h-8 w-8 border-2",
    lg: "h-12 w-12 border-[3px]",
  };

  const spinner = (
    <div
      className={cn(
        "rounded-full border-muted-foreground/30 border-t-accent animate-spin",
        sizeClasses[size],
        !message && className,
      )}
      role="status"
      aria-label={message ?? "Loading"}
    />
  );

  if (fullScreen) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-background z-50">
        <div className="flex flex-col items-center gap-4">
          <span className="font-display text-2xl text-accent italic">
            Aks-e-Bilkees
          </span>
          {spinner}
          {message && (
            <p className="text-sm text-accent/70 italic animate-pulse">
              {message}
            </p>
          )}
        </div>
      </div>
    );
  }

  if (message) {
    return (
      <div className={cn("flex flex-col items-center gap-3", className)}>
        {spinner}
        <p className="text-sm text-accent/80 italic animate-pulse">{message}</p>
      </div>
    );
  }

  return spinner;
}

import { Info, X, type LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

type ErrorBannerProps = {
  message: string;
  tone?: "danger" | "info";
  onDismiss?: () => void;
  action?: {
    label: string;
    onClick: () => void;
    icon?: LucideIcon;
  };
  className?: string;
};

export function ErrorBanner({
  message,
  tone = "danger",
  onDismiss,
  action,
  className,
}: ErrorBannerProps) {
  const isDanger = tone === "danger";
  const ActionIcon = action?.icon;

  return (
    <div
      role={isDanger ? "alert" : "status"}
      className={cn(
        "flex items-start gap-3 rounded-input border px-4 py-3 text-sm",
        isDanger
          ? "border-danger-border bg-danger-soft text-danger"
          : "border-line-strong bg-brand-soft text-brand-strong",
        className,
      )}
    >
      <Info className="mt-1 h-4 w-4 shrink-0" aria-hidden="true" />
      <p className="min-w-0 flex-1 leading-6 break-words">{message}</p>
      {action ? (
        <Button
          variant={isDanger ? "danger" : "secondary"}
          size="sm"
          className="h-8 shrink-0"
          onClick={action.onClick}
        >
          {ActionIcon ? <ActionIcon className="h-3.5 w-3.5" aria-hidden="true" /> : null}
          {action.label}
        </Button>
      ) : null}
      {onDismiss ? (
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Fermer le message"
          title="Fermer"
          className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full opacity-70 transition-opacity hover:opacity-100 focus-visible:ring-2 focus-visible:ring-current focus-visible:outline-none"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      ) : null}
    </div>
  );
}

import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type BadgeTone = "neutral" | "brand" | "success" | "danger";

const TONES: Record<BadgeTone, string> = {
  neutral: "border-line bg-field text-muted",
  brand: "border-line-strong bg-brand-soft text-brand-strong",
  success: "border-transparent bg-success-bg text-success-fg",
  danger: "border-danger-border bg-danger-soft text-danger",
};

export function Badge({
  tone = "neutral",
  className,
  ...props
}: HTMLAttributes<HTMLSpanElement> & { tone?: BadgeTone }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs leading-none font-medium whitespace-nowrap",
        TONES[tone],
        className,
      )}
      {...props}
    />
  );
}

import type { ComponentPropsWithRef } from "react";
import { cn } from "@/lib/utils";

export type ButtonVariant = "primary" | "secondary" | "ghost" | "danger";
export type ButtonSize = "sm" | "md" | "lg";

type VariantOptions = {
  variant?: ButtonVariant;
  size?: ButtonSize;
};

export type ButtonProps = ComponentPropsWithRef<"button"> & VariantOptions;
export type ButtonLinkProps = ComponentPropsWithRef<"a"> & VariantOptions;

const BASE_CLASSES = cn(
  "inline-flex shrink-0 items-center justify-center font-medium whitespace-nowrap transition-colors duration-150",
  "focus-visible:ring-2 focus-visible:ring-brand/45 focus-visible:ring-offset-2 focus-visible:ring-offset-canvas focus-visible:outline-none",
  "disabled:pointer-events-none disabled:opacity-55",
);

const VARIANTS: Record<ButtonVariant, string> = {
  primary: "bg-brand text-on-brand shadow-sm hover:bg-brand-hover",
  secondary: "border border-line-strong bg-brand-soft text-brand-accent hover:bg-brand-tint",
  ghost: "text-muted hover:bg-hover hover:text-ink",
  danger: "border border-danger-border bg-danger-soft text-danger hover:bg-danger/10",
};

const SIZES: Record<ButtonSize, string> = {
  sm: "h-9 gap-1.5 rounded-btn px-3 text-[13px]",
  md: "h-10 gap-2 rounded-btn px-4 text-sm",
  lg: "h-12 gap-2 rounded-btn px-5 text-[15px]",
};

function buttonClassName({
  variant = "primary",
  size = "md",
  className,
}: VariantOptions & { className?: string }) {
  return cn(BASE_CLASSES, VARIANTS[variant], SIZES[size], className);
}

export function Button({
  variant = "primary",
  size = "md",
  type = "button",
  className,
  ...props
}: ButtonProps) {
  return (
    <button type={type} className={buttonClassName({ variant, size, className })} {...props} />
  );
}

export function ButtonLink({
  variant = "secondary",
  size = "sm",
  className,
  ...props
}: ButtonLinkProps) {
  return <a className={buttonClassName({ variant, size, className })} {...props} />;
}

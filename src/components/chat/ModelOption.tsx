import { Brain, Check, Zap, type LucideIcon } from "lucide-react";
import { describeModel } from "@/lib/modelInfo";
import { cn, isProModel } from "@/lib/utils";
import type { GeminiModel } from "@/types/api";

type ModelOptionProps = {
  model: GeminiModel;
  selected: boolean;
  onSelect: (modelId: string) => void;
};

function tierOf(model: GeminiModel): { icon: LucideIcon; label: string } {
  return isProModel(model) ? { icon: Brain, label: "Puissant" } : { icon: Zap, label: "Rapide" };
}

export function ModelOption({ model, selected, onSelect }: ModelOptionProps) {
  const tier = tierOf(model);
  const TierIcon = tier.icon;

  return (
    <button
      type="button"
      role="option"
      aria-selected={selected}
      onClick={() => onSelect(model.id)}
      className={cn(
        "flex w-full items-start gap-2.5 rounded-input px-2.5 py-2 text-left transition-colors focus-visible:ring-2 focus-visible:ring-brand/35 focus-visible:outline-none",
        selected ? "bg-brand-soft text-brand-strong" : "text-ink hover:bg-hover",
      )}
    >
      <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-field text-brand-accent">
        <TierIcon className="h-4 w-4" aria-hidden="true" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="flex items-center justify-between gap-2">
          <span className="truncate text-[13px] leading-5 font-medium">{model.displayName}</span>
          {selected ? (
            <Check className="h-4 w-4 shrink-0 text-brand-accent" aria-hidden="true" />
          ) : null}
        </span>
        <span className="mt-0.5 line-clamp-3 block text-[11px] leading-4 text-muted">
          {tier.label}
          {` - ${describeModel(model.id)}`}
        </span>
      </span>
    </button>
  );
}

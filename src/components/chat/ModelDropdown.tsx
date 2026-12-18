import { Brain, ChevronDown, Info, Zap } from "lucide-react";
import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { ModelOption } from "@/components/chat/ModelOption";
import { cn, isProModel } from "@/lib/utils";
import type { GeminiModel } from "@/types/api";

type ModelDropdownProps = {
  models: GeminiModel[];
  selectedModelId: string | null;
  loading: boolean;
  onSelect: (modelId: string) => void;
};

export function ModelDropdown({ models, selectedModelId, loading, onSelect }: ModelDropdownProps) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const menuId = useId();

  const selected = models.find((model) => model.id === selectedModelId) ?? null;
  const hasModels = models.length > 0;
  const isPro = selected ? isProModel(selected) : false;
  const TriggerIcon = !selected ? Info : isPro ? Brain : Zap;

  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (
        event.target instanceof Node &&
        rootRef.current &&
        !rootRef.current.contains(event.target)
      ) {
        setOpen(false);
      }
    };
    const handleKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      triggerRef.current?.focus();
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const menu = menuRef.current;
    if (!menu) return;
    const target =
      menu.querySelector<HTMLButtonElement>('[role="option"][aria-selected="true"]') ??
      menu.querySelector<HTMLButtonElement>('[role="option"]');
    target?.focus();
  }, [open]);

  const closeAndFocusTrigger = () => {
    setOpen(false);
    triggerRef.current?.focus();
  };

  const handleTriggerKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if ((event.key === "ArrowDown" || event.key === "ArrowUp") && !open) {
      event.preventDefault();
      setOpen(true);
    }
  };

  const handleMenuKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const options = Array.from(
      event.currentTarget.querySelectorAll<HTMLButtonElement>('[role="option"]'),
    );
    if (options.length === 0) return;

    if (event.key === "Tab") {
      event.preventDefault();
      closeAndFocusTrigger();
      return;
    }

    const activeIndex = options.findIndex((option) => option === document.activeElement);
    const lastIndex = options.length - 1;
    let nextIndex: number | null = null;
    if (event.key === "ArrowDown") nextIndex = (activeIndex + 1) % options.length;
    else if (event.key === "ArrowUp")
      nextIndex = (activeIndex - 1 + options.length) % options.length;
    else if (event.key === "Home") nextIndex = 0;
    else if (event.key === "End") nextIndex = lastIndex;

    if (nextIndex !== null) {
      event.preventDefault();
      options[nextIndex]?.focus();
    }
  };

  const chooseModel = (modelId: string) => {
    onSelect(modelId);
    closeAndFocusTrigger();
  };

  return (
    <div ref={rootRef} className="relative min-w-0 flex-1 sm:w-64 sm:flex-none">
      <button
        ref={triggerRef}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={open ? menuId : undefined}
        aria-label={selected ? `Modèle : ${selected.displayName}` : "Choisir un modèle"}
        disabled={loading || !hasModels}
        onClick={() => setOpen((current) => !current)}
        onKeyDown={handleTriggerKeyDown}
        className={cn(
          "inline-flex h-11 w-full items-center justify-between gap-3 rounded-btn border border-line bg-surface px-3 text-left text-ink shadow-sm transition-colors hover:border-line-strong hover:bg-hover",
          "focus-visible:ring-2 focus-visible:ring-brand/45 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:bg-surface",
        )}
      >
        <span className="flex min-w-0 flex-1 items-center gap-2.5">
          {loading ? (
            <>
              <span className="skeleton h-8 w-8 shrink-0" aria-hidden="true" />
              <span className="min-w-0 flex-1 space-y-1.5" aria-hidden="true">
                <span className="skeleton h-3 w-28" />
                <span className="skeleton h-2.5 w-16" />
              </span>
            </>
          ) : !selected ? (
            <>
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-soft text-brand-accent">
                <Info className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="block truncate text-[13px] text-muted">Aucun modèle disponible</span>
            </>
          ) : (
            <>
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-soft text-brand-accent">
                <TriggerIcon className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-[13px] leading-5 font-medium text-ink">
                  {selected.displayName}
                </span>
                <span className="block text-[11px] leading-4 text-muted">
                  {isPro ? "Puissant" : "Rapide"}
                </span>
              </span>
            </>
          )}
        </span>
        <ChevronDown
          className={cn("h-4 w-4 shrink-0 text-muted transition-transform", open && "rotate-180")}
          aria-hidden="true"
        />
      </button>

      {open ? (
        <div
          ref={menuRef}
          id={menuId}
          role="listbox"
          aria-label="Choisir un modèle"
          onKeyDown={handleMenuKeyDown}
          className="calvis-fade-enter absolute top-[calc(100%+0.5rem)] left-0 z-40 max-h-[min(20rem,60dvh)] w-[min(22rem,calc(100vw-2rem))] sm:right-0 sm:left-auto overflow-y-auto rounded-card border border-line bg-surface p-1.5 shadow-sm"
        >
          {models.map((model) => (
            <ModelOption
              key={model.id}
              model={model}
              selected={model.id === selectedModelId}
              onSelect={chooseModel}
            />
          ))}
        </div>
      ) : null}
    </div>
  );
}

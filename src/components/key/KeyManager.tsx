import { Check, ChevronUp, Info, KeyRound, LogOut, RefreshCw } from "lucide-react";
import { useId, useState } from "react";
import { Button } from "@/components/ui/Button";
import { cn, maskApiKey } from "@/lib/utils";
import { useAuthStore } from "@/stores/useAuthStore";
import { useModelStore } from "@/stores/useModelStore";
import { useUIStore } from "@/stores/useUIStore";

function modelCountLabel(count: number): string {
  return `${count} ${count > 1 ? "modèles" : "modèle"}`;
}

export function KeyManager() {
  const [open, setOpen] = useState(false);
  const panelId = useId();

  const apiKey = useAuthStore((state) => state.apiKey);
  const disconnect = useAuthStore((state) => state.disconnect);

  const models = useModelStore((state) => state.models);
  const status = useModelStore((state) => state.status);
  const source = useModelStore((state) => state.source);
  const loadModels = useModelStore((state) => state.loadModels);
  const resetModels = useModelStore((state) => state.reset);

  const openChangeKeyModal = useUIStore((state) => state.openChangeKeyModal);
  const closeSidebar = useUIStore((state) => state.closeSidebar);

  if (!apiKey) return null;

  const refreshing = status === "loading";
  const handleRefresh = () => {
    void loadModels(apiKey);
  };
  const handleDisconnect = () => {
    disconnect();
    resetModels();
    closeSidebar();
  };

  let StatusIcon = Check;
  let statusClass = "text-success";
  let statusText = "Connecté";
  if (refreshing) {
    StatusIcon = RefreshCw;
    statusClass = "text-muted animate-spin";
    statusText = "Actualisation des modèles...";
  } else if (status === "ready" && source === "api") {
    statusText = `Connecté - ${modelCountLabel(models.length)}`;
  } else if (status === "ready" && source === "fallback") {
    StatusIcon = Info;
    statusClass = "text-brand-accent";
    statusText = `Liste de secours - ${modelCountLabel(models.length)}`;
  } else if (status === "error") {
    StatusIcon = Info;
    statusClass = "text-danger";
    statusText = "Modèles indisponibles";
  }

  return (
    <section aria-label="Clé API et modèles">
      <button
        type="button"
        onClick={() => setOpen((current) => !current)}
        aria-expanded={open}
        aria-controls={panelId}
        className="flex w-full items-center gap-2.5 rounded-input border border-line bg-field px-3 py-2 text-left transition-colors hover:bg-hover focus-visible:ring-2 focus-visible:ring-brand/45 focus-visible:outline-none"
      >
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-soft text-brand-accent">
          <KeyRound className="h-4 w-4" aria-hidden="true" />
        </span>
        <span className="min-w-0 flex-1">
          <span
            title="Clé masquée"
            className="block truncate text-[13px] leading-5 font-medium text-ink tabular-nums"
          >
            {maskApiKey(apiKey)}
          </span>
          <span className="flex items-center gap-1.5 text-[11px] leading-4 text-muted">
            <StatusIcon className={cn("h-3 w-3 shrink-0", statusClass)} aria-hidden="true" />
            <span className="truncate">{statusText}</span>
          </span>
        </span>
        <ChevronUp
          className={cn(
            "h-4 w-4 shrink-0 text-muted transition-transform",
            open ? "rotate-0" : "rotate-180",
          )}
          aria-hidden="true"
        />
      </button>

      {open ? (
        <div id={panelId} className="mt-2 grid gap-2">
          <Button
            variant="secondary"
            size="sm"
            className="w-full justify-start"
            onClick={openChangeKeyModal}
          >
            <KeyRound className="h-3.5 w-3.5" aria-hidden="true" />
            Changer de clé
          </Button>
          <Button
            variant="secondary"
            size="sm"
            className="w-full justify-start"
            onClick={handleRefresh}
            disabled={refreshing}
          >
            <RefreshCw
              className={cn("h-3.5 w-3.5", refreshing && "animate-spin")}
              aria-hidden="true"
            />
            {refreshing ? "Actualisation..." : "Actualiser les modèles"}
          </Button>
          <Button
            variant="danger"
            size="sm"
            className="w-full justify-start"
            onClick={handleDisconnect}
          >
            <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
            Déconnecter
          </Button>
        </div>
      ) : null}
    </section>
  );
}

import { ShieldCheck } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/Button";
import { useUIStore } from "@/stores/useUIStore";

export function ConsentBanner() {
  const consentGiven = useUIStore((state) => state.consentGiven);
  const giveConsent = useUIStore((state) => state.giveConsent);
  const navigate = useNavigate();

  if (consentGiven) return null;

  return (
    <div
      role="region"
      aria-label="Information sur la vie privée de Calvis"
      className="shrink-0 border-t border-line bg-surface px-4 py-3 sm:px-6"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3 sm:items-center">
          <span className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-soft text-brand-accent sm:flex">
            <ShieldCheck className="h-[18px] w-[18px]" aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <p className="text-sm font-semibold tracking-tight text-brand-strong">
              Calvis - Vie privée. On ne te track pas.
            </p>
            <p className="text-[13px] leading-5 text-muted">
              Aucun cookie de suivi. Ta clé API reste dans ton navigateur.
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2 sm:shrink-0">
          <Button variant="primary" size="sm" className="flex-1 sm:flex-none" onClick={giveConsent}>
            J'ai compris
          </Button>
          <Button
            variant="secondary"
            size="sm"
            className="flex-1 sm:flex-none"
            onClick={() => navigate("/confidentialite")}
          >
            Lire d'abord
          </Button>
        </div>
      </div>
    </div>
  );
}

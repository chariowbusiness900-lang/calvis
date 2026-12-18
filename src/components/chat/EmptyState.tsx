import { ArrowRight, Brain, FileText, Sparkles, Zap, type LucideIcon } from "lucide-react";
import { TAGLINE } from "@/lib/constants";
import { cn } from "@/lib/utils";

type Example = {
  icon: LucideIcon;
  title: string;
  prompt: string;
};

const EXAMPLES: Example[] = [
  {
    icon: Zap,
    title: "Explique simplement",
    prompt: "Explique-moi ce qu'est un modèle de langage, en cinq phrases simples et sans jargon.",
  },
  {
    icon: Brain,
    title: "Planifie un projet",
    prompt:
      "Propose-moi un plan en cinq étapes pour lancer un petit projet personnel, avec une priorité par étape.",
  },
  {
    icon: FileText,
    title: "Résume un texte",
    prompt:
      "Résume ce texte en trois points clés : la confidentialité est un choix, pas une option.",
  },
];

type EmptyStateProps = {
  onSelectPrompt: (prompt: string) => void;
  disabled?: boolean;
};

export function EmptyState({ onSelectPrompt, disabled = false }: EmptyStateProps) {
  return (
    <div className="calvis-fade-enter flex h-full min-h-0 flex-1 flex-col overflow-y-auto px-4 py-5 sm:px-6 sm:py-8">
      <div className="m-auto w-full max-w-3xl text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-brand-soft text-brand-accent sm:h-16 sm:w-16">
          <Sparkles className="h-6 w-6 sm:h-7 sm:w-7" aria-hidden="true" />
        </div>
        <h1 className="mt-4 text-2xl font-semibold tracking-tight text-brand-strong sm:mt-5 sm:text-3xl">
          Bienvenue sur Calvis
        </h1>
        <p className="mt-2 text-[15px] text-muted">{TAGLINE}</p>
        <p className="mx-auto mt-1 max-w-lg text-sm leading-6 text-muted">
          Pose ta première question ou inspire-toi d'un exemple. Ta clé reste dans ton navigateur.
        </p>

        <div className="mt-6 grid gap-2.5 text-left sm:mt-7 sm:grid-cols-3 sm:gap-3">
          {EXAMPLES.map((example) => {
            const Icon = example.icon;
            return (
              <button
                key={example.title}
                type="button"
                disabled={disabled}
                onClick={() => onSelectPrompt(example.prompt)}
                className={cn(
                  "group flex h-full w-full flex-row items-start gap-3 rounded-card border border-line bg-surface p-3.5 text-left shadow-sm transition-colors sm:flex-col sm:p-4",
                  "hover:border-line-strong hover:bg-hover",
                  "focus-visible:ring-2 focus-visible:ring-brand/45 focus-visible:ring-offset-2 focus-visible:ring-offset-canvas focus-visible:outline-none",
                  disabled && "pointer-events-none opacity-55",
                )}
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-soft text-brand-accent">
                  <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
                </span>
                <span className="flex flex-1 flex-col gap-1">
                  <span className="text-sm font-semibold tracking-tight text-brand-strong">
                    {example.title}
                  </span>
                  <span className="line-clamp-2 text-[13px] leading-5 text-muted sm:line-clamp-none">
                    {example.prompt}
                  </span>
                </span>
                <span className="hidden items-center gap-1.5 text-[13px] font-medium text-brand-accent sm:inline-flex">
                  Essayer
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

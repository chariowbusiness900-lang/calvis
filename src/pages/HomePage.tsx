import { KeyRound, ShieldCheck, Sparkles, Zap } from "lucide-react";
import { useEffect } from "react";
import { ChatWorkspace } from "@/components/chat/ChatWorkspace";
import { KeyOnboarding } from "@/components/key/KeyOnboarding";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";
import { APP_NAME, TAGLINE } from "@/lib/constants";
import { useAuthStore } from "@/stores/useAuthStore";
import { useModelStore } from "@/stores/useModelStore";

const HERO_POINTS = [
  {
    icon: ShieldCheck,
    title: "Ta clé reste dans ton navigateur.",
    description: "Stockée localement, elle n'est jamais envoyée à un serveur Calvis.",
  },
  {
    icon: Zap,
    title: "Chaque clé a son propre quota.",
    description: "Les modèles disponibles sont détectés automatiquement pour ta clé.",
  },
  {
    icon: KeyRound,
    title: "Tu gardes la main.",
    description: "Change de clé ou déconnecte-toi à tout moment, sans créer de compte.",
  },
];

export function HomePage() {
  useDocumentTitle(`${APP_NAME} - ${TAGLINE}`);

  const apiKey = useAuthStore((state) => state.apiKey);
  const modelStatus = useModelStore((state) => state.status);
  const loadModels = useModelStore((state) => state.loadModels);

  useEffect(() => {
    if (apiKey !== null && modelStatus === "idle") {
      void loadModels(apiKey);
    }
  }, [apiKey, modelStatus, loadModels]);

  if (apiKey !== null) return <ChatWorkspace />;

  return (
    <div className="h-full overflow-y-auto">
      <div className="mx-auto flex min-h-full w-full max-w-6xl flex-col gap-8 px-4 py-8 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:gap-12 lg:px-8 lg:py-12">
        <section className="mx-auto w-full max-w-xl lg:mx-0 lg:flex-1">
          <p className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1.5 text-[11px] leading-4 font-medium tracking-[0.14em] text-brand-accent uppercase shadow-sm">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            Ta clé, ton espace
          </p>
          <h1 className="mt-5 text-[30px] leading-[1.12] font-semibold tracking-tight text-brand-strong sm:text-[32px]">
            {TAGLINE}
          </h1>
          <p className="mt-4 max-w-lg text-[15px] leading-7 text-muted">
            Discute avec Gemini sans créer de compte Calvis. Tu branches ta propre clé Google AI
            Studio : elle reste dans ton navigateur, et tu la retires quand tu veux.
          </p>

          <dl className="mt-7 grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
            {HERO_POINTS.map((point) => {
              const Icon = point.icon;
              return (
                <div key={point.title} className="flex items-start gap-3">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-soft text-brand-accent">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <dt className="text-sm leading-5 font-medium text-brand-strong">
                      {point.title}
                    </dt>
                    <dd className="mt-0.5 text-[13px] leading-5 text-muted">{point.description}</dd>
                  </div>
                </div>
              );
            })}
          </dl>
        </section>

        <div className="mx-auto w-full max-w-lg lg:mx-0 lg:w-[27rem] lg:flex-none">
          <KeyOnboarding />
        </div>
      </div>
    </div>
  );
}

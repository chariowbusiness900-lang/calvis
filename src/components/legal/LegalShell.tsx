import { ArrowLeft, ArrowRight, type LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";

export type LegalSection = {
  id: string;
  title: string;
  icon?: LucideIcon;
  body: ReactNode;
};

type LegalShellProps = {
  title: string;
  intro: string;
  icon: LucideIcon;
  sections: LegalSection[];
};

export function LegalShell({ title, intro, icon: PageIcon, sections }: LegalShellProps) {
  useDocumentTitle(title);

  return (
    <div className="h-full overflow-y-auto">
      <div className="mx-auto w-full max-w-3xl px-4 py-8 sm:px-6 sm:py-12">
        <Link
          to="/"
          className="inline-flex items-center gap-2 rounded-btn px-1 py-1 text-sm font-medium text-brand-accent transition-colors hover:text-brand-strong focus-visible:ring-2 focus-visible:ring-brand/45 focus-visible:outline-none"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Retour à Calvis
        </Link>

        <header className="mt-5 flex items-start gap-4">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand-soft text-brand-accent">
            <PageIcon className="h-5 w-5" aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <h1 className="text-2xl leading-tight font-semibold tracking-tight text-brand-strong sm:text-[30px]">
              {title}
            </h1>
            <p className="mt-2 text-xs leading-5 text-muted">Dernière mise à jour : janvier 2026</p>
          </div>
        </header>

        <p className="mt-5 text-[15px] leading-7 text-muted">{intro}</p>

        <div className="mt-9 space-y-9">
          {sections.map((section) => {
            const Icon = section.icon;
            return (
              <section key={section.id} aria-labelledby={`${section.id}-titre`}>
                <h2
                  id={`${section.id}-titre`}
                  className="flex items-center gap-2 text-base font-semibold tracking-tight text-brand-strong sm:text-lg"
                >
                  {Icon ? (
                    <Icon
                      className="h-[18px] w-[18px] shrink-0 text-brand-accent"
                      aria-hidden="true"
                    />
                  ) : null}
                  {section.title}
                </h2>
                <div className="mt-3 space-y-3 text-[15px] leading-7 text-muted [&_a:hover]:text-brand-accent [&_a]:font-medium [&_a]:text-brand-strong [&_a]:underline [&_a]:decoration-line-strong [&_a]:underline-offset-2 [&_strong]:font-medium [&_strong]:text-ink">
                  {section.body}
                </div>
              </section>
            );
          })}
        </div>

        <aside className="mt-12 flex flex-col gap-4 rounded-card border border-line bg-surface p-5 shadow-sm sm:flex-row sm:items-center sm:justify-between">
          <div className="min-w-0">
            <p className="text-sm font-semibold tracking-tight text-brand-strong">
              Calvis, un projet d'ASSVA Code.
            </p>
            <p className="mt-1 text-[13px] leading-5 text-muted">Ton IA, ta clé, tes règles.</p>
          </div>
          <Link
            to="/"
            className="inline-flex h-10 shrink-0 items-center justify-center gap-2 self-start rounded-btn bg-brand px-4 text-sm font-medium text-on-brand shadow-sm transition-colors hover:bg-brand-hover focus-visible:ring-2 focus-visible:ring-brand/45 focus-visible:ring-offset-2 focus-visible:ring-offset-surface focus-visible:outline-none sm:self-auto"
          >
            Ouvrir Calvis
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </aside>
      </div>
    </div>
  );
}

import { Link } from "react-router-dom";
import { COPYRIGHT_LINE } from "@/lib/constants";

const FOOTER_LINKS = [
  { to: "/", label: "Calvis" },
  { to: "/confidentialite", label: "Confidentialité" },
  { to: "/conditions", label: "Conditions" },
  { to: "/mentions-legales", label: "Mentions légales" },
];

export function Footer() {
  return (
    <footer className="shrink-0 border-t border-line bg-surface px-4 py-3 sm:px-6 lg:px-8">
      <div className="mx-auto flex w-full max-w-[1600px] flex-col gap-2">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs leading-5 font-medium tracking-tight text-brand-strong">
            {COPYRIGHT_LINE}
          </p>
          <nav aria-label="Liens légaux" className="flex flex-wrap items-center gap-x-4 gap-y-1">
            {FOOTER_LINKS.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="rounded text-xs text-muted transition-colors hover:text-brand-strong focus-visible:ring-2 focus-visible:ring-brand/45 focus-visible:outline-none"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
        <p className="text-[11px] leading-5 text-muted">
          Calvis n'est pas affilié à Google. Gemini et Google AI Studio sont des marques de Google
          LLC. Ta clé API n'est jamais stockée sur nos serveurs.
        </p>
      </div>
    </footer>
  );
}

import { Brain, FileText, Sparkles, Zap } from 'lucide-react';
import { TAGLINE } from '../../lib/constants';

interface EmptyStateProps {
  onPrompt: (text: string) => void;
}

const examples = [
  {
    icon: Zap,
    title: 'Une réponse rapide',
    text: 'Explique-moi simplement comment fonctionne une panne solaire.',
    prompt: 'Explique-moi simplement comment fonctionne une panne solaire.',
  },
  {
    icon: Brain,
    title: 'Une idée à creuser',
    text: 'Aide-moi à préparer un plan pour apprendre les bases de la programmation.',
    prompt: 'Aide-moi à préparer un plan pour apprendre les bases de la programmation.',
  },
  {
    icon: FileText,
    title: 'Un texte à écrire',
    text: 'Rédige un court résumé clair des avantages du télétravail.',
    prompt: 'Rédige un court résumé clair des avantages du télétravail.',
  },
];

export function EmptyState({ onPrompt }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center gap-8 py-12 text-center">
      <div className="flex flex-col items-center gap-4">
        <span className="rounded-full bg-blue-100 p-5 text-blue-600 dark:bg-blue-950 dark:text-blue-300">
          <Sparkles size={32} />
        </span>
        <h1 className="text-2xl font-semibold tracking-tight text-blue-700 dark:text-blue-200">
          Bienvenue sur Calvis
        </h1>
        <p className="max-w-md text-[15px] leading-relaxed text-slate-500 dark:text-slate-400">
          {TAGLINE}
        </p>
      </div>
      <div className="grid w-full max-w-2xl gap-4 sm:grid-cols-3">
        {examples.map((ex) => (
          <button
            key={ex.title}
            onClick={() => onPrompt(ex.prompt)}
            className="group rounded-2xl border border-blue-100 bg-white p-5 text-left shadow-sm transition-colors hover:bg-blue-50 dark:border-blue-900/60 dark:bg-[#0A152E] dark:hover:bg-[#0F1F42]"
          >
            <ex.icon size={18} className="text-blue-600 dark:text-blue-300" />
            <p className="mt-3 text-sm font-medium text-blue-700 group-hover:text-blue-800 dark:text-blue-200 dark:group-hover:text-blue-100">
              {ex.title}
            </p>
            <p className="mt-1.5 text-[13px] leading-relaxed text-slate-500 dark:text-slate-400">
              {ex.text}
            </p>
          </button>
        ))}
      </div>
    </div>
  );
}

import { Link } from 'react-router-dom';
import { APP_NAME, COMPANY_NAME, TAGLINE } from '../../lib/constants';

export function Footer() {
  return (
    <footer className="border-t border-blue-100 bg-white dark:border-blue-900/60 dark:bg-[#0A152E]">
      <div className="mx-auto max-w-7xl px-4 py-8">
        <p className="text-sm font-semibold text-blue-700 dark:text-blue-300">{TAGLINE}</p>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
          {APP_NAME} n'est pas affilié à Google. Gemini et Google AI Studio sont des marques de
          Google LLC. Ta clé API n'est jamais stockée sur nos serveurs.
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
          <Link to="/confidentialite" className="text-blue-600 hover:underline dark:text-blue-300">
            Confidentialité
          </Link>
          <Link to="/conditions" className="text-blue-600 hover:underline dark:text-blue-300">
            Conditions
          </Link>
          <Link
            to="/mentions-legales"
            className="text-blue-600 hover:underline dark:text-blue-300"
          >
            Mentions légales
          </Link>
        </div>
        <p className="mt-4 text-xs text-slate-500 dark:text-slate-500">
          © 2026 {APP_NAME} - Un projet d'{COMPANY_NAME}
        </p>
      </div>
    </footer>
  );
}

import { ShieldCheck } from 'lucide-react';
import { useUIStore } from '../../stores/useUIStore';
import { Button } from './Button';
import { APP_NAME } from '../../lib/constants';

export function ConsentBanner() {
  const consentAccepted = useUIStore((s) => s.consentAccepted);
  const acceptConsent = useUIStore((s) => s.acceptConsent);

  if (consentAccepted) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-blue-100 bg-white/95 p-4 shadow-sm backdrop-blur dark:border-blue-900/60 dark:bg-[#0A152E]/95">
      <div className="mx-auto flex max-w-5xl flex-col items-start gap-3 sm:flex-row sm:items-center">
        <span className="rounded-full bg-blue-100 p-2 text-blue-600 dark:bg-blue-950 dark:text-blue-300">
          <ShieldCheck size={20} />
        </span>
        <p className="flex-1 text-sm text-slate-600 dark:text-slate-400">
          {APP_NAME} : vie privée. On ne te track pas. Ta clé et tes discussions restent dans ton
          navigateur.{' '}
          <a
            href="/confidentialite"
            className="font-medium text-blue-600 underline-offset-2 hover:underline dark:text-blue-300"
          >
            En savoir plus
          </a>
        </p>
        <div className="flex gap-2">
          <Button
            variant="secondary"
            onClick={() => {
              window.location.href = '/confidentialite';
            }}
          >
            Lire d'abord
          </Button>
          <Button onClick={acceptConsent}>J'ai compris</Button>
        </div>
      </div>
    </div>
  );
}

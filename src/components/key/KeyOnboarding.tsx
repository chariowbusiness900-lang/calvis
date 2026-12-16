import { useState } from 'react';
import { Eye, EyeOff, ExternalLink, KeyRound, ShieldCheck } from 'lucide-react';
import { useAuthStore } from '../../stores/useAuthStore';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';
import { ErrorBanner } from '../common/ErrorBanner';
import { APP_NAME, GET_KEY_URL } from '../../lib/constants';

export function KeyOnboarding() {
  const connect = useAuthStore((s) => s.connect);
  const status = useAuthStore((s) => s.status);
  const error = useAuthStore((s) => s.error);
  const [value, setValue] = useState('');
  const [visible, setVisible] = useState(false);
  const [accepted, setAccepted] = useState(false);

  const submit = async () => {
    await connect(value);
  };

  return (
    <div className="flex flex-1 items-center justify-center px-4 py-10">
      <Card className="w-full max-w-lg">
        <div className="flex flex-col items-center text-center">
          <span className="rounded-full bg-blue-100 p-4 text-blue-600 dark:bg-blue-950 dark:text-blue-300">
            <KeyRound size={28} />
          </span>
          <h1 className="mt-4 text-2xl font-semibold tracking-tight text-blue-700 dark:text-blue-200">
            Connecte ta clé API
          </h1>
          <p className="mt-2 text-[15px] leading-relaxed text-slate-500 dark:text-slate-400">
            {APP_NAME} utilise TA propre clé Google AI Studio. Ta clé reste dans ton navigateur,
            elle ne transite jamais par nos serveurs. Chaque clé a son propre quota.
          </p>
        </div>

        <ol className="mt-6 flex flex-col gap-3 text-sm text-slate-600 dark:text-slate-400">
          <li className="flex items-start gap-3">
            <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-100 text-xs font-semibold text-blue-700 dark:bg-blue-950 dark:text-blue-300">
              1
            </span>
            <span>
              Crée ta clé gratuite sur{' '}
              <a
                href={GET_KEY_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 font-medium text-blue-600 hover:underline dark:text-blue-300"
              >
                aistudio.google.com/apikey
                <ExternalLink size={13} />
              </a>
            </span>
          </li>
          <li className="flex items-start gap-3">
            <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-100 text-xs font-semibold text-blue-700 dark:bg-blue-950 dark:text-blue-300">
              2
            </span>
            <span>Copie-la entièrement puis colle-la ci-dessous.</span>
          </li>
        </ol>

        <div className="relative mt-5">
          <input
            type={visible ? 'text' : 'password'}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder="Colle ta clé API"
            autoComplete="off"
            spellCheck={false}
            className="w-full rounded-xl border border-blue-100 bg-blue-50 px-4 py-3 pr-11 text-sm text-slate-800 placeholder:text-slate-400 focus:border-blue-200 focus:outline-none focus:ring-2 focus:ring-blue-600/30 dark:border-blue-900 dark:bg-[#0F1F42] dark:text-blue-50"
          />
          <button
            type="button"
            onClick={() => setVisible((v) => !v)}
            aria-label={visible ? 'Masquer la clé' : 'Afficher la clé'}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-blue-600 dark:hover:text-blue-300"
          >
            {visible ? <EyeOff size={17} /> : <Eye size={17} />}
          </button>
        </div>

        <label className="mt-4 flex items-start gap-2.5 text-sm text-slate-600 dark:text-slate-400">
          <input
            type="checkbox"
            checked={accepted}
            onChange={(e) => setAccepted(e.target.checked)}
            className="mt-0.5 h-4 w-4 rounded border-blue-200 accent-blue-600"
          />
          <span>
            J'accepte les{' '}
            <a href="/conditions" className="font-medium text-blue-600 hover:underline dark:text-blue-300">
              Conditions
            </a>{' '}
            et la{' '}
            <a
              href="/confidentialite"
              className="font-medium text-blue-600 hover:underline dark:text-blue-300"
            >
              Confidentialité
            </a>{' '}
            de {APP_NAME}.
          </span>
        </label>

        {error && (
          <div className="mt-4">
            <ErrorBanner message={error} />
          </div>
        )}

        <Button
          onClick={submit}
          disabled={status === 'connecting' || !accepted || value.trim() === ''}
          className="mt-5 w-full"
        >
          <ShieldCheck size={16} />
          {status === 'connecting' ? 'Connexion...' : 'Connecter'}
        </Button>
      </Card>
    </div>
  );
}

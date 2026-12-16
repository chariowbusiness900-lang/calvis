import { useState } from 'react';
import { ExternalLink, KeyRound } from 'lucide-react';
import { useAuthStore } from '../../stores/useAuthStore';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';
import { ErrorBanner } from '../common/ErrorBanner';
import { GET_KEY_URL } from '../../lib/constants';

interface ChangeKeyModalProps {
  open: boolean;
  onClose: () => void;
}

export function ChangeKeyModal({ open, onClose }: ChangeKeyModalProps) {
  const connect = useAuthStore((s) => s.connect);
  const status = useAuthStore((s) => s.status);
  const error = useAuthStore((s) => s.error);
  const [value, setValue] = useState('');

  const submit = async () => {
    const ok = await connect(value);
    if (ok) {
      setValue('');
      onClose();
    }
  };

  return (
    <Modal open={open} title="Changer de clé API" onClose={onClose}>
      <p className="text-sm leading-relaxed text-slate-500 dark:text-slate-400">
        Colle une nouvelle clé Google AI Studio. Chaque clé a son propre quota : changer de clé
        reinitialise ton usage.
      </p>
      <a
        href={GET_KEY_URL}
        target="_blank"
        rel="noreferrer"
        className="mt-2 inline-flex items-center gap-1 text-sm font-medium text-blue-600 hover:underline dark:text-blue-300"
      >
        Obtenir une clé sur aistudio.google.com/apikey
        <ExternalLink size={13} />
      </a>
      <input
        type="password"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Colle ta nouvelle clé API"
        autoComplete="off"
        spellCheck={false}
        className="mt-4 w-full rounded-xl border border-blue-100 bg-blue-50 px-4 py-3 text-sm text-slate-800 placeholder:text-slate-400 focus:border-blue-200 focus:outline-none focus:ring-2 focus:ring-blue-600/30 dark:border-blue-900 dark:bg-[#0F1F42] dark:text-blue-50"
      />
      {error && (
        <div className="mt-3">
          <ErrorBanner message={error} />
        </div>
      )}
      <div className="mt-4 flex justify-end gap-2">
        <Button variant="secondary" onClick={onClose}>
          Annuler
        </Button>
        <Button onClick={submit} disabled={status === 'connecting' || value.trim() === ''}>
          <KeyRound size={15} />
          {status === 'connecting' ? 'Connexion...' : 'Connecter'}
        </Button>
      </div>
    </Modal>
  );
}

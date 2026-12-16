import { useState } from 'react';
import { Check, KeyRound, LogOut, RefreshCw, Settings, ShieldCheck } from 'lucide-react';
import { useAuthStore } from '../../stores/useAuthStore';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';
import { ErrorBanner } from '../common/ErrorBanner';
import { ChangeKeyModal } from './ChangeKeyModal';
import { maskKey } from '../../lib/utils';
import { cn } from '../../lib/utils';

interface KeyManagerProps {
  compact?: boolean;
}

export function KeyManager({ compact = false }: KeyManagerProps) {
  const apiKey = useAuthStore((s) => s.apiKey);
  const models = useAuthStore((s) => s.models);
  const status = useAuthStore((s) => s.status);
  const error = useAuthStore((s) => s.error);
  const disconnect = useAuthStore((s) => s.disconnect);
  const refreshModels = useAuthStore((s) => s.refreshModels);
  const [modalOpen, setModalOpen] = useState(false);

  if (!apiKey) return null;

  if (compact) {
    return (
      <div className="rounded-2xl border border-blue-100 bg-blue-50/60 p-3 dark:border-blue-900/60 dark:bg-[#0F1F42]/60">
        <div className="flex items-center gap-2">
          <KeyRound size={15} className="shrink-0 text-blue-600 dark:text-blue-300" />
          <span className="min-w-0 flex-1 truncate text-xs font-medium text-slate-600 dark:text-slate-300">
            Clé {maskKey(apiKey)}
          </span>
          <button
            onClick={() => setModalOpen(true)}
            aria-label="Changer de clé"
            title="Changer de clé"
            className="rounded-lg p-1.5 text-slate-400 hover:bg-blue-100 hover:text-blue-600 dark:hover:bg-blue-900/40 dark:hover:text-blue-300"
          >
            <Settings size={15} />
          </button>
          <button
            onClick={disconnect}
            aria-label="Deconnecter"
            title="Deconnecter"
            className="rounded-lg p-1.5 text-slate-400 hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-950/40 dark:hover:text-red-400"
          >
            <LogOut size={15} />
          </button>
        </div>
        <ChangeKeyModal open={modalOpen} onClose={() => setModalOpen(false)} />
      </div>
    );
  }

  return (
    <Card>
      <div className="flex flex-wrap items-center gap-3">
        <span className="rounded-full bg-blue-100 p-2 text-blue-600 dark:bg-blue-950 dark:text-blue-300">
          <KeyRound size={18} />
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-sm font-medium text-slate-700 dark:text-slate-200">
            Clé {maskKey(apiKey)}
          </p>
          {status === 'connected' && models.length > 0 && (
            <p className="mt-1 inline-flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
              <Check size={13} className="text-green-600 dark:text-green-400" />
              {models.length} modèles trouvés pour ta clé
            </p>
          )}
          {status === 'connecting' && (
            <p className="mt-1 text-xs text-slate-400">Chargement des modèles...</p>
          )}
        </div>
        <Badge tone="green">
          <ShieldCheck size={13} />
          Connecté
        </Badge>
      </div>

      {error && (
        <div className="mt-4">
          <ErrorBanner message={error} />
        </div>
      )}

      <div className={cn('mt-4 flex flex-wrap gap-2')}>
        <Button variant="secondary" onClick={() => setModalOpen(true)}>
          <KeyRound size={15} />
          Changer de clé
        </Button>
        <Button variant="secondary" onClick={() => void refreshModels(s) ) disabled={status === 'connecting'}>
          <RefreshCw size={15} className={status === 'connecting' ? 'animate-spin' : ''} />
          Actualiser les modèles
        </Button>
        <Button variant="danger" onClick={disconnect}>
          <LogOut size={15} />
          Deconnecter
        </Button>
      </div>

      <ChangeKeyModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </Card>
  );
}

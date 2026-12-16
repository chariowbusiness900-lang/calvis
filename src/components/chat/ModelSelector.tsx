import { useEffect } from 'react';
import { Brain, Zap } from 'lucide-react';
import { useAuthStore } from '../../stores/useAuthStore';
import { useModelStore } from '../../stores/useModelStore';
import { DEFAULT_TEMPERATURES } from '../../lib/constants';
import { Badge } from '../ui/Badge';

export function ModelSelector() {
  const models = useAuthStore((s) => s.models);
  const selectedModel = useModelStore((s) => s.selectedModel);
  const setModel = useModelStore((s) => s.setModel);
  const temperature = useModelStore((s) => s.temperature);
  const setTemperature = useModelStore((s) => s.setTemperature);

  const current = models.some((m) => m.id === selectedModel)
    ? (selectedModel ?? models[0]?.id ?? '')
    : (models[0]?.id ?? '');

  useEffect(() => {
    if (current !== '' && current !== selectedModel && models.length > 0) setModel(current);
  }, [current, selectedModel, models.length, setModel]);

  return (
    <div className="flex flex-wrap items-center gap-3">
      <label className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
        {current.includes('pro') || current.includes('thinking') ? (
          <Brain size={16} className="text-blue-600 dark:text-blue-300" />
        ) : (
          <Zap size={16} className="text-blue-600 dark:text-blue-300" />
        )}
        <select
          value={current}
          onChange={(e) => setModel(e.target.value)}
          aria-label="Choisir le modèle"
          className="max-w-56 rounded-xl border border-blue-100 bg-white px-3 py-2 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-600/30 dark:border-blue-900 dark:bg-[#0F1F42] dark:text-blue-50"
        >
          {models.map((m) => (
            <option key={m.id} value={m.id}>
              {m.displayName}
            </option>
          ))}
        </select>
      </label>
      <label className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
        Créativité
        <select
          value={temperature}
          onChange={(e) => setTemperature(Number(e.target.value))}
          aria-label="Choisir la créativité"
          className="rounded-xl border border-blue-100 bg-white px-3 py-2 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-600/30 dark:border-blue-900 dark:bg-[#0F1F42] dark:text-blue-50"
        >
          {DEFAULT_TEMPERATURES.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </label>
      {models.length > 0 && <Badge>{models.length} modèles</Badge>}
    </div>
  );
}

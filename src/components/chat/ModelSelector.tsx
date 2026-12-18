import { ModelDropdown } from "@/components/chat/ModelDropdown";
import { TEMPERATURE_LABELS, TEMPERATURE_OPTIONS } from "@/lib/constants";
import { useModelStore } from "@/stores/useModelStore";
import type { Temperature } from "@/types/api";

export function ModelSelector() {
  const models = useModelStore((state) => state.models);
  const selectedModelId = useModelStore((state) => state.selectedModelId);
  const loading = useModelStore((state) => state.status === "loading");
  const setSelectedModel = useModelStore((state) => state.setSelectedModel);
  const temperature = useModelStore((state) => state.temperature);
  const setTemperature = useModelStore((state) => state.setTemperature);

  return (
    <div className="flex min-w-0 flex-1 items-center gap-2 sm:ml-auto sm:flex-none">
      <ModelDropdown
        models={models}
        selectedModelId={selectedModelId}
        loading={loading}
        onSelect={setSelectedModel}
      />

      <label className="inline-flex h-11 shrink-0 items-center gap-2 rounded-btn border border-line bg-surface px-3 text-ink shadow-sm focus-within:border-brand focus-within:ring-2 focus-within:ring-brand/20">
        <span className="hidden text-xs whitespace-nowrap text-muted sm:inline">Créativité</span>
        <select
          value={temperature}
          onChange={(event) => setTemperature(Number(event.target.value) as Temperature)}
          aria-label="Créativité"
          className="cursor-pointer rounded-input bg-transparent py-1 text-[13px] font-medium text-ink focus:outline-none"
        >
          {TEMPERATURE_OPTIONS.map((option) => (
            <option key={option} value={option}>
              {TEMPERATURE_LABELS[option]}
            </option>
          ))}
        </select>
      </label>
    </div>
  );
}

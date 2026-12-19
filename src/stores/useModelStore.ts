import { create } from "zustand";
import {
  CUSTOM_INSTRUCTION_MAX_LENGTH,
  ERROR_MESSAGES,
  FALLBACK_MODELS,
  TEMPERATURE_OPTIONS,
} from "@/lib/constants";
import { fetchModels, getErrorInfo } from "@/lib/gemini";
import {
  readInstruction,
  readModelPreference,
  readTemperaturePreference,
  readWebSearch,
  writeInstruction,
  writeModelPreference,
  writeTemperaturePreference,
  writeWebSearch,
} from "@/lib/storage";
import type {
  GeminiErrorKind,
  GeminiModel,
  ModelSource,
  ModelsStatus,
  Temperature,
} from "@/types/api";

export type LoadModelsResult = {
  ok: boolean;
  kind: GeminiErrorKind | null;
  message: string | null;
};

type ModelState = {
  models: GeminiModel[];
  selectedModelId: string | null;
  temperature: Temperature;
  instruction: string;
  webSearch: boolean;
  status: ModelsStatus;
  source: ModelSource | null;
  error: string | null;
  errorKind: GeminiErrorKind | null;
  notice: string | null;
  loadModels: (rawKey: string) => Promise<LoadModelsResult>;
  adoptModels: (models: GeminiModel[]) => void;
  setSelectedModel: (modelId: string) => void;
  setTemperature: (value: Temperature) => void;
  setInstruction: (value: string) => void;
  toggleWebSearch: () => void;
  reset: () => void;
};

const FALLBACK_KINDS: readonly GeminiErrorKind[] = ["network", "server", "unknown"];

function pickSelectedModel(models: GeminiModel[], previousId: string | null): string | null {
  if (previousId && models.some((model) => model.id === previousId)) return previousId;

  const preferred =
    models.find((model) => model.id === "gemini-3.8-flash") ??
    models.find((model) => model.id.includes("3.8") && /flash/i.test(model.id)) ??
    models.find((model) => model.id.includes("3.8")) ??
    models[0];
  return preferred?.id ?? null;
}

let requestSequence = 0;
let inFlight: { key: string; outcome: Promise<LoadModelsResult> } | null = null;

export const useModelStore = create<ModelState>((set, get) => ({
  models: [],
  selectedModelId: null,
  temperature: readTemperaturePreference(),
  instruction: readInstruction(),
  webSearch: readWebSearch(),
  status: "idle",
  source: null,
  error: null,
  errorKind: null,
  notice: null,

  loadModels: (rawKey) => {
    const key = rawKey.trim();
    if (key === "") {
      const message = ERROR_MESSAGES.emptyKey;
      set({
        models: [],
        selectedModelId: null,
        status: "error",
        source: null,
        error: message,
        errorKind: "invalid_key",
        notice: null,
      });
      return Promise.resolve({ ok: false, kind: "invalid_key", message });
    }

    if (inFlight && inFlight.key === key) return inFlight.outcome;

    const sequence = ++requestSequence;
    const previousSelected = get().selectedModelId ?? readModelPreference();
    set({ status: "loading", error: null, errorKind: null, notice: null, source: null });

    const outcome = (async (): Promise<LoadModelsResult> => {
      try {
        const models = await fetchModels(key);
        if (sequence !== requestSequence) return { ok: false, kind: null, message: null };

        const usesFallback = models.length === 0;
        const available = usesFallback ? FALLBACK_MODELS : models;
        const notice = usesFallback ? ERROR_MESSAGES.emptyModels : null;
        set({
          models: available,
          selectedModelId: pickSelectedModel(available, previousSelected),
          status: "ready",
          source: usesFallback ? "fallback" : "api",
          error: null,
          errorKind: null,
          notice,
        });
        return { ok: true, kind: null, message: notice };
      } catch (cause) {
        const info = getErrorInfo(cause);
        if (sequence !== requestSequence) return { ok: false, kind: null, message: null };

        if (FALLBACK_KINDS.includes(info.kind)) {
          set({
            models: FALLBACK_MODELS,
            selectedModelId: pickSelectedModel(FALLBACK_MODELS, previousSelected),
            status: "ready",
            source: "fallback",
            error: null,
            errorKind: null,
            notice: ERROR_MESSAGES.modelsUnavailable,
          });
          return { ok: true, kind: null, message: ERROR_MESSAGES.modelsUnavailable };
        }

        set({
          models: [],
          selectedModelId: null,
          status: "error",
          source: null,
          error: info.message,
          errorKind: info.kind,
          notice: null,
        });
        return { ok: false, kind: info.kind, message: info.message };
      }
    })();

    inFlight = { key, outcome };
    void outcome.finally(() => {
      if (inFlight?.outcome === outcome) inFlight = null;
    });
    return outcome;
  },

  adoptModels: (models) => {
    if (models.length === 0) return;
    requestSequence += 1;
    inFlight = null;
    set({
      models,
      selectedModelId: pickSelectedModel(models, get().selectedModelId ?? readModelPreference()),
      status: "ready",
      source: "api",
      error: null,
      errorKind: null,
      notice: null,
    });
  },

  setSelectedModel: (modelId) => {
    if (!get().models.some((model) => model.id === modelId)) return;
    writeModelPreference(modelId);
    set({ selectedModelId: modelId });
  },

  setTemperature: (value) => {
    if (!TEMPERATURE_OPTIONS.includes(value)) return;
    writeTemperaturePreference(value);
    set({ temperature: value });
  },

  setInstruction: (value) => {
    const instruction = value.trim().slice(0, CUSTOM_INSTRUCTION_MAX_LENGTH);
    writeInstruction(instruction);
    set({ instruction });
  },

  toggleWebSearch: () => {
    const webSearch = !get().webSearch;
    writeWebSearch(webSearch);
    set({ webSearch });
  },

  reset: () => {
    requestSequence += 1;
    inFlight = null;
    set({
      models: [],
      selectedModelId: null,
      status: "idle",
      source: null,
      error: null,
      errorKind: null,
      notice: null,
    });
  },
}));

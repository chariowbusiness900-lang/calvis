import { create } from 'zustand';
import { loadJson, saveJson } from '../lib/storage';
import { z } from 'zod';
import { STORAGE_KEYS } from '../lib/constants';

const persistedSchema = z.object({
  selectedModel: z.string().nullable(),
  temperature: z.number(),
});

interface ModelState {
  selectedModel: string | null;
  temperature: number;
  hydrate: () => void;
  setModel: (id: string) => void;
  setTemperature: (t: number) => void;
}

function readPersisted(): { selectedModel: string | null; temperature: number } {
  return loadJson(
    STORAGE_KEYS.model,
    persistedSchema,
    { selectedModel: null, temperature: 0.7 },
  );
}

export const useModelStore = create<ModelState>((set) => ({
  selectedModel: null,
  temperature: 0.7,

  hydrate: () => {
    const p = readPersisted();
    set({ selectedModel: p.selectedModel, temperature: p.temperature });
  },

  setModel: (id: string) => {
    set({ selectedModel: id });
    saveJson(STORAGE_KEYS.model, { selectedModel: id, temperature: useModelStore.getState().temperature });
  },

  setTemperature: (t: number) => {
    set({ temperature: t });
    saveJson(STORAGE_KEYS.model, { selectedModel: useModelStore.getState().selectedModel, temperature: t });
  },
}));

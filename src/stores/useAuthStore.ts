import { create } from 'zustand';
import { fetchModels, GeminiError } from '../lib/gemini';
import { readRaw, removeRaw, writeRaw } from '../lib/storage';
import { STORAGE_KEYS } from '../lib/constants';
import type { GeminiModel } from '../types/api';

export type AuthStatus = 'idle' | 'connecting' | 'connected' | 'error';

interface AuthState {
  apiKey: string | null;
  status: AuthStatus;
  models: GeminiModel[];
  error: string | null;
  hydrate: () => Promise<void>;
  connect: (key: string) => Promise<boolean>;
  disconnect: () => void;
  refreshModels: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  apiKey: null,
  status: 'idle',
  models: [],
  error: null,

  hydrate: async () => {
    const key = readRaw(STORAGE_KEYS.apiKey);
    if (!key || key.trim() === '') return;
    set({ apiKey: key, status: 'connecting' });
    await get().refreshModels();
  },

  connect: async (rawKey: string) => {
    const key = rawKey.trim();
    if (key === '') {
      set({ status: 'error', error: 'Colle ta clé API.' });
      return false;
    }
    writeRaw(STORAGE_KEYS.apiKey, key);
    set({ apiKey: key, status: 'connecting', error: null });
    try {
      const models = await fetchModels(key);
      set({ models, status: 'connected', error: null });
      return true;
    } catch (e) {
      const message = e instanceof GeminiError ? e.message : 'Erreur inconnue.';
      set({ status: 'error', error: message });
      return false;
    }
  },

  disconnect: () => {
    removeRaw(STORAGE_KEYS.apiKey);
    set({ apiKey: null, status: 'idle', models: [], error: null });
  },

  refreshModels: async () => {
    const key = get().apiKey;
    if (!key) return;
    set({ status: 'connecting', error: null });
    try {
      const models = await fetchModels(key);
      set({ models, status: 'connected', error: null });
    } catch (e) {
      const message = e instanceof GeminiError ? e.message : 'Erreur inconstant.';
      set({ status: 'error', error: message });
    }
  },
}));

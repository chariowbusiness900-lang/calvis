import { create } from 'zustand';
import { readRaw, writeRaw } from '../lib/storage';
import { STORAGE_KEYS } from '../lib/constants';

export type ThemeMode = 'light' | 'dark' | 'system';

interface UIState {
  theme: ThemeMode;
  consentAccepted: boolean;
  setTheme: (t: ThemeMode) => void;
  acceptConsent: () => void;
  hydrate: () => void;
}

export const useUIStore = create<UIState>((set) => ({
  theme: 'system',
  consentAccepted: false,

  hydrate: () => {
    const raw = readRaw(STORAGE_KEYS.theme);
    const theme: ThemeMode = raw === 'light' || raw === 'dark' ? raw : 'system';
    const consentAccepted = readRaw(STORAGE_KEYS.consent) === '1';
    set({ theme, consentAccepted });
  },

  setTheme: (t: ThemeMode) => {
    writeRaw(STORAGE_KEYS.theme, t);
    set({ theme: t });
  },

  acceptConsent: () => {
    writeRaw(STORAGE_KEYS.consent, '1');
    set({ consentAccepted: true });
  },
}));

import { create } from "zustand";
import { clearApiKey, readApiKey, writeApiKey } from "@/lib/storage";

type AuthState = {
  apiKey: string | null;
  connect: (rawKey: string) => string | null;
  disconnect: () => void;
};

/**
 * Seule règle d'admission : la clé ne doit pas être vide après trim().
 * Aucun préfixe, aucune longueur, aucun format, aucun caractère n'est contrôlé.
 */
export const useAuthStore = create<AuthState>((set) => ({
  apiKey: readApiKey(),

  connect: (rawKey) => {
    const key = rawKey.trim();
    if (key === "") return null;
    writeApiKey(key);
    set({ apiKey: key });
    return key;
  },

  disconnect: () => {
    clearApiKey();
    set({ apiKey: null });
  },
}));

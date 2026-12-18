import { create } from "zustand";
import { readConsent, readTheme, writeConsent, writeTheme } from "@/lib/storage";
import type { Theme } from "@/types/ui";

type UIState = {
  theme: Theme;
  sidebarOpen: boolean;
  consentGiven: boolean;
  changeKeyModalOpen: boolean;
  instructionModalOpen: boolean;
  drafts: Record<string, string>;
  setTheme: (theme: Theme) => void;
  openSidebar: () => void;
  closeSidebar: () => void;
  toggleSidebar: () => void;
  giveConsent: () => void;
  openChangeKeyModal: () => void;
  closeChangeKeyModal: () => void;
  openInstructionModal: () => void;
  closeInstructionModal: () => void;
  setDraft: (key: string, text: string) => void;
};

export const useUIStore = create<UIState>((set, get) => ({
  theme: readTheme(),
  sidebarOpen: false,
  consentGiven: readConsent(),
  changeKeyModalOpen: false,
  instructionModalOpen: false,
  drafts: {},

  setTheme: (theme) => {
    writeTheme(theme);
    set({ theme });
  },

  openSidebar: () => set({ sidebarOpen: true }),
  closeSidebar: () => set({ sidebarOpen: false }),
  toggleSidebar: () => set({ sidebarOpen: !get().sidebarOpen }),

  giveConsent: () => {
    writeConsent();
    set({ consentGiven: true });
  },

  openChangeKeyModal: () => set({ changeKeyModalOpen: true }),
  closeChangeKeyModal: () => set({ changeKeyModalOpen: false }),

  openInstructionModal: () => set({ instructionModalOpen: true }),
  closeInstructionModal: () => set({ instructionModalOpen: false }),

  setDraft: (key, text) => {
    const drafts = { ...get().drafts };
    if (text === "") delete drafts[key];
    else drafts[key] = text;
    set({ drafts });
  },
}));

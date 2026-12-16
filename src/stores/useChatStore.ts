import { create } from 'zustand';
import type { Chat, ChatMessage } from '../types/chat';
import { chatsSchema, loadJson, saveJson } from '../lib/storage';
import { STORAGE_KEYS } from '../lib/constants';
import { truncate, uid } from '../lib/utils';

interface ChatState {
  chats: Chat[];
  currentChatId: string | null;
  hydrate: () => void;
  setCurrentChat: (id: string | null) => void;
  createChat: () => string;
  deleteChat: (id: string) => void;
  renameChat: (id: string, title: string) => void;
  addMessage: (chatId: string, message: ChatMessage) => void;
  clearAll: () => void;
}

function persist(chats: Chat[]): void {
  saveJson(STORAGE_KEYS.chats, chats);
}

export const useChatStore = create<ChatState>((set, get) => ({
  chats: [],
  currentChatId: null,

  hydrate: () => {
    const chats = loadJson(STORAGE_KEYS.chats, chatsSchema, []);
    chats.sort((a, b) => b.updatedAt - a.updatedAt);
    set({ chats, currentChatId: chats[0]?.id ?? null });
  },

  setCurrentChat: (id: string | null) => set({ currentChatId: id }),

  createChat: () => {
    const now = Date.now();
    const chat: Chat = { id: uid(), title: 'Nouvelle discussion', createdAt: now, updatedAt: now, messages: [] };
    const chats = [chat, ...get().chats];
    persist(chats);
    set({ chats, currentChatId: chat.id });
    return chat.id;
  },

  deleteChat: (id: string) => {
    const chats = get().chats.filter((c) => c.id !== id);
    persist(chats);
    const currentChatId = get().currentChatId === id ? (chats[0]?.id ?? null) : get().currentChatId;
    set({ chats, currentChatId });
  },

  renameChat: (id: string, title: string) => {
    const chats = get().chats.map((c) => (c.id === id ? { ...c, title, updatedAt: Date.now() } : c));
    persist(chats);
    set({ chats });
  },

  addMessage: (chatId: string, message: ChatMessage) => {
    const chats = get().chats.map((c) => {
      if (c.id !== chatId) return c;
      const messages = [...c.messages, message];
      const title =
        c.messages.length === 0 && message.role === 'user' ? truncate(message.content, 40) : c.title;
      return { ...c, messages, title, updatedAt: Date.now() };
    });
    chats.sort((a, b) => b.updatedAt - a.updatedAt);
    persist(chats);
    set({ chats });
  },

  clearAll: () => {
    persist([]);
    set({ chats: [], currentChatId: null });
  },
}));

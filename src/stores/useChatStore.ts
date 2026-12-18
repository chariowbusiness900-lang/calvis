import { create } from "zustand";
import { EMPTY_CHAT_TITLE, TITLE_MAX_LENGTH } from "@/lib/constants";
import { readChats, writeChats } from "@/lib/storage";
import { createChatTitle, createId, firstCharacters } from "@/lib/utils";
import type { Chat, ChatMessage, ChatMessageDraft } from "@/types/chat";

type ChatState = {
  chats: Chat[];
  currentChatId: string | null;
  storageFailed: boolean;
  createChat: () => string;
  setCurrentChat: (chatId: string | null) => void;
  deleteChat: (chatId: string) => void;
  renameChat: (chatId: string, title: string) => void;
  addMessage: (chatId: string, draft: ChatMessageDraft) => ChatMessage | null;
  truncateFrom: (chatId: string, messageId: string) => void;
  clearAll: () => void;
  hydrate: () => Promise<void>;
};

function byMostRecent(a: Chat, b: Chat): number {
  return b.updatedAt - a.updatedAt;
}

export const useChatStore = create<ChatState>((set, get) => {
  const persist = (chats: Chat[]) => {
    void writeChats(chats).then((saved) => set({ storageFailed: !saved }));
  };

  return {
    chats: [],
    currentChatId: null,
    storageFailed: false,

    hydrate: async () => {
      const chats = (await readChats()).sort(byMostRecent);
      set({ chats, currentChatId: chats[0]?.id ?? null });
    },

    createChat: () => {
      const now = Date.now();
      const chat: Chat = {
        id: createId("chat"),
        title: EMPTY_CHAT_TITLE,
        createdAt: now,
        updatedAt: now,
        messages: [],
      };
      const chats = [chat, ...get().chats];
      persist(chats);
      set({ chats, currentChatId: chat.id });
      return chat.id;
    },

    setCurrentChat: (chatId) => {
      if (chatId !== null && !get().chats.some((chat) => chat.id === chatId)) return;
      set({ currentChatId: chatId });
    },

    deleteChat: (chatId) => {
      const state = get();
      const remaining = state.chats.filter((chat) => chat.id !== chatId);
      const currentChatId =
        state.currentChatId === chatId ? (remaining[0]?.id ?? null) : state.currentChatId;
      persist(remaining);
      set({ chats: remaining, currentChatId });
    },

    renameChat: (chatId, title) => {
      const cleanTitle = firstCharacters(title, 80).replace(/\s+/g, " ").trim();
      if (cleanTitle === "") return;
      const chats = get().chats.map((chat) =>
        chat.id === chatId ? { ...chat, title: cleanTitle } : chat,
      );
      persist(chats);
      set({ chats });
    },

    addMessage: (chatId, draft) => {
      const chat = get().chats.find((item) => item.id === chatId);
      if (!chat) return null;

      const message: ChatMessage = {
        id: createId("msg"),
        role: draft.role,
        content: draft.content,
        createdAt: Date.now(),
      };
      if (draft.modelId !== undefined) message.modelId = draft.modelId;
      if (draft.modelLabel !== undefined) message.modelLabel = draft.modelLabel;
      if (draft.sources !== undefined) message.sources = draft.sources;
      if (draft.searchHtml !== undefined) message.searchHtml = draft.searchHtml;

      const isFirstMessage = chat.messages.length === 0;
      const autoTitle = isFirstMessage ? createChatTitle(draft.content, TITLE_MAX_LENGTH) : "";
      const title = isFirstMessage && autoTitle !== "" ? autoTitle : chat.title;

      const updatedChat: Chat = {
        ...chat,
        title,
        updatedAt: message.createdAt,
        messages: [...chat.messages, message],
      };
      const chats = [updatedChat, ...get().chats.filter((item) => item.id !== chatId)];
      persist(chats);
      set({ chats });
      return message;
    },

    truncateFrom: (chatId, messageId) => {
      const chat = get().chats.find((item) => item.id === chatId);
      const index = chat ? chat.messages.findIndex((message) => message.id === messageId) : -1;
      if (!chat || index === -1) return;
      const chats = get().chats.map((item) =>
        item.id === chatId ? { ...item, messages: item.messages.slice(0, index) } : item,
      );
      persist(chats);
      set({ chats });
    },

    clearAll: () => {
      persist([]);
      set({ chats: [], currentChatId: null });
    },
  };
});

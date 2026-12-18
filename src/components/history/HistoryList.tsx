import { MessageSquare, Search } from "lucide-react";
import { useMemo } from "react";
import { HistoryItem } from "@/components/history/HistoryItem";
import type { Chat } from "@/types/chat";

type HistoryListProps = {
  chats: Chat[];
  currentChatId: string | null;
  query: string;
  onSelect: (chatId: string) => void;
  onDelete: (chatId: string) => void;
  onRename: (chatId: string, title: string) => void;
};

function normalizeForSearch(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

export function HistoryList({
  chats,
  currentChatId,
  query,
  onSelect,
  onDelete,
  onRename,
}: HistoryListProps) {
  const filteredChats = useMemo(() => {
    const sorted = [...chats].sort((a, b) => b.updatedAt - a.updatedAt);
    const needle = normalizeForSearch(query.trim());
    if (needle === "") return sorted;
    return sorted.filter(
      (chat) =>
        normalizeForSearch(chat.title).includes(needle) ||
        chat.messages.some((message) => normalizeForSearch(message.content).includes(needle)),
    );
  }, [chats, query]);

  if (chats.length === 0) {
    return (
      <div className="flex flex-col items-center gap-2 rounded-card border border-line bg-field px-4 py-8 text-center">
        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-soft text-muted">
          <MessageSquare className="h-[18px] w-[18px]" aria-hidden="true" />
        </span>
        <p className="text-sm font-medium text-ink">Aucune discussion pour l'instant</p>
        <p className="max-w-[14rem] text-xs leading-5 text-muted">
          Lance une nouvelle discussion : elle apparaîtra ici, rien que sur cet appareil.
        </p>
      </div>
    );
  }

  if (filteredChats.length === 0) {
    return (
      <div className="flex flex-col items-center gap-2 rounded-card border border-line bg-field px-4 py-8 text-center">
        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-soft text-muted">
          <Search className="h-[18px] w-[18px]" aria-hidden="true" />
        </span>
        <p className="text-sm font-medium text-ink">Aucun résultat</p>
        <p className="max-w-[14rem] text-xs leading-5 text-muted">
          Essaie un autre mot-clé ou efface la recherche.
        </p>
      </div>
    );
  }

  return (
    <div>
      <p className="sr-only" role="status" aria-live="polite">
        {filteredChats.length} discussion{filteredChats.length > 1 ? "s" : ""} affichée
        {filteredChats.length > 1 ? "s" : ""}
      </p>
      <ul className="flex flex-col gap-1.5">
        {filteredChats.map((chat) => (
          <HistoryItem
            key={chat.id}
            chat={chat}
            isActive={chat.id === currentChatId}
            onSelect={onSelect}
            onDelete={onDelete}
            onRename={onRename}
          />
        ))}
      </ul>
    </div>
  );
}

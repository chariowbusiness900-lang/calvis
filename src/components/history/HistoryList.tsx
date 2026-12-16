import { MessageSquareOff } from 'lucide-react';
import type { Chat } from '../../types/chat';
import { HistoryItem } from './HistoryItem';

interface HistoryListProps {
  chats: Chat[];
  currentChatId: string | null;
  onSelect: (id: string) => void;
  onDelete: (id: string) => void;
}

export function HistoryList({ chats, currentChatId, onSelect, onDelete }: HistoryListProps) {
  if (chats.length === 0) {
    return (
      <div className="flex flex-col items-center gap-2 px-3 py-8 text-center">
        <MessageSquareOff size={22} className="text-slate-300 dark:text-slate-600" />
        <p className="text-sm text-slate-400">Aucune discussion pour le moment.</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-0.5">
      {chats.map((chat) => (
        <HistoryItem
          key={chat.id}
          chat={chat}
          active={chat.id === currentChatId}
          onSelect={() => onSelect(chat.id)}
          onDelete={() => onDelete(chat.id)}
        />
      ))}
    </div>
  );
}

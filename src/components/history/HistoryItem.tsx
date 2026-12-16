import { MessageSquare, Trash2 } from 'lucide-react';
import type { Chat } from '../../types/chat';
import { cn, formatDate } from '../../lib/utils';

interface HistoryItemProps {
  chat: Chat;
  active: boolean;
  onSelect: () => void;
  onDelete: () => void;
}

export function HistoryItem({ chat, active, onSelect, onDelete }: HistoryItemProps) {
  return (
    <div
      className={cn(
        'group flex items-center gap-2 rounded-xl px-3 py-2 transition-colors',
        active
          ? 'bg-blue-100 dark:bg-[#0F1F42]'
          : 'hover:bg-blue-100/70 dark:hover:bg-[#0F1F42]/70',
      )}
    >
      <button onClick={onSelect} className="flex min-w-0 flex-1 items-center gap-2.5 text-left">
        <MessageSquare
          size={15}
          className={cn(
            'shrink-0',
            active ? 'text-blue-600 dark:text-blue-300' : 'text-slate-400',
          )}
        />
        <span className="min-w-0 flex-1">
          <span
            className={cn(
              'block truncate text-sm',
              active
                ? 'font-medium text-blue-700 dark:text-blue-200'
                : 'text-slate-700 dark:text-slate-300',
            )}
          >
            {chat.title}
          </span>
          <span className="block text-xs text-slate-400">
            {chat.messages.length} message{chat.messages.length > 1 ? 's' : ''} · {formatDate(chat.updatedAt)}
          </span>
        </span>
      </button>
      <button
        onClick={onDelete}
        aria-label={`Supprimer ${chat.title}`}
        className="shrink-0 rounded-lg p-1.5 text-slate-400 opacity-0 transition-opacity hover:bg-red-50 hover:text-red-600 group-hover:opacity-100 dark:hover:bg-red-950/40 dark:hover:text-red-400"
      >
        <Trash2 size={14} />
      </button>
    </div>
  );
}

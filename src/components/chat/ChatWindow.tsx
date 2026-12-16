import { useEffect, useRef } from 'react';
import { Sparkles } from 'lucide-react';
import { useChatStore } from '../../stores/useChatStore';
import { MessageBubble } from './MessageBubble';

interface ChatWindowProps {
  sending: boolean;
}

export function ChatWindow({ sending }: ChatWindowProps) {
  const chats = useChatStore((s) => s.chats);
  const currentChatId = useChatStore((s) => s.currentChatId);
  const chat = chats.find((c) => c.id === currentChatId) ?? null;
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chat?.messages.length, sending]);

  return (
    <div className="flex flex-col gap-5">
      {chat?.messages.map((m) => <MessageBubble key={m.id} message={m} />)}
      {sending && (
        <div className="flex items-center gap-2.5">
          <span className="rounded-full bg-blue-100 p-2 text-blue-600 dark:bg-blue-950 dark:text-blue-300">
            <Sparkles size={15} />
          </span>
          <div className="flex items-center gap-2 rounded-2xl border border-blue-100 bg-white px-4 py-3 dark:border-blue-900/60 dark:bg-[#0A152E]">
            <span className="text-sm text-slate-500 dark:text-slate-400">Calvis réfléchit...</span>
            <span className="flex gap-1">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-blue-300" />
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-blue-400 [animation-delay:150ms]" />
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-blue-500 [animation-delay:300ms]" />
            </span>
          </div>
        </div>
      )}
      <div ref={bottomRef} />
    </div>
  );
}

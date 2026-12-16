import { useState } from 'react';
import { Check, Copy, Sparkles } from 'lucide-react';
import type { ChatMessage } from '../../types/chat';
import { cn, formatTime } from '../../lib/utils';

interface MessageBubbleProps {
  message: ChatMessage;
}

export function MessageBubble({ message }: MessageBubbleProps) {
  const [copied, setCopied] = useState(false);
  const isUser = message.role === 'user';

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(message.content);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // Presse-papiers indisponible : on ignore.
    }
  };

  return (
    <div className={cn('flex w-full gap-2.5', isUser ? 'justify-end' : 'justify-start')}>
      {!isUser && (
        <span className="mt-1 shrink-0 rounded-full bg-blue-100 p-2 text-blue-600 dark:bg-blue-950 dark:text-blue-300">
          <Sparkles size={15} />
        </span>
      )}
      <div className={cn('flex max-w-[80%] flex-col gap-1', isUser && 'items-end')}>
        <div
          className={cn(
            'rounded-2xl px-4 py-3 text-[15px] leading-relaxed whitespace-pre-wrap',
            isUser
              ? 'rounded-br-md bg-blue-600 text-white dark:bg-blue-500'
              : 'rounded-bl-md border border-blue-100 bg-white text-slate-800 dark:border-blue-900/60 dark:bg-[#0A152E] dark:text-blue-50',
          )}
        >
          {message.content}
        </div>
        <div className="flex items-center gap-2 px-1 text-xs text-slate-400">
          <span>{formatTime(message.createdAt)}</span>
          {!isUser && message.model && <span>· {message.model}</span>}
          {!isUser && (
            <button
              onClick={copy}
              className="inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 hover:bg-blue-100 hover:text-blue-600 dark:hover:bg-[#0F1F42] dark:hover:text-blue-300"
              aria-label="Copier la réponse"
            >
              {copied ? <Check size={12} /> : <Copy size={12} />}
              {copied ? 'Copié' : 'Copier'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

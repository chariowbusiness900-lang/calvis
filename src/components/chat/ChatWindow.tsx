import { ArrowDown, Sparkles } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { MarkdownContent } from "@/components/chat/MarkdownContent";
import { MessageBubble } from "@/components/chat/MessageBubble";
import type { ChatMessage } from "@/types/chat";

type ChatWindowProps = {
  messages: ChatMessage[];
  isLoading: boolean;
  streamingText: string;
  onRegenerate?: () => void;
  onEdit?: (messageId: string) => void;
};

function ThinkingBubble() {
  return (
    <div className="flex items-start gap-3" role="status" aria-live="polite">
      <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-soft text-brand-accent">
        <Sparkles className="h-4 w-4" aria-hidden="true" />
      </span>
      <div className="min-w-0 max-w-[85%] flex-1 rounded-card rounded-tl-md border border-line bg-surface px-4 py-3.5 shadow-sm sm:px-5">
        <p className="text-sm font-medium text-brand-strong">Calvis réfléchit...</p>
        <div className="mt-3 space-y-2" aria-hidden="true">
          <span className="skeleton h-3 w-[88%]" />
          <span className="skeleton h-3 w-[70%]" />
          <span className="skeleton h-3 w-[46%]" />
        </div>
      </div>
    </div>
  );
}

function StreamingBubble({ text }: { text: string }) {
  return (
    <div className="flex items-start gap-3" aria-live="off">
      <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-soft text-brand-accent">
        <Sparkles className="h-4 w-4" aria-hidden="true" />
      </span>
      <div className="min-w-0 max-w-[90%] flex-1 sm:max-w-[85%]">
        <div className="rounded-card rounded-tl-md border border-line bg-surface px-4 py-3.5 shadow-sm sm:px-5">
          <MarkdownContent content={text} />
        </div>
      </div>
    </div>
  );
}

export function ChatWindow({
  messages,
  isLoading,
  streamingText,
  onRegenerate,
  onEdit,
}: ChatWindowProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const stickToBottomRef = useRef(true);
  const [showJump, setShowJump] = useState(false);

  useEffect(() => {
    const container = scrollRef.current;
    if (!container) return;
    if (messages[messages.length - 1]?.role === "user") stickToBottomRef.current = true;
    if (!stickToBottomRef.current) return;
    container.scrollTo({ top: container.scrollHeight, behavior: "auto" });
  }, [messages, isLoading, streamingText]);

  const handleScroll = () => {
    const container = scrollRef.current;
    if (!container) return;
    const atBottom = container.scrollHeight - container.scrollTop - container.clientHeight < 80;
    stickToBottomRef.current = atBottom;
    setShowJump(!atBottom);
  };

  const scrollToBottom = () => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  };

  const lastIndex = messages.length - 1;
  let lastUserIndex = -1;
  for (let index = 0; index < messages.length; index += 1) {
    if (messages[index]?.role === "user") lastUserIndex = index;
  }

  return (
    <div className="relative min-h-0 flex-1">
      <div
        ref={scrollRef}
        role="log"
        aria-label="Conversation avec Calvis"
        aria-live="polite"
        onScroll={handleScroll}
        className="h-full overflow-y-auto"
      >
        <div className="mx-auto flex w-full max-w-3xl flex-col gap-5 px-4 py-6 sm:px-6 sm:py-8">
          {messages.map((message, index) => (
            <MessageBubble
              key={message.id}
              message={message}
              onRegenerate={
                index === lastIndex && message.role === "model" ? onRegenerate : undefined
              }
              onEdit={index === lastUserIndex && onEdit ? () => onEdit(message.id) : undefined}
            />
          ))}
          {streamingText !== "" ? (
            <StreamingBubble text={streamingText} />
          ) : isLoading ? (
            <ThinkingBubble />
          ) : null}
        </div>
      </div>

      {showJump ? (
        <button
          type="button"
          onClick={scrollToBottom}
          aria-label="Aller au dernier message"
          title="Aller en bas"
          className="absolute bottom-3 left-1/2 inline-flex h-9 w-9 -translate-x-1/2 items-center justify-center rounded-full border border-line-strong bg-surface text-brand-accent shadow-sm transition-colors hover:bg-hover focus-visible:ring-2 focus-visible:ring-brand/45 focus-visible:outline-none"
        >
          <ArrowDown className="h-4 w-4" aria-hidden="true" />
        </button>
      ) : null}
    </div>
  );
}

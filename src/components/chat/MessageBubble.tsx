import { Check, Copy, Pencil, RotateCcw, Sparkles } from "lucide-react";
import { MarkdownContent } from "@/components/chat/MarkdownContent";
import { useCopy } from "@/hooks/useCopy";
import { formatTime } from "@/lib/utils";
import type { ChatMessage } from "@/types/chat";

const ACTION_BUTTON_CLASS =
  "inline-flex items-center gap-1.5 rounded-full px-2 py-1 text-[11px] leading-4 font-medium text-muted transition-colors hover:bg-hover hover:text-brand-strong focus-visible:ring-2 focus-visible:ring-brand/45 focus-visible:outline-none";

type MessageBubbleProps = {
  message: ChatMessage;
  onRegenerate?: () => void;
  onEdit?: () => void;
};

export function MessageBubble({ message, onRegenerate, onEdit }: MessageBubbleProps) {
  const { copied, copy } = useCopy();

  if (message.role === "user") {
    return (
      <div className="flex justify-end">
        <div className="flex max-w-[88%] flex-col items-end gap-1 sm:max-w-[78%]">
          <div className="rounded-card rounded-br-md bg-brand px-4 py-3 text-[15px] leading-7 text-on-brand shadow-sm sm:px-5">
            <p className="break-words whitespace-pre-wrap">{message.content}</p>
          </div>
          <div className="flex items-center gap-2 px-1">
            <p className="text-[11px] leading-4 text-muted">{formatTime(message.createdAt)}</p>
            {onEdit ? (
              <button
                type="button"
                onClick={onEdit}
                aria-label="Modifier ce message"
                title="Modifier ce message"
                className={ACTION_BUTTON_CLASS}
              >
                <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Modifier</span>
              </button>
            ) : null}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-start gap-3">
      <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-soft text-brand-accent">
        <Sparkles className="h-4 w-4" aria-hidden="true" />
      </span>
      <div className="min-w-0 max-w-[90%] flex-1 sm:max-w-[85%]">
        <div className="rounded-card rounded-tl-md border border-line bg-surface px-4 py-3.5 shadow-sm sm:px-5">
          <MarkdownContent content={message.content} />
          {message.sources ? (
            <ul className="mt-3 space-y-1 border-t border-line pt-3 text-xs leading-5">
              {message.sources.map((source) => (
                <li key={source.uri} className="break-words">
                  <a
                    href={source.uri}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="text-brand-accent underline"
                  >
                    {source.title}
                  </a>
                </li>
              ))}
            </ul>
          ) : null}
        </div>
        {message.searchHtml ? (
          // Affichage exigé par Google ; le bac à sable bloque tout script.
          <iframe
            title="Suggestions de recherche Google"
            srcDoc={`<base target="_blank">${message.searchHtml}`}
            sandbox="allow-popups allow-popups-to-escape-sandbox"
            className="mt-1.5 h-16 w-full border-0"
          />
        ) : null}
        <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 px-1">
          <p className="text-[11px] leading-4 text-muted">
            {message.modelLabel ?? "Gemini"} - {formatTime(message.createdAt)}
          </p>
          <button
            type="button"
            onClick={() => void copy(message.content)}
            aria-label={copied ? "Réponse copiée" : "Copier la réponse"}
            title="Copier la réponse"
            className="inline-flex items-center gap-1.5 rounded-full px-2 py-1 text-[11px] leading-4 font-medium text-muted transition-colors hover:bg-hover hover:text-brand-strong focus-visible:ring-2 focus-visible:ring-brand/45 focus-visible:outline-none"
          >
            {copied ? (
              <Check className="h-3.5 w-3.5 text-success" aria-hidden="true" />
            ) : (
              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
            )}
            <span>{copied ? "Copié" : "Copier"}</span>
          </button>
          {onRegenerate ? (
            <button
              type="button"
              onClick={onRegenerate}
              aria-label="Régénérer la réponse"
              title="Régénérer la réponse"
              className={ACTION_BUTTON_CLASS}
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Régénérer</span>
            </button>
          ) : null}
        </div>
      </div>
    </div>
  );
}

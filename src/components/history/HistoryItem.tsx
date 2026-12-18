import { Check, MessageSquare, Pencil, Trash2, X } from "lucide-react";
import { useId, useState, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { cn, formatChatDate, formatMessageCount } from "@/lib/utils";
import type { Chat } from "@/types/chat";

type HistoryItemProps = {
  chat: Chat;
  isActive: boolean;
  onSelect: (chatId: string) => void;
  onDelete: (chatId: string) => void;
  onRename: (chatId: string, title: string) => void;
};

export function HistoryItem({ chat, isActive, onSelect, onDelete, onRename }: HistoryItemProps) {
  const [confirmingDelete, setConfirmingDelete] = useState(false);
  const [renaming, setRenaming] = useState(false);
  const [draftTitle, setDraftTitle] = useState(chat.title);
  const titleInputId = useId();

  const startRename = () => {
    setDraftTitle(chat.title);
    setConfirmingDelete(false);
    setRenaming(true);
  };

  const cancelRename = () => {
    setDraftTitle(chat.title);
    setRenaming(false);
  };

  const submitRename = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const title = draftTitle.trim();
    if (title === "") return;
    onRename(chat.id, title);
    setRenaming(false);
  };

  return (
    <li
      className={cn(
        "group rounded-input border transition-colors",
        isActive ? "border-line-strong bg-brand-soft" : "border-transparent hover:bg-hover",
      )}
    >
      {renaming ? (
        <form onSubmit={submitRename} className="flex flex-col gap-2 p-2.5">
          <label htmlFor={titleInputId} className="sr-only">
            Renommer la discussion
          </label>
          <input
            id={titleInputId}
            value={draftTitle}
            onChange={(event) => setDraftTitle(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Escape") {
                event.preventDefault();
                cancelRename();
              }
            }}
            maxLength={80}
            autoFocus
            autoComplete="off"
            className="h-9 w-full rounded-input border border-line bg-surface px-2.5 text-sm text-ink focus:border-brand focus:ring-2 focus:ring-brand/20 focus:outline-none"
          />
          <div className="flex items-center justify-end gap-1.5">
            <Button variant="ghost" size="sm" className="h-8" onClick={cancelRename}>
              <X className="h-3.5 w-3.5" aria-hidden="true" />
              Annuler
            </Button>
            <Button
              type="submit"
              variant="primary"
              size="sm"
              className="h-8"
              disabled={draftTitle.trim() === ""}
            >
              <Check className="h-3.5 w-3.5" aria-hidden="true" />
              Enregistrer
            </Button>
          </div>
        </form>
      ) : confirmingDelete ? (
        <div
          role="group"
          aria-label="Confirmation de suppression de la discussion"
          className="flex flex-col gap-2 p-2.5"
        >
          <p className="text-[13px] leading-5 font-medium text-ink">Supprimer cette discussion ?</p>
          <p className="text-[11px] leading-4 text-muted">Cette action est définitive.</p>
          <div className="flex items-center justify-end gap-1.5">
            <Button
              variant="ghost"
              size="sm"
              className="h-8"
              autoFocus
              onClick={() => setConfirmingDelete(false)}
            >
              Annuler
            </Button>
            <Button
              variant="danger"
              size="sm"
              className="h-8"
              onClick={() => {
                setConfirmingDelete(false);
                onDelete(chat.id);
              }}
            >
              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
              Supprimer
            </Button>
          </div>
        </div>
      ) : (
        <div className="flex items-start gap-1 p-1.5">
          <button
            type="button"
            onClick={() => onSelect(chat.id)}
            aria-current={isActive ? "true" : undefined}
            title={chat.title}
            className="flex min-w-0 flex-1 items-start gap-2.5 rounded-input px-1.5 py-1.5 text-left focus-visible:ring-2 focus-visible:ring-brand/45 focus-visible:outline-none"
          >
            <MessageSquare
              className={cn(
                "mt-0.5 h-4 w-4 shrink-0",
                isActive ? "text-brand-accent" : "text-muted",
              )}
              aria-hidden="true"
            />
            <span className="min-w-0 flex-1">
              <span
                className={cn(
                  "block truncate text-sm leading-5",
                  isActive ? "font-medium text-brand-strong" : "text-ink",
                )}
              >
                {chat.title}
              </span>
              <span className="mt-0.5 block truncate text-xs leading-4 text-muted">
                {formatMessageCount(chat.messages.length)} - {formatChatDate(chat.updatedAt)}
              </span>
            </span>
          </button>

          <div className="flex shrink-0 items-center gap-0.5 transition-opacity lg:opacity-0 lg:group-focus-within:opacity-100 lg:group-hover:opacity-100">
            <button
              type="button"
              onClick={startRename}
              aria-label={`Renommer la discussion ${chat.title}`}
              title="Renommer"
              className="inline-flex h-8 w-8 items-center lg:h-7 lg:w-7 justify-center rounded-full text-muted transition-colors hover:bg-brand-soft hover:text-brand-accent focus-visible:ring-2 focus-visible:ring-brand/45 focus-visible:outline-none"
            >
              <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => setConfirmingDelete(true)}
              aria-label={`Supprimer la discussion ${chat.title}`}
              title="Supprimer"
              className="inline-flex h-8 w-8 items-center lg:h-7 lg:w-7 justify-center rounded-full text-muted transition-colors hover:bg-danger-soft hover:text-danger focus-visible:ring-2 focus-visible:ring-brand/45 focus-visible:outline-none"
            >
              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </li>
  );
}

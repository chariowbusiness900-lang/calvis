import { Globe, Send, Square } from "lucide-react";
import { useEffect, useId, useRef, type KeyboardEvent } from "react";
import { MESSAGE_MAX_LENGTH } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { useModelStore } from "@/stores/useModelStore";
import { useUIStore } from "@/stores/useUIStore";

type PromptInputProps = {
  onSend: (text: string) => Promise<boolean>;
  onStop: () => void;
  draftKey: string;
  disabled?: boolean;
  busy?: boolean;
  placeholder?: string;
};

export function PromptInput({
  onSend,
  onStop,
  draftKey,
  disabled = false,
  busy = false,
  placeholder = "Écris ton message...",
}: PromptInputProps) {
  const value = useUIStore((state) => state.drafts[draftKey] ?? "");
  const setDraft = useUIStore((state) => state.setDraft);
  const webSearch = useModelStore((state) => state.webSearch);
  const toggleWebSearch = useModelStore((state) => state.toggleWebSearch);
  const setValue = (text: string) => setDraft(draftKey, text);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const inputId = useId();
  const hintId = useId();

  useEffect(() => {
    const element = textareaRef.current;
    if (!element) return;
    element.style.height = "auto";
    const nextHeight = Math.min(element.scrollHeight, 200);
    element.style.height = `${nextHeight}px`;
    element.style.overflowY = element.scrollHeight > 200 ? "auto" : "hidden";
  }, [value]);

  const canSend = value.trim() !== "" && !disabled && !busy;

  const submit = async () => {
    if (!canSend) return;
    const text = value;
    setValue("");
    const accepted = await onSend(text);
    if (!accepted) setValue(text);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === "Escape" && busy) {
      event.preventDefault();
      onStop();
      return;
    }
    if (event.key !== "Enter" || event.shiftKey || event.nativeEvent.isComposing) return;
    if (busy) return;
    event.preventDefault();
    void submit();
  };

  return (
    <div className="rounded-card border border-line bg-surface p-2 shadow-sm transition-colors focus-within:border-brand focus-within:ring-2 focus-within:ring-brand/20">
      <label htmlFor={inputId} className="sr-only">
        Ton message
      </label>
      <div className="flex items-end gap-2">
        <textarea
          ref={textareaRef}
          id={inputId}
          data-prompt-input
          rows={1}
          value={value}
          onChange={(event) => setValue(event.target.value)}
          onKeyDown={handleKeyDown}
          disabled={disabled}
          maxLength={MESSAGE_MAX_LENGTH}
          placeholder={placeholder}
          enterKeyHint="send"
          autoComplete="off"
          aria-describedby={hintId}
          className="block max-h-[200px] min-h-11 min-w-0 flex-1 resize-none bg-transparent px-2 py-2.5 text-[15px] leading-6 text-ink placeholder:text-muted/70 focus:outline-none disabled:cursor-not-allowed"
        />

        <div className="flex shrink-0 items-center gap-2">
          {value.length > MESSAGE_MAX_LENGTH - 1000 ? (
            <span className="text-[11px] leading-4 text-muted">
              {value.length}/{MESSAGE_MAX_LENGTH}
            </span>
          ) : null}
          <button
            type="button"
            onClick={busy ? onStop : () => void submit()}
            disabled={busy ? false : !canSend}
            aria-label={busy ? "Arrêter la réponse" : "Envoyer le message"}
            title={busy ? "Arrêter (Échap)" : "Envoyer"}
            className={cn(
              "inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand text-on-brand shadow-sm transition-colors hover:bg-brand-hover",
              "focus-visible:ring-2 focus-visible:ring-brand/45 focus-visible:ring-offset-2 focus-visible:ring-offset-surface focus-visible:outline-none",
              "disabled:pointer-events-none disabled:opacity-45",
            )}
          >
            {busy ? (
              <Square className="h-[18px] w-[18px] fill-current" aria-hidden="true" />
            ) : (
              <Send className="h-[18px] w-[18px]" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>
      <button
        type="button"
        onClick={toggleWebSearch}
        aria-pressed={webSearch}
        className={cn(
          "mt-1 inline-flex min-h-9 items-center gap-1.5 rounded-full border px-3 text-xs font-medium transition-colors focus-visible:ring-2 focus-visible:ring-brand/45 focus-visible:outline-none",
          webSearch
            ? "border-brand bg-brand-soft text-brand-strong"
            : "border-line text-muted hover:bg-hover",
        )}
      >
        <Globe className="h-3.5 w-3.5" aria-hidden="true" />
        Recherche Google
      </button>
      <p id={hintId} className="hidden px-2 pt-1 text-xs leading-5 text-muted sm:block">
        Entrée pour envoyer, Maj+Entrée pour une nouvelle ligne
      </p>
    </div>
  );
}

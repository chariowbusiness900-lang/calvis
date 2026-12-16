import { useRef, useState } from 'react';
import { Send } from 'lucide-react';

interface PromptInputProps {
  onSend: (text: string) => void;
  disabled?: boolean;
}

export function PromptInput({ onSend, disabled }: PromptInputProps) {
  const [value, setValue] = useState('');
  const ref = useRef<HTMLTextAreaElement>(null);

  const submit = () => {
    const text = value.trim();
    if (text === '' || disabled) return;
    onSend(text);
    setValue('');
    ref.current?.focus();
  };

  return (
    <div className="flex items-end gap-2">
      <textarea
        ref={ref}
        rows={2}
        value={value}
        disabled={disabled}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            submit();
          }
        }}
        placeholder="Écris ton message... (Entrée pour envoyer, Shift + Entrée pour un saut de ligne)"
        className="max-h-40 min-h-[56px] flex-1 resize-y rounded-2xl border border-blue-100 bg-white px-4 py-3 text-[15px] leading-relaxed text-slate-800 placeholder:text-slate-400 focus:border-blue-200 focus:outline-none focus:ring-2 focus:ring-blue-600/30 disabled:opacity-60 dark:border-blue-900 dark:bg-[#0A152E] dark:text-blue-50 dark:placeholder:text-slate-500"
      />
      <button
        onClick={submit}
        disabled={disabled || value.trim() === ''}
        aria-label="Envoyer"
        className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-blue-600 text-white shadow-sm transition-colors hover:bg-blue-700 disabled:opacity-40 dark:bg-blue-500 dark:hover:bg-blue-600"
      >
        <Send size={18} />
      </button>
    </div>
  );
}

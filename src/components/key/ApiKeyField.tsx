import { Eye, EyeOff } from "lucide-react";
import { useId, useState } from "react";

type ApiKeyFieldProps = {
  label: string;
  value: string;
  onChange: (value: string) => void;
  hasError?: boolean;
  modalAutofocus?: boolean;
};

export function ApiKeyField({
  label,
  value,
  onChange,
  hasError = false,
  modalAutofocus = false,
}: ApiKeyFieldProps) {
  const [visible, setVisible] = useState(false);
  const inputId = useId();

  return (
    <div>
      <label htmlFor={inputId} className="text-[13px] leading-5 font-medium text-ink">
        {label}
      </label>
      <div className="relative mt-1.5">
        <input
          id={inputId}
          data-modal-autofocus={modalAutofocus ? "true" : undefined}
          type={visible ? "text" : "password"}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder="Colle ta clé API ici"
          autoComplete="off"
          autoCapitalize="none"
          autoCorrect="off"
          spellCheck={false}
          aria-invalid={hasError ? true : undefined}
          className="h-12 w-full rounded-input border border-line bg-field pr-11 pl-3.5 text-[15px] text-ink transition-colors placeholder:text-muted/70 focus:border-brand focus:ring-2 focus:ring-brand/20 focus:outline-none"
        />
        <button
          type="button"
          onClick={() => setVisible((current) => !current)}
          aria-label={visible ? "Masquer la clé API" : "Afficher la clé API"}
          title={visible ? "Masquer la clé" : "Afficher la clé"}
          className="absolute top-1/2 right-1.5 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full text-muted transition-colors hover:bg-hover hover:text-brand-strong focus-visible:ring-2 focus-visible:ring-brand/45 focus-visible:outline-none"
        >
          {visible ? (
            <EyeOff className="h-4 w-4" aria-hidden="true" />
          ) : (
            <Eye className="h-4 w-4" aria-hidden="true" />
          )}
        </button>
      </div>
    </div>
  );
}

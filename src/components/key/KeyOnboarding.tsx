import { ExternalLink, KeyRound, RefreshCw, ShieldCheck } from "lucide-react";
import { useId, useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { ApiKeyField } from "@/components/key/ApiKeyField";
import { ErrorBanner } from "@/components/common/ErrorBanner";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { ERROR_MESSAGES, GOOGLE_AI_STUDIO_URL } from "@/lib/constants";
import { fetchModels, getErrorInfo } from "@/lib/gemini";
import { useAuthStore } from "@/stores/useAuthStore";
import { useModelStore } from "@/stores/useModelStore";

const STEP_BADGE =
  "flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand-soft text-[13px] font-semibold text-brand-accent";
const LEGAL_LINK =
  "font-medium text-brand-strong underline decoration-line-strong underline-offset-2 transition-colors hover:text-brand-accent";

export function KeyOnboarding() {
  const [apiKeyInput, setApiKeyInput] = useState("");
  const [accepted, setAccepted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const consentId = useId();

  const connect = useAuthStore((state) => state.connect);
  const loadModels = useModelStore((state) => state.loadModels);
  const adoptModels = useModelStore((state) => state.adoptModels);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitting) return;

    const key = apiKeyInput.trim();
    if (key === "") {
      setError(ERROR_MESSAGES.emptyKey);
      return;
    }
    if (!accepted) {
      setError(ERROR_MESSAGES.consentRequired);
      return;
    }

    setError(null);
    setSubmitting(true);

    try {
      const foundModels = await fetchModels(key);
      const storedKey = connect(key);
      if (!storedKey) {
        setSubmitting(false);
        setError(ERROR_MESSAGES.emptyKey);
        return;
      }
      if (foundModels.length > 0) {
        adoptModels(foundModels);
      } else {
        void loadModels(storedKey);
      }
    } catch (cause) {
      const info = getErrorInfo(cause);
      if (
        info.kind === "invalid_key" ||
        info.kind === "quota" ||
        info.kind === "model_unavailable"
      ) {
        setError(info.message);
        setSubmitting(false);
        return;
      }
      const storedKey = connect(key);
      if (storedKey) {
        void loadModels(storedKey);
      } else {
        setError(ERROR_MESSAGES.emptyKey);
        setSubmitting(false);
      }
    }
  };

  return (
    <Card className="w-full p-6 sm:p-8">
      <div className="flex flex-col items-center text-center">
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-brand-soft text-brand-accent">
          <KeyRound className="h-6 w-6" aria-hidden="true" />
        </span>
        <h2 className="mt-4 text-2xl font-semibold tracking-tight text-brand-strong">
          Connecte ton IA.
        </h2>
        <p className="mt-2 max-w-sm text-sm leading-6 text-muted">
          Calvis utilise ta propre clé Google AI Studio. Elle reste dans ton navigateur et chaque
          clé dispose de son propre quota.
        </p>
      </div>

      <ol className="mt-6 space-y-4">
        <li className="flex gap-3">
          <span className={STEP_BADGE} aria-hidden="true">
            1
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-sm leading-6 font-medium text-ink">
              Ouvre Google AI Studio et crée ta clé API gratuite.
            </p>
            <ButtonLink
              href={GOOGLE_AI_STUDIO_URL}
              target="_blank"
              rel="noreferrer noopener"
              variant="secondary"
              size="sm"
              className="mt-2.5"
            >
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              Obtenir ma clé API gratuite
            </ButtonLink>
          </div>
        </li>
        <li className="flex gap-3">
          <span className={STEP_BADGE} aria-hidden="true">
            2
          </span>
          <p className="min-w-0 flex-1 text-sm leading-6 text-muted">
            Colle ta clé ci-dessous, accepte les conditions, puis connecte-toi. Aucun compte Calvis
            n'est nécessaire.
          </p>
        </li>
      </ol>

      <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
        <ApiKeyField
          label="Ta clé API Google AI Studio"
          value={apiKeyInput}
          onChange={setApiKeyInput}
          hasError={Boolean(error)}
        />

        <div className="flex items-start gap-2.5">
          <input
            id={consentId}
            type="checkbox"
            checked={accepted}
            onChange={(event) => setAccepted(event.target.checked)}
            className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer rounded border-line-strong accent-[color:var(--brand)] focus-visible:ring-2 focus-visible:ring-brand/45 focus-visible:outline-none"
          />
          <label htmlFor={consentId} className="cursor-pointer text-[13px] leading-5 text-muted">
            J'accepte les{" "}
            <Link to="/conditions" target="_blank" rel="noreferrer" className={LEGAL_LINK}>
              Conditions
            </Link>{" "}
            et la{" "}
            <Link to="/confidentialite" target="_blank" rel="noreferrer" className={LEGAL_LINK}>
              Politique de Confidentialité
            </Link>{" "}
            de Calvis.
          </label>
        </div>

        {error ? <ErrorBanner message={error} /> : null}

        <Button type="submit" size="lg" className="w-full" disabled={submitting}>
          {submitting ? (
            <RefreshCw className="h-4 w-4 animate-spin" aria-hidden="true" />
          ) : (
            <KeyRound className="h-4 w-4" aria-hidden="true" />
          )}
          {submitting ? "Vérification..." : "Connecter"}
        </Button>
      </form>

      <p className="mt-4 flex items-start justify-center gap-2 text-center text-xs leading-5 text-muted">
        <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-brand-accent" aria-hidden="true" />
        Ta clé est stockée uniquement dans ce navigateur. Elle n'est jamais envoyée à un serveur
        Calvis.
      </p>
    </Card>
  );
}

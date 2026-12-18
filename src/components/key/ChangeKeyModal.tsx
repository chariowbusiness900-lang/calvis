import { KeyRound, RefreshCw } from "lucide-react";
import { useState, type FormEvent } from "react";
import { ApiKeyField } from "@/components/key/ApiKeyField";
import { ErrorBanner } from "@/components/common/ErrorBanner";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { ERROR_MESSAGES } from "@/lib/constants";
import { fetchModels, getErrorInfo } from "@/lib/gemini";
import { useAuthStore } from "@/stores/useAuthStore";
import { useModelStore } from "@/stores/useModelStore";
import { useUIStore } from "@/stores/useUIStore";

export function ChangeKeyModal() {
  const open = useUIStore((state) => state.changeKeyModalOpen);
  const close = useUIStore((state) => state.closeChangeKeyModal);
  const apiKey = useAuthStore((state) => state.apiKey);

  if (!open || !apiKey) return null;
  return <ChangeKeyForm onClose={close} />;
}

function ChangeKeyForm({ onClose }: { onClose: () => void }) {
  const [newKey, setNewKey] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const connect = useAuthStore((state) => state.connect);
  const loadModels = useModelStore((state) => state.loadModels);
  const adoptModels = useModelStore((state) => state.adoptModels);

  const requestClose = () => {
    if (!submitting) onClose();
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitting) return;

    const key = newKey.trim();
    if (key === "") {
      setError(ERROR_MESSAGES.emptyKey);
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
      onClose();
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
        onClose();
      } else {
        setError(ERROR_MESSAGES.emptyKey);
        setSubmitting(false);
      }
    }
  };

  return (
    <Modal title="Changer de clé API" onClose={requestClose}>
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <p className="text-sm leading-6 text-muted">
          Colle une nouvelle clé Google AI Studio. Chaque clé dispose de son propre quota. Ton
          ancienne clé reste active tant que la nouvelle n'est pas vérifiée.
        </p>

        <ApiKeyField
          label="Nouvelle clé API"
          value={newKey}
          onChange={setNewKey}
          hasError={Boolean(error)}
          modalAutofocus
        />

        {error ? <ErrorBanner message={error} /> : null}

        <div className="flex flex-col-reverse gap-2 pt-1 sm:flex-row sm:justify-end">
          <Button variant="ghost" onClick={requestClose} disabled={submitting}>
            Annuler
          </Button>
          <Button type="submit" disabled={submitting}>
            {submitting ? (
              <RefreshCw className="h-4 w-4 animate-spin" aria-hidden="true" />
            ) : (
              <KeyRound className="h-4 w-4" aria-hidden="true" />
            )}
            {submitting ? "Vérification..." : "Enregistrer la clé"}
          </Button>
        </div>
      </form>
    </Modal>
  );
}

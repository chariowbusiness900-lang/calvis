import { Download, KeyRound, RefreshCw } from "lucide-react";
import { ChatWindow } from "@/components/chat/ChatWindow";
import { EmptyState } from "@/components/chat/EmptyState";
import { ModelSelector } from "@/components/chat/ModelSelector";
import { PromptInput } from "@/components/chat/PromptInput";
import { ErrorBanner } from "@/components/common/ErrorBanner";
import { Button } from "@/components/ui/Button";
import { useGemini } from "@/hooks/useGemini";
import { downloadChatMarkdown } from "@/lib/export";
import { ERROR_MESSAGES } from "@/lib/constants";
import { useAuthStore } from "@/stores/useAuthStore";
import { useChatStore } from "@/stores/useChatStore";
import { useModelStore } from "@/stores/useModelStore";
import { useUIStore } from "@/stores/useUIStore";

export function ChatWorkspace() {
  const apiKey = useAuthStore((state) => state.apiKey);
  const currentChatId = useChatStore((state) => state.currentChatId);
  const chats = useChatStore((state) => state.chats);
  const storageFailed = useChatStore((state) => state.storageFailed);
  const truncateFrom = useChatStore((state) => state.truncateFrom);

  const models = useModelStore((state) => state.models);
  const selectedModelId = useModelStore((state) => state.selectedModelId);
  const modelStatus = useModelStore((state) => state.status);
  const modelError = useModelStore((state) => state.error);
  const modelErrorKind = useModelStore((state) => state.errorKind);
  const modelNotice = useModelStore((state) => state.notice);
  const modelSource = useModelStore((state) => state.source);
  const loadModels = useModelStore((state) => state.loadModels);

  const openChangeKeyModal = useUIStore((state) => state.openChangeKeyModal);
  const setDraft = useUIStore((state) => state.setDraft);
  const {
    isLoading,
    pendingChatId,
    streamingText,
    error,
    clearError,
    sendPrompt,
    regenerate,
    stop,
  } = useGemini();

  const activeChat = currentChatId
    ? (chats.find((chat) => chat.id === currentChatId) ?? null)
    : null;
  const messages = activeChat?.messages ?? [];
  const hasMessages = messages.length > 0;
  const loadingModels = modelStatus === "loading";
  const modelReady = models.length > 0 && selectedModelId !== null && !loadingModels;
  const thinkingHere = isLoading && pendingChatId === currentChatId;
  const lastMessage = messages[messages.length - 1];
  const canRetry =
    error !== null &&
    lastMessage?.role === "user" &&
    (error.kind === "network" ||
      error.kind === "server" ||
      error.kind === "empty_response" ||
      error.kind === "unknown");
  const notice = modelSource === "fallback" ? modelNotice : null;

  const displayedError =
    error ?? (modelError ? { kind: "configuration", message: modelError } : null);

  let bannerAction: { label: string; onClick: () => void; icon: typeof RefreshCw } | undefined;
  if (error && (error.kind === "quota" || error.kind === "invalid_key")) {
    bannerAction = {
      label: "Changer de clé",
      icon: KeyRound,
      onClick: () => {
        clearError();
        openChangeKeyModal();
      },
    };
  } else if (canRetry) {
    bannerAction = {
      label: "Réessayer",
      icon: RefreshCw,
      onClick: () => {
        void regenerate();
      },
    };
  } else if (modelError && apiKey) {
    bannerAction =
      modelErrorKind === "invalid_key"
        ? { label: "Changer de clé", icon: KeyRound, onClick: openChangeKeyModal }
        : {
            label: "Actualiser les modèles",
            icon: RefreshCw,
            onClick: () => {
              void loadModels(apiKey);
            },
          };
  }

  const placeholder = loadingModels
    ? "Chargement des modèles..."
    : !modelReady
      ? "Aucun modèle disponible pour le moment..."
      : "Écris ton message...";

  const handleEdit = (messageId: string) => {
    const message = messages.find((item) => item.id === messageId);
    if (!activeChat || !message) return;
    truncateFrom(activeChat.id, messageId);
    setDraft(activeChat.id, message.content);
    window.requestAnimationFrame(() => {
      document.querySelector<HTMLTextAreaElement>("[data-prompt-input]")?.focus();
    });
  };

  return (
    <div className="flex h-full min-h-0 flex-col bg-canvas">
      <div className="relative z-20 shrink-0 border-b border-line bg-surface">
        <div className="mx-auto flex w-full max-w-5xl items-center gap-4 px-4 py-2 sm:px-6">
          {hasMessages ? (
            <h1 className="sr-only min-w-0 sm:not-sr-only sm:flex-1 sm:truncate sm:text-[15px] sm:leading-6 sm:font-semibold sm:tracking-tight sm:text-brand-strong">
              {activeChat?.title}
            </h1>
          ) : null}
          <ModelSelector />
          {activeChat && hasMessages ? (
            <Button
              variant="ghost"
              size="sm"
              className="h-11 w-11 shrink-0 px-0"
              onClick={() => downloadChatMarkdown(activeChat)}
              aria-label="Exporter la discussion en Markdown"
              title="Exporter en Markdown"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
            </Button>
          ) : null}
        </div>
      </div>

      {hasMessages ? (
        <ChatWindow
          key={activeChat?.id ?? "conversation"}
          messages={messages}
          isLoading={thinkingHere}
          streamingText={thinkingHere ? streamingText : ""}
          onRegenerate={isLoading ? undefined : () => void regenerate()}
          onEdit={isLoading ? undefined : handleEdit}
        />
      ) : (
        <EmptyState
          onSelectPrompt={(prompt) => {
            void sendPrompt(prompt);
          }}
          disabled={!modelReady || isLoading}
        />
      )}

      <div className="shrink-0 bg-canvas">
        <div className="mx-auto w-full max-w-3xl space-y-3 px-4 pt-2 pb-3 sm:px-6 sm:pb-6">
          {displayedError ? (
            <ErrorBanner
              message={displayedError.message}
              onDismiss={error ? clearError : undefined}
              action={bannerAction}
            />
          ) : storageFailed ? (
            <ErrorBanner message={ERROR_MESSAGES.storageFailed} />
          ) : notice ? (
            <ErrorBanner tone="info" message={notice} />
          ) : null}

          <PromptInput
            onSend={sendPrompt}
            onStop={stop}
            draftKey={currentChatId ?? "new"}
            disabled={!modelReady}
            busy={isLoading}
            placeholder={placeholder}
          />
        </div>
      </div>
    </div>
  );
}

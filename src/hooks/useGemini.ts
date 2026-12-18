import { useCallback, useRef, useState } from "react";
import { ERROR_MESSAGES } from "@/lib/constants";
import { getErrorInfo, streamContent, type GeminiReply } from "@/lib/gemini";
import { useAuthStore } from "@/stores/useAuthStore";
import { useChatStore } from "@/stores/useChatStore";
import { useModelStore } from "@/stores/useModelStore";
import type { ChatError, GeminiModel } from "@/types/api";

type UseGeminiResult = {
  isLoading: boolean;
  pendingChatId: string | null;
  streamingText: string;
  error: ChatError | null;
  clearError: () => void;
  sendPrompt: (rawText: string) => Promise<boolean>;
  regenerate: () => Promise<void>;
  stop: () => void;
};

/**
 * Orchestre l'envoi d'un message : création de la discussion si besoin,
 * ajout en historique local, appel direct à Google (réponse en flux), puis ajout de la réponse.
 * Une valeur de retour true signifie que le message a été pris en compte
 * dans l'historique (même si Google a renvoyé une erreur, qui est exposée).
 */
export function useGemini(): UseGeminiResult {
  const apiKey = useAuthStore((state) => state.apiKey);
  const currentChatId = useChatStore((state) => state.currentChatId);
  const models = useModelStore((state) => state.models);
  const selectedModelId = useModelStore((state) => state.selectedModelId);
  const temperature = useModelStore((state) => state.temperature);
  const instruction = useModelStore((state) => state.instruction);

  const webSearch = useModelStore((state) => state.webSearch);

  const [isLoading, setIsLoading] = useState(false);
  const [pendingChatId, setPendingChatId] = useState<string | null>(null);
  const [streamingText, setStreamingText] = useState("");
  const [error, setError] = useState<ChatError | null>(null);
  const sendingRef = useRef(false);
  const abortRef = useRef<AbortController | null>(null);

  const clearError = useCallback(() => setError(null), []);
  const stop = useCallback(() => abortRef.current?.abort(), []);

  const prepare = useCallback((): { key: string; model: GeminiModel } | null => {
    setError(null);

    if (!apiKey) {
      setError({ kind: "configuration", message: ERROR_MESSAGES.emptyKey });
      return null;
    }

    const model = selectedModelId ? models.find((item) => item.id === selectedModelId) : undefined;
    if (!model) {
      setError({ kind: "configuration", message: ERROR_MESSAGES.noModel });
      return null;
    }
    return { key: apiKey, model };
  }, [apiKey, models, selectedModelId]);

  /**
   * Génère la réponse à la fin de la discussion. L'appelant a déjà positionné
   * sendingRef et isLoading ; ils sont remis à zéro ici dans tous les cas.
   */
  const run = useCallback(
    async (chatId: string, key: string, model: GeminiModel): Promise<void> => {
      const controller = new AbortController();
      abortRef.current = controller;
      let partial = "";

      const addReply = ({ text, sources, searchHtml }: GeminiReply) => {
        useChatStore.getState().addMessage(chatId, {
          role: "model",
          content: text,
          sources,
          searchHtml,
          modelId: model.id,
          modelLabel: model.displayName,
        });
      };

      try {
        const chat = useChatStore.getState().chats.find((item) => item.id === chatId);
        if (!chat) {
          setError({ kind: "unknown", message: ERROR_MESSAGES.generic });
          return;
        }
        const reply = await streamContent(
          key,
          model.id,
          chat.messages,
          temperature,
          instruction,
          webSearch,
          (text) => {
            partial = text;
            setStreamingText(text);
          },
          controller.signal,
        );
        addReply(reply);
      } catch (cause) {
        if (controller.signal.aborted) {
          if (partial.trim() !== "") addReply({ text: partial });
        } else {
          setError(getErrorInfo(cause));
        }
      } finally {
        abortRef.current = null;
        sendingRef.current = false;
        setIsLoading(false);
        setPendingChatId(null);
        setStreamingText("");
      }
    },
    [temperature, instruction, webSearch],
  );

  const sendPrompt = useCallback(
    async (rawText: string): Promise<boolean> => {
      const content = rawText.trim();
      if (content === "" || sendingRef.current) return false;

      const target = prepare();
      if (!target) return false;

      sendingRef.current = true;
      setIsLoading(true);

      const chatActions = useChatStore.getState();
      const existingChat = currentChatId
        ? chatActions.chats.find((chat) => chat.id === currentChatId)
        : undefined;
      const chatId = existingChat ? existingChat.id : chatActions.createChat();
      chatActions.addMessage(chatId, { role: "user", content });
      setPendingChatId(chatId);

      const chat = useChatStore.getState().chats.find((item) => item.id === chatId);
      if (!chat) {
        setError({ kind: "unknown", message: ERROR_MESSAGES.generic });
        setPendingChatId(null);
        setIsLoading(false);
        sendingRef.current = false;
        return false;
      }

      await run(chatId, target.key, target.model);
      return true;
    },
    [currentChatId, prepare, run],
  );

  /**
   * Relance la réponse : remplace la dernière réponse du modèle, ou réessaie si la
   * dernière réponse a échoué (la discussion se termine alors par un message utilisateur).
   */
  const regenerate = useCallback(async (): Promise<void> => {
    if (sendingRef.current || !currentChatId) return;

    const chatActions = useChatStore.getState();
    const chat = chatActions.chats.find((item) => item.id === currentChatId);
    const last = chat?.messages[chat.messages.length - 1];
    if (!chat || !last) return;

    const target = prepare();
    if (!target) return;

    sendingRef.current = true;
    setIsLoading(true);
    if (last.role === "model") chatActions.truncateFrom(chat.id, last.id);
    setPendingChatId(chat.id);

    await run(chat.id, target.key, target.model);
  }, [currentChatId, prepare, run]);

  return {
    isLoading,
    pendingChatId,
    streamingText,
    error,
    clearError,
    sendPrompt,
    regenerate,
    stop,
  };
}

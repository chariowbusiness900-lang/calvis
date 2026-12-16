import { useCallback, useState } from 'react';
import { useAuthStore } from '../stores/useAuthStore';
import { useModelStore } from '../stores/useModelStore';
import { useChatStore } from '../stores/useChatStore';
import { generateContent, GeminiError } from '../lib/gemini';
import { uid } from '../lib/utils';

export function useGemini() {
  const apiKey = useAuthStore((s) => s.apiKey);
  const status = useAuthStore((s) => s.status);
  const selectedModel = useModelStore((s) => s.selectedModel);
  const temperature = useModelStore((s) => s.temperature);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const send = useCallback(
    async (text: string) => {
      const content = text.trim();
      if (content === '' || sending) return;
      if (!apiKey) {
        setError('Connecte ta clé API pour discuter.');
        return;
      }
      const chatStore = useChatStore.getState();
      let chatId = chatStore.currentChatId;
      if (!chatId) chatId = chatStore.createChat();

      const model =
        useModelStore.getState().selectedModel ?? useAuthStore.getState().models[0]?.id ?? null;
      if (!model) {
        setError('Aucun modèle disponible pour ta clé. Clique sur Actualiser les modèles.');
        return;
      }

      const userMessage = { id: uid(), role: 'user' as const, content, createdAt: Date.now() };
      const history = [...(useChatStore.getState().chats.find((c) => c.id === chatId)?.messages ?? [])];
      useChatStore.getState().addMessage(chatId, userMessage);

      setSending(true);
      setError(null);
      try {
        const reply = await generateContent(apiKey, model, [...history, userMessage], temperature);
        useChatStore.getState().addMessage(chatId, {
          id: uid(),
          role: 'model',
          content: reply,
          model,
          createdAt: Date.now(),
        });
      } catch (e) {
        const message = e instanceof GeminiError ? e.message : 'Erreur inconstant.';
        setError(message);
      } finally {
        setSending(false);
      }
    },
    [apiKey, sending, selectedModel, temperature],
  );

  return { send, sending, error, setError, ready: status === 'connected' };
}

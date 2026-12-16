import { useAuthStore } from '../stores/useAuthStore';
import { useChatStore } from '../stores/useChatStore';
import { useGemini } from '../hooks/useGemini';
import { KeyOnboarding } from '../components/key/KeyOnboarding';
import { KeyManager } from '../components/key/KeyManager';
import { ChatWindow } from '../components/chat/ChatWindow';
import { PromptInput } from '../components/chat/PromptInput';
import { ModelSelector } from '../components/chat/ModelSelector';
import { EmptyState } from '../components/chat/EmptyState';
import { ErrorBanner } from '../components/common/ErrorBanner';

export default function HomePage() {
  const apiKey = useAuthStore((s) => s.apiKey);
  const currentChatId = useChatStore((s) => s.currentChatId);
  const chats = useChatStore((s) => s.chats);
  const { send, sending, error, setError } = useGemini();

  if (!apiKey) return <KeyOnboarding />;

  const currentChat = chats.find((c) => c.id === currentChatId) ?? null;
  const showEmpty = !currentChat || currentChat.messages.length === 0;

  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-6 px-4 py-6">
      <div className="flex flex-col gap-4">
        <ModelSelector />
        {showEmpty && <KeyManager />}
      </div>
      {error && <ErrorBanner message={error} onDismiss={() => setError(null)} />}
      <div className="flex min-h-[40vh] flex-1 flex-col justify-between gap-4">
        {showEmpty ? <EmptyState onPrompt={(t) => void send(t)} /> : <ChatWindow sending={sending} />}
        <PromptInput onSend={(t) => void send(t)} disabled={sending} />
      </div>
    </div>
  );
}

import { useState } from 'react';
import { Plus } from 'lucide-react';
import { useChatStore } from '../../stores/useChatStore';
import { Button } from '../ui/Button';
import { SearchHistory } from '../history/SearchHistory';
import { HistoryList } from '../history/HistoryList';
import { KeyManager } from '../key/KeyManager';

export function Sidebar() {
  const chats = useChatStore((s) => s.chats);
  const currentChatId = useChatStore((s) => s.currentChatId);
  const setCurrentChat = useChatStore((s) => s.setCurrentChat);
  const createChat = useChatStore((s) => s.createChat);
  const deleteChat = useChatStore((s) => s.deleteChat);
  const [query, setQuery] = useState('');

  const filtered = query.trim()
    ? chats.filter((c) => c.title.toLowerCase().includes(query.trim().toLowerCase()))
    : chats;

  return (
    <aside className="flex h-full w-72 shrink-0 flex-col gap-4 border-r border-blue-100 bg-white p-4 dark:border-blue-900/60 dark:bg-[#0A152E]">
      <Button
        onClick={() => {
          createChat();
          setQuery('');
        }}
        className="w-full"
      >
        <Plus size={16} />
        Nouvelle discussion
      </Button>
      <SearchHistory value={query} onChange={setQuery} />
      <div className="min-h-0 flex-1 overflow-y-auto">
        <HistoryList
          chats={filtered}
          currentChatId={currentChatId}
          onSelect={(id) => setCurrentChat(id)}
          onDelete={(id) => {
            if (window.confirm('Supprimer cette discussion ?')) deleteChat(id);
          }}
        />
      </div>
      <KeyManager compact />
    </aside>
  );
}

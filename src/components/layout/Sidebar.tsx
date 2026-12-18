import { Plus, SlidersHorizontal, Trash2, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { HistoryList } from "@/components/history/HistoryList";
import { SearchHistory } from "@/components/history/SearchHistory";
import { KeyManager } from "@/components/key/KeyManager";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";
import { useChatStore } from "@/stores/useChatStore";
import { useUIStore } from "@/stores/useUIStore";

const LEGAL_LINKS = [
  { to: "/confidentialite", label: "Confidentialité" },
  { to: "/conditions", label: "Conditions" },
  { to: "/mentions-legales", label: "Mentions légales" },
];

export function Sidebar() {
  const [search, setSearch] = useState("");
  const [confirmClear, setConfirmClear] = useState(false);

  const chats = useChatStore((state) => state.chats);
  const currentChatId = useChatStore((state) => state.currentChatId);
  const setCurrentChat = useChatStore((state) => state.setCurrentChat);
  const deleteChat = useChatStore((state) => state.deleteChat);
  const renameChat = useChatStore((state) => state.renameChat);
  const clearAll = useChatStore((state) => state.clearAll);

  const sidebarOpen = useUIStore((state) => state.sidebarOpen);
  const openSidebar = useUIStore((state) => state.openSidebar);
  const closeSidebar = useUIStore((state) => state.closeSidebar);
  const openInstructionModal = useUIStore((state) => state.openInstructionModal);
  const searchRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!sidebarOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeSidebar();
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [sidebarOpen, closeSidebar]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (!(event.ctrlKey || event.metaKey) || event.key.toLowerCase() !== "k") return;
      event.preventDefault();
      if (window.matchMedia("(max-width: 1023px)").matches) openSidebar();
      window.requestAnimationFrame(() => searchRef.current?.focus());
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [openSidebar]);

  const handleNewChat = () => {
    setCurrentChat(null);
    setSearch("");
    closeSidebar();
  };

  const handleSelect = (chatId: string) => {
    setCurrentChat(chatId);
    closeSidebar();
  };

  const handleClearAll = () => {
    clearAll();
    setConfirmClear(false);
    setSearch("");
    closeSidebar();
  };

  return (
    <>
      <aside
        aria-label="Discussions et clé API"
        className={cn(
          "fixed inset-y-0 left-0 z-50 flex h-full w-[320px] max-w-[88vw] flex-col border-r border-line bg-surface shadow-sm",
          "lg:static lg:z-auto lg:h-auto lg:w-[304px] lg:max-w-none lg:shrink-0 lg:self-stretch lg:shadow-none",
          sidebarOpen
            ? "visible translate-x-0 lg:visible lg:translate-x-0"
            : "invisible -translate-x-full lg:visible lg:translate-x-0",
          sidebarOpen && "calvis-drawer-enter",
        )}
      >
        <div className="flex h-full min-h-0 flex-col">
          <div className="shrink-0 space-y-3 p-4">
            <div className="flex items-center gap-2">
              <Button size="md" className="min-w-0 flex-1" onClick={handleNewChat}>
                <Plus className="h-4 w-4" aria-hidden="true" />
                Nouvelle discussion
              </Button>
              <button
                type="button"
                onClick={closeSidebar}
                aria-label="Fermer le panneau des discussions"
                title="Fermer"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-muted transition-colors hover:bg-hover hover:text-ink focus-visible:ring-2 focus-visible:ring-brand/45 focus-visible:outline-none lg:hidden"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <SearchHistory value={search} onChange={setSearch} inputRef={searchRef} />
          </div>

          <div className="flex min-h-0 flex-1 flex-col overflow-hidden border-t border-line">
            <div className="flex shrink-0 items-center justify-between gap-2 px-4 pt-3 pb-1">
              <h2 className="text-[11px] font-medium tracking-[0.14em] text-muted uppercase">
                Discussions
              </h2>
              {chats.length > 0 ? (
                <button
                  type="button"
                  onClick={() => setConfirmClear(true)}
                  className="inline-flex items-center gap-1 rounded px-1 py-1 text-[11px] leading-4 font-medium text-muted transition-colors hover:text-danger focus-visible:ring-2 focus-visible:ring-brand/45 focus-visible:outline-none"
                >
                  <Trash2 className="h-3 w-3" aria-hidden="true" />
                  Tout effacer
                </button>
              ) : null}
            </div>

            {confirmClear && chats.length > 0 ? (
              <div
                role="group"
                aria-label="Confirmation pour effacer l'historique"
                className="mx-4 mb-2 flex shrink-0 flex-col gap-2 rounded-input border border-danger-border bg-danger-soft p-3"
              >
                <p className="text-xs leading-5 text-ink">
                  Effacer toutes les discussions ? Cette action est définitive.
                </p>
                <div className="flex justify-end gap-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-8"
                    autoFocus
                    onClick={() => setConfirmClear(false)}
                  >
                    Annuler
                  </Button>
                  <Button variant="danger" size="sm" className="h-8" onClick={handleClearAll}>
                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    Tout effacer
                  </Button>
                </div>
              </div>
            ) : null}

            <div className="min-h-0 flex-1 overflow-y-auto px-3 pb-3">
              <HistoryList
                chats={chats}
                currentChatId={currentChatId}
                query={search}
                onSelect={handleSelect}
                onDelete={deleteChat}
                onRename={renameChat}
              />
            </div>
          </div>

          <div className="shrink-0 space-y-3 border-t border-line p-4">
            <Button
              variant="secondary"
              size="sm"
              className="w-full justify-start"
              onClick={openInstructionModal}
            >
              <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
              Instruction personnalisée
            </Button>
            <KeyManager />
            <nav aria-label="Liens légaux" className="flex flex-wrap gap-x-3 gap-y-1">
              {LEGAL_LINKS.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className="rounded py-1 text-xs text-muted transition-colors hover:text-brand-strong focus-visible:ring-2 focus-visible:ring-brand/45 focus-visible:outline-none"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>
        </div>
      </aside>

      {sidebarOpen ? (
        <button
          type="button"
          aria-label="Fermer le panneau des discussions"
          className="fixed inset-0 z-40 bg-overlay backdrop-blur-sm lg:hidden"
          onClick={closeSidebar}
        />
      ) : null}
    </>
  );
}

import { useEffect, useRef } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { InstructionModal } from "@/components/chat/InstructionModal";
import { ChangeKeyModal } from "@/components/key/ChangeKeyModal";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { Sidebar } from "@/components/layout/Sidebar";
import { ConsentBanner } from "@/components/ui/ConsentBanner";
import { useAuthStore } from "@/stores/useAuthStore";
import { useUIStore } from "@/stores/useUIStore";

export function Layout() {
  const location = useLocation();
  const mainRef = useRef<HTMLElement>(null);

  const apiKey = useAuthStore((state) => state.apiKey);
  const closeSidebar = useUIStore((state) => state.closeSidebar);
  const closeChangeKeyModal = useUIStore((state) => state.closeChangeKeyModal);
  const closeInstructionModal = useUIStore((state) => state.closeInstructionModal);

  const showSidebar = apiKey !== null && location.pathname === "/";

  useEffect(() => {
    mainRef.current?.scrollTo({ top: 0 });
    closeSidebar();
    closeChangeKeyModal();
    closeInstructionModal();
  }, [location.pathname, closeSidebar, closeChangeKeyModal, closeInstructionModal]);

  useEffect(() => {
    const viewport = window.visualViewport;
    if (!viewport) return;
    const root = document.documentElement;
    const update = () => {
      if (viewport.scale !== 1) return;
      root.style.setProperty("--app-height", `${viewport.height}px`);
      window.scrollTo(0, 0);
    };
    update();
    viewport.addEventListener("resize", update);
    viewport.addEventListener("scroll", update);
    return () => {
      viewport.removeEventListener("resize", update);
      viewport.removeEventListener("scroll", update);
      root.style.removeProperty("--app-height");
    };
  }, []);

  return (
    <div className="flex h-[var(--app-height,100dvh)] flex-col overflow-hidden bg-canvas text-ink">
      <Header />

      <div className="flex min-h-0 flex-1">
        {showSidebar ? <Sidebar /> : null}
        <main ref={mainRef} className="min-h-0 min-w-0 flex-1 overflow-hidden">
          <Outlet />
        </main>
      </div>

      {showSidebar ? null : <Footer />}
      <ConsentBanner />
      {apiKey ? <ChangeKeyModal /> : null}
      {apiKey ? <InstructionModal /> : null}
    </div>
  );
}

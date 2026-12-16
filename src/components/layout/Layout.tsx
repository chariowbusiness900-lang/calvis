import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Header } from './Header';
import { Footer } from './Footer';
import { Sidebar } from './Sidebar';
import { ConsentBanner } from '../ui/ConsentBanner';
import { useAuthStore } from '../../stores/useAuthStore';
import { useChatStore } from '../../stores/useChatStore';
import { useUIStore } from '../../stores/useUIStore';
import { useModelStore } from '../../stores/useModelStore';

export function Layout() {
  const apiKey = useAuthStore((s) => s.apiKey);
  const hydrateAuth = useAuthStore((s) => s.hydrate);
  const hydrateChats = useChatStore((s) => s.hydrate);
  const hydrateUI = useUIStore((s) => s.hydrate);
  const hydrateModel = useModelStore((s) => s.hydrate);
  const location = useLocation();

  useEffect(() => {
    hydrateUI();
    hydrateModel();
    hydrateChats();
    void hydrateAuth();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <div className="flex min-h-screen flex-col bg-blue-50 text-slate-900 dark:bg-[#050B1A] dark:text-blue-50">
      <Header />
      <div className="flex min-h-0 flex-1">
        {apiKey && <Sidebar />}
        <main className="min-w-0 flex-1">
          <Outlet />
        </main>
      </div>
      <Footer />
      <ConsentBanner />
    </div>
  );
}

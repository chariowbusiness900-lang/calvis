import { Menu, Plus } from "lucide-react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/Button";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { cn } from "@/lib/utils";
import { useAuthStore } from "@/stores/useAuthStore";
import { useChatStore } from "@/stores/useChatStore";
import { useUIStore } from "@/stores/useUIStore";

type NavItem = {
  to: string;
  label: string;
  end?: boolean;
};

const NAV_ITEMS: NavItem[] = [
  { to: "/", label: "Calvis", end: true },
  { to: "/confidentialite", label: "Confidentialité" },
  { to: "/conditions", label: "Conditions" },
  { to: "/mentions-legales", label: "Mentions légales" },
];

function navLinkClass({ isActive }: { isActive: boolean }) {
  return cn(
    "rounded-btn px-3 py-2 text-sm whitespace-nowrap transition-colors focus-visible:ring-2 focus-visible:ring-brand/45 focus-visible:outline-none",
    isActive
      ? "bg-brand-soft font-medium text-brand-strong"
      : "text-muted hover:bg-hover hover:text-ink",
  );
}

export function Header() {
  const location = useLocation();
  const apiKey = useAuthStore((state) => state.apiKey);
  const openSidebar = useUIStore((state) => state.openSidebar);
  const setCurrentChat = useChatStore((state) => state.setCurrentChat);

  const showDiscussions = apiKey !== null && location.pathname === "/";

  return (
    <header className="relative z-30 shrink-0 border-b border-line bg-surface">
      <div className="mx-auto flex h-14 w-full max-w-[1600px] items-center gap-3 px-4 sm:px-6 lg:h-16 lg:gap-6 lg:px-8">
        {showDiscussions ? (
          <>
            <Button
              variant="secondary"
              size="sm"
              className="h-10 w-10 px-0 lg:hidden"
              onClick={openSidebar}
              aria-label="Ouvrir les discussions et la clé API"
              title="Discussions"
            >
              <Menu className="h-4 w-4" aria-hidden="true" />
            </Button>
            <Button
              variant="secondary"
              size="sm"
              className="h-10 w-10 px-0 lg:hidden"
              onClick={() => setCurrentChat(null)}
              aria-label="Nouvelle discussion"
              title="Nouvelle discussion"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
            </Button>
          </>
        ) : null}

        <Link
          to="/"
          aria-label="Calvis, retour à l'accueil"
          className="inline-flex shrink-0 items-center gap-2.5 rounded-btn focus-visible:ring-2 focus-visible:ring-brand/45 focus-visible:ring-offset-2 focus-visible:ring-offset-surface focus-visible:outline-none"
        >
          <img src="/icon.avif" alt="" width={36} height={36} className="h-9 w-9" />
          <span className="text-[19px] leading-none font-semibold tracking-tight text-brand">
            Calvis
          </span>
        </Link>

        <nav
          aria-label="Navigation principale"
          className="hidden flex-1 items-center gap-1 lg:flex"
        >
          {NAV_ITEMS.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.end} className={navLinkClass}>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="ml-auto flex shrink-0 items-center gap-2 lg:ml-0">
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}

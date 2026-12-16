import { Link, NavLink } from 'react-router-dom';
import { Sparkles } from 'lucide-react';
import { ThemeToggle } from '../ui/ThemeToggle';
import { APP_NAME } from '../../lib/constants';
import { cn } from '../../lib/utils';

const links = [
  { to: '/', label: 'Calvis' },
  { to: '/confidentialite', label: 'Confidentialité' },
  { to: '/conditions', label: 'Conditions' },
  { to: '/mentions-legales', label: 'Mentions légales' },
];

export function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-blue-100 bg-white/90 backdrop-blur dark:border-blue-900/60 dark:bg-[#0A152E]/90">
      <div className="mx-auto flex h-14 max-w-7xl items-center gap-4 px-4">
        <Link to="/" className="flex items-center gap-2">
          <span className="rounded-lg bg-blue-100 p-1.5 text-blue-600 dark:bg-blue-950 dark:text-blue-300">
            <Sparkles size={18} />
          </span>
          <span className="text-lg font-semibold tracking-tight text-blue-700 dark:text-blue-200">
            {APP_NAME}
          </span>
        </Link>
        <nav className="ml-4 hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === '/'}
              className={({ isActive }) =>
                cn(
                  'rounded-lg px-3 py-1.5 text-sm transition-colors',
                  isActive
                    ? 'bg-blue-100 text-blue-700 dark:bg-[#0F1F42] dark:text-blue-300'
                    : 'text-slate-600 hover:bg-blue-100/70 hover:text-blue-700 dark:text-slate-400 dark:hover:bg-[#0F1F42] dark:hover:text-blue-300',
                )
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-2">
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}

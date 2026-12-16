import { Moon, Sun } from 'lucide-react';
import { useTheme } from '../../hooks/useTheme';
import { useUIStore } from '../../stores/useUIStore';

export function ThemeToggle() {
  const { resolved } = useTheme();
  const theme = useUIStore((s) => s.theme);
  const setTheme = useUIStore((s) => s.setTheme);

  const next = () => setTheme(resolved === 'dark' ? 'light' : 'dark');

  return (
    <button
      onClick={next}
      aria-label={resolved === 'dark' ? 'Passer en mode clair' : 'Passer en mode sombre'}
      title={theme === 'system' ? 'Mode : systeme (cliquer pour forcer)' : `Mode : ${resolved}`}
      className="rounded-xl border border-blue-100 bg-white p-2 text-blue-600 transition-colors hover:bg-blue-100 dark:border-blue-900 dark:bg-[#0A152E] dark:text-blue-300 dark:hover:bg-[#0F1F42]"
    >
      {resolved === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
    </button>
  );
}

import { Search, X } from 'lucide-react';

interface SearchHistoryProps {
  value: string;
  onChange: (v: string) => void;
}

export function SearchHistory({ value, onChange }: SearchHistoryProps) {
  return (
    <div className="relative">
      <Search
        size={15}
        className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
      />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Rechercher une discussion"
        className="w-full rounded-xl border border-blue-100 bg-blue-50 py-2 pl-9 pr-8 text-sm text-slate-800 placeholder:text-slate-400 focus:border-blue-200 focus:outline-none focus:ring-2 focus:ring-blue-600/30 dark:border-blue-900 dark:bg-[#0F1F42] dark:text-blue-50 dark:placeholder:text-slate-500"
      />
      {value !== '' && (
        <button
          onClick={() => onChange('')}
          aria-label="Effacer la recherche"
          className="absolute right-2 top-1/2 -translate-y-1/2 rounded-md p-1 text-slate-400 hover:bg-blue-100 dark:hover:bg-blue-900/40"
        >
          <X size={13} />
        </button>
      )}
    </div>
  );
}

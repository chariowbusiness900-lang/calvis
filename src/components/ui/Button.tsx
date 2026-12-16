import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { cn } from '../../lib/utils';

type Variant = 'primary' | 'secondary' | 'ghost' | 'danger';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  children: ReactNode;
}

const variants: Record<Variant, string> = {
  primary:
    'bg-blue-600 text-white hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 border border-transparent',
  secondary:
    'bg-blue-50 text-blue-600 border border-blue-200 hover:bg-blue-100 dark:bg-[#0F1F42] dark:text-blue-300 dark:border-blue-900 dark:hover:bg-blue-900/40',
  ghost:
    'bg-transparent text-slate-600 hover:bg-blue-100/70 dark:text-slate-400 dark:hover:bg-[#0F1F42] border border-transparent',
  danger:
    'bg-red-50 text-red-600 border border-red-200 hover:bg-red-100 dark:bg-red-950/40 dark:text-red-400 dark:border-red-900/60 dark:hover:bg-red-950/70',
};

export function Button({ variant = 'primary', className, children, ...rest }: ButtonProps) {
  return (
    <button
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2 text-sm font-medium transition-colors',
        'focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600/50 disabled:opacity-50 disabled:cursor-not-allowed',
        variants[variant],
        className,
      )}
      {...rest}
    >
      {children}
    </button>
  );
}

import type { HTMLAttributes, ReactNode } from 'react';
import { cn } from '../../lib/utils';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
}

export function Card({ className, children, ...rest }: CardProps) {
  return (
    <div
      className={cn(
        'rounded-2xl border border-blue-100 bg-white p-6 shadow-sm dark:border-blue-900/50 dark:bg-[#0A152E]',
        className,
      )}
      {...rest}
    >
      {children}
    </div>
  );
}

// ===== CARD COMPONENT =====
// Reusable card component with Wilderness styling

import { CardProps } from '@/types';
import { cn } from '@/lib/utils';

export function Card({ children, className, hover = false }: CardProps) {
  return (
    <div
      className={cn(
        'wilderness-card rounded-lg p-6 shadow-md',
        hover && 'wilderness-card-hover cursor-pointer',
        className
      )}
    >
      {children}
    </div>
  );
}

export function CardHeader({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={cn('mb-4', className)}>
      {children}
    </div>
  );
}

export function CardTitle({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <h3 className={cn('text-xl font-semibold text-wilderness-charcoal-900', className)}>
      {children}
    </h3>
  );
}

export function CardContent({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={cn('text-wilderness-charcoal-700', className)}>
      {children}
    </div>
  );
}

export function CardFooter({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={cn('mt-4 pt-4 border-t border-wilderness-sand-200', className)}>
      {children}
    </div>
  );
}
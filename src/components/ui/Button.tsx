// ===== BUTTON COMPONENT =====
// Reusable button component following Wilderness design system

import { ButtonProps } from '@/types';
import { cn } from '@/lib/utils';

export function Button({
  variant = 'primary',
  size = 'md',
  children,
  onClick,
  disabled = false,
  type = 'button',
  className,
  ...props
}: ButtonProps & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  const baseClasses = 'inline-flex items-center justify-center font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed';
  
  const variantClasses = {
    primary: 'bg-wilderness-sand-600 hover:bg-wilderness-sand-700 text-white focus:ring-wilderness-sand-500',
    secondary: 'bg-wilderness-forest-600 hover:bg-wilderness-forest-700 text-white focus:ring-wilderness-forest-500',
    outline: 'border border-wilderness-sand-600 text-wilderness-sand-600 hover:bg-wilderness-sand-600 hover:text-white focus:ring-wilderness-sand-500',
    ghost: 'text-wilderness-sand-600 hover:bg-wilderness-sand-100 focus:ring-wilderness-sand-500'
  };
  
  const sizeClasses = {
    sm: 'px-4 py-2 text-sm rounded-md',
    md: 'px-6 py-3 text-base rounded-md',
    lg: 'px-8 py-4 text-lg rounded-lg'
  };
  
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={cn(
        baseClasses,
        variantClasses[variant],
        sizeClasses[size],
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}
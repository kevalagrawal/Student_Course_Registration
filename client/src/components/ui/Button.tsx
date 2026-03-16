import React from 'react';
import { cn } from '../../utils/cn';

type Variant = 'primary' | 'secondary' | 'danger' | 'ghost';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  loading?: boolean;
}

const base =
  'relative inline-flex items-center justify-center rounded-pill text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60 overflow-hidden';

const variants: Record<Variant, string> = {
  primary:
    'bg-gradient-to-r from-primary-600 to-primary-700 text-white shadow-colored hover:scale-[1.02] active:scale-[0.97]',
  secondary:
    'border-2 border-primary-600 text-primary-700 bg-surface hover:bg-primary-50 shadow-card',
  danger: 'bg-red-600 text-white hover:bg-red-700 shadow-card',
  ghost: 'text-slate-700 hover:bg-slate-100',
};

export const Button: React.FC<ButtonProps> = ({
  className,
  children,
  variant = 'primary',
  loading,
  disabled,
  ...props
}) => {
  const isDisabled = disabled || loading;

  return (
    <button
      className={cn(base, variants[variant], 'px-4 py-2', className)}
      disabled={isDisabled}
      {...props}
    >
      <span className="pointer-events-none absolute inset-0 rounded-pill bg-white/20 opacity-0 transition-opacity duration-300 group-active:opacity-100" />
      <span className={cn('relative inline-flex items-center gap-2', loading && 'opacity-80')}>
        {loading && (
          <span className="h-4 w-4 rounded-full border-2 border-white/40 border-t-white animate-spin" />
        )}
        {children}
      </span>
    </button>
  );
};

export default Button;


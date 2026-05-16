import { ReactNode, HTMLAttributes } from 'react';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  variant?: 'elevated' | 'outlined' | 'flat';
  key?: any;
}

export function Card({ children, className = '', onClick, variant = 'elevated', ...props }: CardProps) {
  const variantClasses = {
    elevated: 'bg-white bKash-shadow border border-surface-container-high',
    outlined: 'bg-transparent border border-surface-container-highest',
    flat: 'bg-surface-container-lowest',
  }[variant];

  return (
    <div 
      {...props}
      onClick={onClick}
      className={`rounded-2xl p-4 transition-transform active:scale-[0.98] ${variantClasses} ${onClick ? 'cursor-pointer hover:bg-surface-container-low' : ''} ${className}`}
    >
      {children}
    </div>
  );
}

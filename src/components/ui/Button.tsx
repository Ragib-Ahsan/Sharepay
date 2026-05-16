import { ReactNode } from 'react';

interface ButtonProps {
  children: ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'ghost' | 'container';
  className?: string;
  disabled?: boolean;
  type?: 'button' | 'submit';
}

export function Button({ 
  children, 
  onClick, 
  variant = 'primary', 
  className = '', 
  disabled = false,
  type = 'button'
}: ButtonProps) {
  const baseClasses = "h-10 px-5 rounded-full font-bold flex items-center justify-center gap-2 transition-all active:scale-[0.97] disabled:opacity-50 disabled:active:scale-100 text-sm";
  
  const variantClasses = {
    primary: "bg-primary text-on-primary shadow-md hover:bg-primary/90",
    secondary: "bg-surface-container-high text-on-surface hover:bg-surface-container-highest",
    ghost: "bg-transparent text-primary hover:bg-primary/5",
    container: "bg-primary-container text-on-primary-container shadow-md hover:bg-primary-container/90",
  }[variant];

  return (
    <button 
      type={type}
      onClick={onClick} 
      disabled={disabled}
      className={`${baseClasses} ${variantClasses} ${className}`}
    >
      {children}
    </button>
  );
}

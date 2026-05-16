import { motion } from 'motion/react';
import { ChevronLeft, Info, Bell } from 'lucide-react';
import { BKashIcon } from '../BKashIcon';

interface HeaderProps {
  title: string;
  onBack?: () => void;
  onInfo?: () => void;
  onNotification?: () => void;
  showNotification?: boolean;
  variant?: 'primary' | 'surface' | 'container';
  subtitle?: string;
  user?: {
    name: string;
    avatar: string;
  };
  centerTitle?: boolean;
  showBKashLogo?: boolean;
}

export function Header({ 
  title, 
  onBack, 
  onInfo, 
  onNotification, 
  showNotification, 
  variant = 'primary',
  subtitle,
  user,
  centerTitle,
  showBKashLogo
}: HeaderProps) {
  const bgClass = {
    primary: 'bg-primary text-on-primary',
    surface: 'bg-surface text-on-surface border-b border-surface-container-high',
    container: 'bg-primary-container text-on-primary-container',
  }[variant];

  return (
    <header className={`${bgClass} sticky top-0 z-50 flex items-center px-4 h-16 transition-colors shadow-sm`}>
      {/* Left section: Back button or empty space to balance center title */}
      <div className="flex-1 flex items-center justify-start min-w-[40px]">
        {onBack && (
          <button 
            onClick={onBack}
            className="p-1 -ml-1 rounded-full hover:bg-black/10 transition-colors"
          >
            <ChevronLeft size={24} />
          </button>
        )}
        
        {user && !centerTitle && (
          <div className="flex items-center gap-3">
             <div className="w-10 h-10 rounded-full border-2 border-on-primary/20 overflow-hidden bg-surface-container">
              <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
            </div>
            <div className="flex flex-col">
              {title && <span className="text-sm font-medium opacity-80">{title}</span>}
              <span className="font-bold leading-tight">{user.name}</span>
            </div>
          </div>
        )}

        {!user && (title || subtitle) && !centerTitle && (
          <div className="flex flex-col">
            {title && <h1 className="font-bold text-base leading-tight">{title}</h1>}
            {subtitle && <span className="text-[10px] opacity-80">{subtitle}</span>}
          </div>
        )}
      </div>

      {/* Center section: Title */}
      {centerTitle && (
        <div className="flex-1 flex justify-center">
          <h1 className="font-bold text-base tracking-tight">{title}</h1>
        </div>
      )}

      {/* Right section: Icons */}
      <div className="flex-1 flex items-center justify-end min-w-[40px] gap-2">
        {showBKashLogo && (
          <div className="w-8 h-8 flex items-center justify-center overflow-hidden text-white transition-transform active:scale-95">
            <BKashIcon />
          </div>
        )}
        {onNotification && !showBKashLogo && (
          <button 
            onClick={onNotification}
            className="p-2 rounded-full hover:bg-black/10 transition-colors relative"
          >
            <Bell size={20} />
            {showNotification && (
              <span className="absolute top-2 right-2 w-2 h-2 bg-white rounded-full border border-primary shrink-0" />
            )}
          </button>
        )}
        {onInfo && (
          <button 
            onClick={onInfo}
            className="p-2 rounded-full hover:bg-black/10 transition-colors"
          >
            <Info size={20} />
          </button>
        )}
      </div>
    </header>
  );
}

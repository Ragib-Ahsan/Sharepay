import { Home, Users, ReceiptText, History } from 'lucide-react';
import { Screen } from '../../App';

interface BottomNavProps {
  currentScreen: Screen;
  onNavigate: (screen: Screen) => void;
}

export function BottomNav({ currentScreen, onNavigate }: BottomNavProps) {
  const items = [
    { id: Screen.Home, label: 'Home', icon: Home },
    { id: Screen.GroupsPage, label: 'Groups', icon: Users },
    { id: Screen.HomeSettlement, label: 'Sharepay', icon: ReceiptText },
    { id: Screen.ActivityPage, label: 'Activity', icon: History },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-surface-container-lowest border-t border-surface-container-high h-20 flex items-center justify-around px-4 z-50 shadow-[0_-4px_12px_rgba(0,0,0,0.02)]">
      {items.map((item) => {
        const isActive = currentScreen === item.id || (item.id === Screen.ActivityPage && currentScreen === Screen.ActivityPage);
        const Icon = item.icon;
        
        return (
          <button
            key={item.id}
            onClick={() => onNavigate(item.id)}
            className={`flex flex-col items-center gap-1 transition-colors flex-1 ${isActive ? 'text-primary' : 'text-secondary'}`}
          >
            <div className={`px-5 py-1.5 rounded-full transition-colors ${isActive ? 'bg-primary/10' : ''}`}>
              <Icon size={24} fill={isActive ? 'currentColor' : 'none'} />
            </div>
            <span className="text-[10px] font-bold">{item.label}</span>
          </button>
        );
      })}
    </nav>
  );
}

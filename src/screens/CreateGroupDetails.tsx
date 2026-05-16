import { Header } from '../components/layout/Header';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Home, Plane, Utensils, LayoutGrid, Info, ArrowLeft } from 'lucide-react';
import { Screen } from '../App';

interface CreateGroupDetailsProps {
  onNavigate: (screen: Screen) => void;
  onBack: () => void;
}

export function CreateGroupDetails({ onNavigate, onBack }: CreateGroupDetailsProps) {
  const categories = [
    { label: 'Home', icon: Home },
    { label: 'Trip', icon: Plane, active: true },
    { label: 'Food', icon: Utensils },
    { label: 'Others', icon: LayoutGrid },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-surface-container-low">
      <header className="bg-primary text-white flex items-center justify-between px-4 h-14 sticky top-0 z-50 shadow-md">
        <button onClick={onBack} className="p-2 -ml-2 rounded-full hover:bg-black/10 transition-colors"><ArrowLeft size={20} /></button>
        <h1 className="font-bold text-base leading-none">Sharepay</h1>
        <button className="p-2 -mr-2 rounded-full hover:bg-black/10 transition-colors"><Info size={20} /></button>
      </header>

      <main className="flex-1 p-4 space-y-5 pt-5">
        <div>
          <h2 className="text-base font-bold text-on-surface">Create New Group</h2>
          <p className="text-xs text-secondary mt-1">Give your group a name and category</p>
        </div>

        <Card className="p-4 shadow-sm border-none">
          <label className="text-[9px] font-black text-secondary uppercase tracking-[0.2em] block mb-2">Group Name</label>
          <input 
            placeholder="e.g., Cox's Bazar Trip"
            className="w-full h-10 bg-white border border-surface-container-highest rounded-xl px-4 text-xs focus:ring-2 focus:ring-primary focus:outline-none focus:border-transparent transition-all"
          />
        </Card>

        <Card className="p-4 shadow-sm border-none">
          <label className="text-[9px] font-black text-secondary uppercase tracking-[0.2em] block mb-4">Select Category</label>
          <div className="grid grid-cols-4 gap-4">
            {categories.map((c, i) => (
              <button key={i} className="flex flex-col items-center gap-2 group">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center transition-all ${c.active ? 'bg-primary-fixed text-primary scale-110 shadow-md ring-2 ring-primary relative' : 'bg-surface-container text-secondary opacity-60'}`}>
                  <c.icon size={20} />
                  {c.active && <span className="absolute top-0 right-0 w-3 h-3 bg-primary border-2 border-white rounded-full translate-x-1" />}
                </div>
                <span className={`text-[9px] font-black uppercase tracking-tight ${c.active ? 'text-primary' : 'text-secondary opacity-60'}`}>{c.label}</span>
              </button>
            ))}
          </div>
        </Card>
      </main>

      <footer className="p-4 bg-surface pb-8 border-t border-surface-container-high">
        <Button variant="primary" className="w-full h-12 rounded-2xl shadow-xl shadow-primary/20" onClick={() => onNavigate(Screen.ConfirmGroupCreation)}>
          Next
        </Button>
      </footer>
    </div>
  );
}

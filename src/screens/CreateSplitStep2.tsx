import { Header } from '../components/layout/Header';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { ChevronRight, Search, UserPlus, X, Check } from 'lucide-react';
import { Screen } from '../App';

interface CreateSplitStep2Props {
  onNavigate: (screen: Screen) => void;
  onBack: () => void;
  onRequestComplete: (amount: number, name: string, category: string) => void;
}

export function CreateSplitStep2({ onNavigate, onBack, onRequestComplete }: CreateSplitStep2Props) {
  const contacts = [
    { name: "Asif Nawaz", phone: "01712 345678", initials: "AN" },
    { name: "Farhana Quader", phone: "01822 112233", initials: "FQ" },
    { name: "Jamal Sheikh", phone: "01675 990088", initials: "JS" },
    { name: "Mehedi Tanjim", phone: "01555 443322", initials: "MT" },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-surface">
      <header className="bg-primary px-4 py-3 flex items-center gap-3 sticky top-0 z-50 shadow-md">
        <button onClick={onBack} className="text-white p-1 hover:bg-white/10 rounded-full transition-colors">
          <X size={18} />
        </button>
        <div className="flex flex-col text-white">
          <h1 className="font-bold text-base leading-none">Sharepay</h1>
          <span className="text-[8px] opacity-80 mt-0.5 uppercase font-bold tracking-widest">Step 2 of 3</span>
        </div>
      </header>

      <main className="flex-1 flex flex-col pb-32">
        <div className="p-4 space-y-4">
          <Card className="flex items-center justify-between border-none shadow-md p-4">
            <div>
              <p className="text-[9px] font-black text-secondary uppercase tracking-widest">Paid By</p>
              <div className="flex items-center gap-1.5 mt-1">
                <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                <span className="font-bold text-xs text-on-surface">Me</span>
              </div>
            </div>
            <button className="text-[9px] font-black text-primary uppercase tracking-widest bg-primary/5 px-2.5 py-1.5 rounded-lg active:scale-95 transition-transform">Change</button>
          </Card>

          <div className="flex gap-2 overflow-x-auto no-scrollbar py-1">
             <div className="px-4 py-2 bg-primary text-white rounded-full text-xs font-bold shrink-0">Me</div>
             <div className="px-4 py-2 bg-secondary-container text-on-surface rounded-full text-xs font-bold flex items-center gap-2 shrink-0 border border-outline-variant/30">
               Asif Nawaz <X size={14} className="opacity-60" />
             </div>
             <div className="px-4 py-2 bg-secondary-container text-on-surface rounded-full text-xs font-bold flex items-center gap-2 shrink-0 border border-outline-variant/30">
               Farhana Q. <X size={14} className="opacity-60" />
             </div>
          </div>

          <div className="relative mt-2">
            <div className="absolute left-4 top-1/2 -translate-y-1/2 flex items-center gap-2">
              <div className="w-5 h-3 bg-green-700 relative flex items-center justify-center rounded-[1px]">
                 <div className="w-1.5 h-1.5 bg-red-600 rounded-full" />
              </div>
              <span className="text-xs font-bold">+88</span>
            </div>
            <input 
              placeholder="Enter name or number"
              className="w-full h-12 pl-20 pr-12 bg-surface-container rounded-2xl border-none focus:ring-2 focus:ring-primary shadow-inner text-xs"
            />
            <Search size={16} className="absolute right-4 top-1/2 -translate-y-1/2 text-secondary opacity-50" />
          </div>

          <button className="w-full flex items-center gap-3 p-3 bg-white rounded-2xl border border-surface-container shadow-sm active:scale-[0.98] transition-all">
            <div className="w-9 h-9 rounded-full bg-primary/5 flex items-center justify-center text-primary shrink-0">
               <UserPlus size={18} />
            </div>
            <div className="text-left">
              <p className="font-bold text-xs">Add new number</p>
              <p className="text-[9px] text-secondary font-medium">Not in your contact list</p>
            </div>
          </button>

          <div className="pt-2">
            <h3 className="text-[9px] font-black text-secondary uppercase tracking-[0.2em] mb-3 px-1">All Contacts</h3>
            <div className="space-y-1.5">
              {contacts.map((c, i) => (
                <div key={i} className="flex items-center gap-3 p-2 rounded-2xl hover:bg-surface-container/50 transition-colors">
                  <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-white font-bold text-xs border-2 border-primary-fixed shrink-0">
                    {c.initials}
                  </div>
                  <div className="flex-1 min-w-0 border-b border-surface-container pb-1.5">
                    <h4 className="font-bold text-xs">{c.name}</h4>
                    <p className="text-[9px] text-secondary font-medium mt-0.5">{c.phone}</p>
                  </div>
                  <div className="w-5 h-5 border-2 border-outline-variant rounded-lg shrink-0" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>

      <footer className="fixed bottom-0 left-0 right-0 p-4 bg-white/95 backdrop-blur-md border-t border-surface-container-high z-50 flex flex-col gap-2 pb-8">
         <div className="flex justify-between items-center px-1">
            <span className="text-[9px] font-black text-secondary uppercase tracking-widest">Selected: 3 Participants</span>
            <button className="text-[9px] font-black text-primary uppercase tracking-widest">Clear All</button>
         </div>
         <Button 
            variant="primary" 
            className="h-12 rounded-xl flex items-center justify-center gap-2" 
            onClick={() => onRequestComplete(1200, "Group Split", "Dinner")}
          >
           Complete Split <ChevronRight size={18} />
         </Button>
      </footer>
    </div>
  );
}

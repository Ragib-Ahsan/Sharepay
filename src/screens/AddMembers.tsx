import { Header } from '../components/layout/Header';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Search, UserPlus, X, Phone, User, Check, ArrowRight } from 'lucide-react';
import { Screen } from '../App';

interface AddMembersProps {
  onNavigate: (screen: Screen) => void;
  onBack: () => void;
}

export function AddMembers({ onNavigate, onBack }: AddMembersProps) {
  const selected = [
    { name: 'Ragib', phone: '01712-341234', avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD-ZH1Y6mDPyL66oUup9kLtSOdbPDfITN4Q3cU4vbV9FTG7MQ5Uv2DtSPh82Rdmb4b6bRRR1vCIyRjbCGmyUsU_lbBTzJ6RNIGWLrM4BURVfFfjYFnyyzLm9rYeE6aeXk9_IpH6jdQ-zyLOHy3U8iVwSEVwVV6Nbo-GjrmuoO7Xkuuw9JCsad49EfxmHYSHnjoPDVwmtpjkdwtwL1ObYahuLOyoJgWlqK6dWof4vr8bOIdSphqbXAic7zsnVj2fXzzYTYbZP2ePO8Io' },
    { name: 'Nabeel', phone: '01892-123445', avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCb83TyHcj3KMCwlb3v2GzZbUQFGg3vga3Cxq43_xnElX7Nfj-Oi5xVxwxS2tP5o7xWm89zlcxj7JuENGRl2jlKqBVHaeikDZX69fdAuMmmaffPBswogT8buTK1RLoal2mlJVBtwLjUTFSImHpZ9IQNJyZH0PdoKfq9-Q8Dm1TSK4pXRJaXNqMmSNUeNEE64JR5h5Td9lWT204x609tHjplhD6t3yhhKtEaXdrJkl0XIX7_8Hv6n-VF2oqDm3OG2Kk0735PEM' },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-surface">
      <header className="bg-primary px-4 py-3 flex flex-col gap-3 sticky top-0 z-50 shadow-md">
        <div className="flex items-center gap-3">
          <button onClick={onBack} className="text-white p-1 hover:bg-white/10 rounded-full transition-colors"><X size={20} /></button>
          <div className="flex flex-col text-white">
            <h1 className="font-bold text-base leading-none">Add Members</h1>
            <span className="text-[9px] opacity-70 font-medium tracking-tight uppercase mt-0.5">New Group</span>
          </div>
        </div>

        {/* Selected Members Scroll */}
        <div className="flex gap-4 overflow-x-auto no-scrollbar pb-1">
          {selected.map((m, i) => (
            <div key={i} className="flex flex-col items-center gap-1.5 shrink-0 relative">
               <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-white/40 shadow-sm relative group">
                  <img src={m.avatar} alt={m.name} className="w-full h-full object-cover" />
                  <div className="absolute top-0 right-0 w-3.5 h-3.5 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center">
                    <X size={8} className="text-white" />
                  </div>
               </div>
               <span className="text-[8px] font-bold text-white/90">{m.name}</span>
            </div>
          ))}
          <div className="flex flex-col items-center gap-1.5 shrink-0">
             <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center border-2 border-dashed border-white/30 text-white italic text-xs">
               ?
             </div>
             <span className="text-[8px] font-bold text-white/40">Next...</span>
          </div>
        </div>
      </header>

      <main className="flex-1 flex flex-col p-4 space-y-5 pt-3">
        {/* Search Bar */}
        <div className="relative">
          <input 
            placeholder="Search name or number"
            className="w-full h-10 pl-10 pr-4 bg-surface-container rounded-xl border-none focus:ring-2 focus:ring-primary shadow-sm text-xs"
          />
          <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-secondary opacity-50" />
        </div>

        {/* New Member Card */}
        <button className="flex items-center gap-3 p-3 bg-white rounded-2xl border border-surface-container shadow-sm active:scale-[0.98] transition-all">
          <div className="w-8 h-8 rounded-full bg-primary/5 flex items-center justify-center text-primary shrink-0">
             <UserPlus size={18} />
          </div>
          <p className="font-bold text-xs">Add with phone number</p>
        </button>

        {/* Contacts List */}
        <div className="space-y-3">
           <h3 className="text-[9px] font-black text-secondary uppercase tracking-widest px-1">All Contacts</h3>
           <div className="space-y-0.5 shadow-sm rounded-2xl overflow-hidden bg-white border border-surface-container">
             {[
               { name: 'Asif Chowdhury', phone: '01712-998877', initials: 'AC' },
               { name: 'Bipul Ahmed', phone: '01842-123456', initials: 'BA', selected: true },
               { name: 'Chayan Islam', phone: '01912-334455', initials: 'CI' },
               { name: 'Dipika Ray', phone: '01512-556677', initials: 'DR' },
               { name: 'Emon Khan', phone: '01612-778899', initials: 'EK' },
             ].map((c, i) => (
                <div key={i} className={`flex items-center gap-3 p-3 hover:bg-surface-container-low transition-colors ${i !== 4 ? 'border-b border-surface-container' : ''}`}>
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-xs shadow-sm ${c.selected ? 'bg-primary text-white' : 'bg-surface-container-high text-secondary border border-surface-container-highest'}`}>
                    {c.selected ? <Check size={18} /> : c.initials}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className={`font-bold text-xs ${c.selected ? 'text-primary' : 'text-on-surface'}`}>{c.name}</p>
                    <p className="text-[9px] text-secondary font-medium mt-0.5">{c.phone}</p>
                  </div>
                  <div className={`w-5 h-5 border-2 rounded-lg flex items-center justify-center transition-all ${c.selected ? 'bg-primary border-primary scale-110 shadow-sm' : 'border-outline-variant'}`}>
                     {c.selected && <Check size={12} className="text-white" strokeWidth={4} />}
                  </div>
                </div>
             ))}
           </div>
        </div>
      </main>

      <footer className="fixed bottom-0 left-0 right-0 p-4 bg-white/95 backdrop-blur-md border-t border-surface-container-high z-50 flex flex-col gap-2 pb-8">
         <div className="flex justify-between items-center px-1 mb-1">
            <span className="text-[9px] font-black text-secondary tracking-widest uppercase">3 members selected</span>
            <button className="text-[9px] font-black text-primary tracking-widest uppercase">Reset</button>
         </div>
         <Button variant="primary" className="h-12 rounded-xl shadow-xl shadow-primary/20 flex items-center justify-center gap-2" onClick={() => onNavigate(Screen.CreateGroupDetails)}>
           Continue <ArrowRight size={18} className="ml-1 opacity-80" />
         </Button>
      </footer>
    </div>
  );
}

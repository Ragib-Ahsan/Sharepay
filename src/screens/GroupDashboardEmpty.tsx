import { useState } from 'react';
import { Header } from '../components/layout/Header';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Users, UserPlus, Info, Wallet, MoreVertical, Plus, ArrowLeft, Trash2 } from 'lucide-react';
import { Screen, Group as GroupType } from '../App';

interface GroupDashboardEmptyProps {
  onNavigate: (screen: Screen) => void;
  onBack: () => void;
  group: GroupType;
  onDelete: () => void;
}

export function GroupDashboardEmpty({ onNavigate, onBack, group, onDelete }: GroupDashboardEmptyProps) {
  const [showMenu, setShowMenu] = useState(false);

  return (
    <div className="flex flex-col min-h-screen bg-surface">
      <header className="bg-primary px-4 py-4 flex items-center justify-between sticky top-0 z-50 shadow-md">
        <div className="flex items-center gap-3">
          <button onClick={onBack} className="text-white p-1 hover:bg-white/10 rounded-full transition-colors"><ArrowLeft size={20} /></button>
          <div className="flex flex-col text-white">
            <h1 className="font-bold text-base leading-tight">{group.name}</h1>
            <span className="text-[10px] opacity-70 font-medium tracking-tight uppercase">Active Group</span>
          </div>
        </div>
        <div className="relative">
          <button 
            className="text-white p-2 hover:bg-white/10 rounded-full transition-colors"
            onClick={() => setShowMenu(!showMenu)}
          >
            <MoreVertical size={20} />
          </button>
          
          {showMenu && (
            <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-2xl border border-surface-container-high py-1 z-50 animate-in fade-in zoom-in duration-200">
              <button 
                className="w-full h-12 px-4 flex items-center gap-3 text-sm font-bold text-error hover:bg-error/5 transition-colors"
                onClick={() => {
                  if (confirm('Are you sure you want to delete this group?')) {
                    onDelete();
                  }
                  setShowMenu(false);
                }}
              >
                <Trash2 size={18} />
                Delete Group
              </button>
            </div>
          )}
        </div>
      </header>

      <main className="flex-1 flex flex-col p-4 space-y-6 pt-6">
        {/* Empty State */}
        <div className="flex-1 flex flex-col items-center justify-center text-center p-8 space-y-6">
           <div className="w-24 h-24 rounded-full bg-surface-container-high flex items-center justify-center relative shadow-inner">
              <Users size={48} className="text-secondary opacity-30" />
              <div className="absolute -bottom-1 -right-1 bg-primary-fixed text-primary p-2 rounded-full border-2 border-white shadow-md">
                 <Plus size={20} />
              </div>
           </div>
           <div className="space-y-2">
             <h2 className="text-2xl font-black tracking-tight">No expenses yet</h2>
             <p className="text-sm text-secondary font-medium px-4">Start sharing bills with your group members seamlessly.</p>
           </div>
           <Button variant="primary" className="h-12 px-8 rounded-full shadow-lg" onClick={() => onNavigate(Screen.CreateSplitStep1)}>
             First Split Request
           </Button>
        </div>

        {/* Member Strip */}
        <section className="space-y-4">
          <div className="flex justify-between items-center px-1">
             <h3 className="font-bold text-sm text-secondary uppercase tracking-widest">Members</h3>
             <button className="text-xs font-black text-primary uppercase" onClick={() => onNavigate(Screen.AddMembers)}>Add New</button>
          </div>
          
          <div className="flex gap-4 overflow-x-auto no-scrollbar pb-2">
             {[
               { name: 'You', avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBVQ1AN0ZScHuzKl5D4iK_e2O2YTb2vXnaXHmFJbEAcG9F1O12tdUD1f3L0EK0tdZJokUyhsA_mdHmjdLhGHVj8greSLq1UJ5cOruCZubcmxNWQsKBFI6lGcEDACIOIS_VCak8MyxGPeTk9Vpd1nYoElim6jSjFCH_2qksYDR3GuYs4LjaUfwz9Mtcw2kcRLWEFCEMz3VAI4zejnRxqiLuRtD052H8pRCxJzAL-AxEw5Uw3rE0Lm0NYHxCAl6OTZU9NV7Aaj2KnUN' },
               { name: 'Fahim R.', avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDRXJPt6I-UubigjeERRbGkmLypKENqQSN8YMZ9kKZ3GzhMQGUMY4w5S5Im9dF_tLNyMAJaEg_XhrF998_FNnpxPlE7y_i1ZLqY5yPtjosX_L1kuAvXBvKDGycH-0EYbN50-vdn1mKvkrX6vW-nrUhIlag11EyjaJgTAp3ScNBYlf6-efglZsGl76El9WujbGO5g_rcLnfDJGNkNQkMGgerZCV0FOROvUZTjoAzkctdLiTPookSRzIcSf0cmM28-rBwj2ZcqVvoQTT-' },
               { name: 'Sara Q.', avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDOKmO6uV__9L8_5L_gX7m-bS7dFwF4uP_n-PzVrG5PzVrG5PzVrG5PzVrG5PzVrG5PzVrG5PzVrG5PzVrG5PzVrG5PzVrG5PzVrG5PzVrG5PzVrG5PzVrG5PzVrG5PzVrG5PzVrG5PzVrG5PzVrG5PzVrG5PzVrG5PzVrG5PzVrG5PzVrG5PzVrG5PzVrG5PzVrG' },
             ].map((m, i) => (
                <div key={i} className="flex flex-col items-center gap-2 group shrink-0">
                  <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-white shadow-md active:scale-95 transition-transform">
                    <img src={m.avatar} alt={m.name} className="w-full h-full object-cover" />
                  </div>
                  <span className="text-[10px] font-bold text-on-surface tracking-tight">{m.name}</span>
                </div>
             ))}
             <button onClick={() => onNavigate(Screen.AddMembers)} className="flex flex-col items-center gap-2 group shrink-0">
                <div className="w-14 h-14 rounded-full bg-surface-container-low flex items-center justify-center border-2 border-dashed border-outline-variant text-primary group-hover:bg-primary/5 transition-colors">
                  <Plus size={24} />
                </div>
                <span className="text-[10px] font-bold text-primary tracking-tight">Add member</span>
             </button>
          </div>
        </section>

        <Card className="p-4 border-l-4 border-primary bg-primary/5 flex items-start gap-3">
           <Info size={18} className="text-primary mt-0.5 shrink-0" />
           <p className="text-[11px] font-bold text-secondary leading-snug">Groups allow you to maintain running balances and settle all at once later.</p>
        </Card>
      </main>
    </div>
  );
}

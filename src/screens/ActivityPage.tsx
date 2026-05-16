import { Header } from '../components/layout/Header';
import { Card } from '../components/ui/Card';
import { Filter, Calendar, ArrowUpRight, ArrowDownLeft, Search } from 'lucide-react';
import { Screen, Activity as ActivityType } from '../App';

interface ActivityPageProps {
  onNavigate: (screen: Screen) => void;
  onBack: () => void;
  activities: ActivityType[];
}

export function ActivityPage({ onNavigate, onBack, activities }: ActivityPageProps) {
  const getIcon = (type: string, isPositive: boolean) => {
    if (isPositive) return ArrowDownLeft;
    return ArrowUpRight;
  };

  const getColor = (status: string, isPositive: boolean) => {
    if (status === 'Pending') return 'text-primary';
    return 'text-secondary';
  };

  return (
    <div className="flex flex-col min-h-screen bg-surface">
      <Header title="All Activity" variant="primary" onBack={() => onNavigate(Screen.Home)} />

      <main className="flex-1 flex flex-col p-4 space-y-6 pt-6 pb-24">
        {/* Search & Filter */}
        <div className="flex gap-3">
          <div className="flex-1 relative">
            <input 
              placeholder="Search transactions..."
              className="w-full h-10 pl-10 pr-4 bg-surface-container rounded-2xl border-none focus:ring-2 focus:ring-primary shadow-sm text-[12px]"
            />
            <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-secondary opacity-40" />
          </div>
          <button className="w-10 h-10 rounded-2xl bg-white border border-surface-container-high flex items-center justify-center text-secondary active:scale-95 transition-transform shadow-sm">
            <Filter size={18} />
          </button>
        </div>

        {/* Charts / Summary Mini Section */}
        <div className="flex gap-3 overflow-x-auto no-scrollbar pb-1 px-1">
           <div className="bg-primary px-4 py-2.5 rounded-2xl text-white shadow-lg shrink-0 flex flex-col gap-0.5 min-w-[120px]">
              <span className="text-[9px] font-bold opacity-80 uppercase tracking-widest leading-none">To Receive</span>
              <span className="text-lg font-black">৳ {activities.filter(a => a.isPositive && a.status === 'Pending').reduce((acc, curr) => acc + curr.amount, 0).toLocaleString()}</span>
           </div>
           <div className="bg-white border border-surface-container-high px-4 py-2.5 rounded-2xl shrink-0 flex flex-col gap-0.5 min-w-[120px] shadow-sm">
              <span className="text-[9px] font-bold text-secondary uppercase tracking-widest leading-none">To Pay</span>
              <span className="text-lg font-black text-on-surface">৳ {activities.filter(a => !a.isPositive && a.status === 'Pending').reduce((acc, curr) => acc + curr.amount, 0).toLocaleString()}</span>
           </div>
        </div>

        <section className="space-y-3">
           <div className="flex items-center justify-between px-1">
             <h3 className="font-bold text-base">Transaction History</h3>
             <button className="flex items-center gap-1.5 text-xs font-black text-secondary tracking-widest uppercase">
               October <Calendar size={14} />
             </button>
           </div>

           <Card className="p-0 overflow-hidden divide-y divide-surface-container border-none shadow-md">
             {activities.length === 0 ? (
               <div className="p-12 text-center text-secondary">
                 <p>No activity yet.</p>
               </div>
             ) : (
              activities.map((a) => {
                const Icon = getIcon(a.type, a.isPositive);
                return (
                  <div key={a.id} className="flex items-center gap-4 p-4 hover:bg-surface-container-low transition-colors cursor-pointer group" onClick={() => onNavigate(Screen.SettlementDetails)}>
                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center border border-surface-container-high group-hover:shadow-md transition-shadow relative ${a.status === 'Pending' ? 'bg-primary/5 text-primary' : 'bg-surface-container-low text-secondary opacity-60'}`}>
                      <Icon size={22} className={a.status === 'Pending' ? 'animate-pulse' : ''} />
                      {a.status === 'Pending' && <span className="absolute top-0 right-0 w-2 h-2 bg-primary rounded-full border border-white" />}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className={`font-bold text-sm truncate ${a.status === 'Pending' ? 'text-on-surface' : 'text-on-surface/70'}`}>{a.category}</h4>
                      <div className="flex items-center gap-2 mt-0.5">
                        <span className="text-[10px] font-medium text-secondary">{a.date}</span>
                        <span className="w-1 h-1 rounded-full bg-surface-container-highest" />
                        <span className="text-[10px] font-bold text-secondary uppercase tracking-tighter">{a.subject}</span>
                      </div>
                    </div>
                    <div className="text-right shrink-0">
                      <p className={`font-black text-sm tracking-tight ${getColor(a.status, a.isPositive)} ${a.status === 'Pending' ? 'scale-110' : ''}`}>
                        {a.isPositive? '+' : '-'} ৳ {a.amount.toLocaleString()}
                      </p>
                      <p className={`text-[9px] font-black uppercase mt-1 tracking-wider ${a.status === 'Pending' ? 'text-primary' : 'text-secondary/50'}`}>{a.status}</p>
                    </div>
                  </div>
                );
              })
             )}
           </Card>
        </section>
      </main>

      <footer className="fixed bottom-0 left-0 right-0 p-4 bg-white/80 backdrop-blur-md border-t border-surface-container-high flex flex-col gap-2 pb-10 z-10">
         <p className="text-[10px] text-center text-secondary font-medium">Viewing latest activity. Tap any entry for breakdown.</p>
      </footer>
    </div>
  );
}

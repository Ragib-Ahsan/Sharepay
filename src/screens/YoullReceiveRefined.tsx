import { Header } from '../components/layout/Header';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { ArrowLeft, HelpCircle } from 'lucide-react';
import { Screen, ReceivablePayment } from '../App';

interface YoullReceiveRefinedProps {
  onNavigate: (screen: Screen) => void;
  onBack: () => void;
  payments: ReceivablePayment[];
}

export function YoullReceiveRefined({ onNavigate, onBack, payments }: YoullReceiveRefinedProps) {
  return (
    <div className="flex flex-col min-h-screen bg-surface">
      <header className="flex items-center justify-between px-4 h-16 bg-white sticky top-0 z-50">
        <button onClick={onBack} className="p-2 -ml-2 rounded-full hover:bg-black/5 transition-colors">
          <ArrowLeft size={20} className="text-secondary" />
        </button>
        <h1 className="font-bold text-sm text-on-surface">You'll Receive</h1>
        <button className="p-2 -mr-2 rounded-full hover:bg-black/5 transition-colors">
          <HelpCircle size={18} className="text-secondary opacity-50" />
        </button>
      </header>
      
      <main className="p-4 space-y-5">
        {/* Total Summary Card */}
        <section className="bg-gradient-to-r from-primary-container to-[#c40e5d] rounded-2xl p-5 text-white shadow-xl relative overflow-hidden">
          <div className="absolute -right-6 -top-6 w-32 h-32 bg-white/10 rounded-full blur-2xl" />
          <div className="relative z-10">
            <p className="text-[10px] font-bold opacity-90 mb-1 uppercase tracking-widest">Total to Receive</p>
            <h2 className="text-3xl font-black tracking-tight">৳ {payments.reduce((acc, curr) => acc + curr.amount, 0).toLocaleString()}</h2>
            <p className="text-[9px] font-bold opacity-70 mt-2 uppercase tracking-wider underline underline-offset-4 decoration-white/30">Across {payments.length} requests</p>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-sm font-black text-on-surface px-1 uppercase tracking-widest">Pending Requests</h2>
          <div className="space-y-4">
            {payments.length === 0 ? (
              <div className="text-center py-12 text-secondary">
                <p>No pending requests!</p>
              </div>
            ) : (
              payments.map((req) => (
                <Card key={req.id} className="p-4 flex flex-col gap-4 border-none shadow-md">
                  <div className="flex justify-between items-start">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-full bg-primary/5 text-primary font-black flex items-center justify-center border-2 border-primary/10">
                        {req.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div className="flex flex-col">
                        <h3 className="font-bold text-sm">{req.name}</h3>
                        <p className="text-[10px] text-secondary font-medium">{req.category}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-base font-black tracking-tight">৳ {req.amount.toLocaleString()}</p>
                      <p className="text-[8px] font-black text-secondary uppercase mt-1">Status: {req.status}</p>
                    </div>
                  </div>
                  
                  <div className="h-px bg-surface-container-high" />

                  <div className="grid grid-cols-2 gap-3">
                    <Button variant="secondary" className="h-10 text-xs" onClick={() => onNavigate(Screen.SettlementOptions)}>
                      Settle
                    </Button>
                    <Button variant="primary" className="h-10 text-xs shadow-lg shadow-primary/20" onClick={() => {}}>
                      Remind
                    </Button>
                  </div>
                </Card>
              ))
            )}
          </div>
        </section>
      </main>
    </div>
  );
}

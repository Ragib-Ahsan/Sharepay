import { Header } from '../components/layout/Header';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { CheckCircle, Share2, ArrowLeft, Trophy, Star, History } from 'lucide-react';
import { Screen } from '../App';

interface SettlementSuccessfulProps {
  onNavigate: (screen: Screen) => void;
  onBack: () => void;
}

export function SettlementSuccessful({ onNavigate, onBack }: SettlementSuccessfulProps) {
  return (
    <div className="flex flex-col min-h-screen bg-surface">
      <header className="flex justify-between items-center p-4">
        <button onClick={onBack} className="p-2 -ml-2 rounded-full hover:bg-surface-container transition-colors"><ArrowLeft size={20} /></button>
        <span className="font-bold text-sm text-secondary">Sharepay</span>
        <div className="w-10"></div>
      </header>

      <main className="flex-1 flex flex-col items-center p-6 text-center space-y-5 pt-6">
        <div className="w-20 h-20 rounded-full bg-green-500 flex items-center justify-center text-white shadow-xl shadow-green-500/20 relative animate-pulse">
           <CheckCircle size={48} strokeWidth={3} />
           <div className="absolute -top-1 -right-1 w-8 h-8 rounded-full bg-yellow-400 flex items-center justify-center text-on-surface border-4 border-surface shadow-md">
             <Trophy size={14} fill="currentColor" />
           </div>
        </div>

        <div className="space-y-1.5">
          <h1 className="text-xl font-black tracking-tight">Settlement Successful</h1>
          <p className="text-xs text-secondary font-medium leading-relaxed">You have settled all your shares with Fahim Rahman.</p>
        </div>

        <Card className="w-full max-w-sm border border-surface-container-high bg-white/50 shadow-sm flex flex-col divide-y divide-surface-container overflow-hidden">
          <div className="p-5 space-y-4">
             <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-surface-container-high shadow-sm">
                   <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuDjXJPt6I-UubigjeERRbGkmLypKENqQSN8YMZ9kKZ3GzhMQGUMY4w5S5Im9dF_tLNyMAJaEg_XhrF998_FNnpxPlE7y_i1ZLqY5yPtjosX_L1kuAvXBvKDGycH-0EYbN50-vdn1mKvkrX6vW-nrUhIlag11EyjaJgTAp3ScNBYlf6-efglZsGl76El9WujbGO5g_rcLnfDJGNkNQkMGgerZCV0FOROvUZTjoAzkctdLiTPookSRzIcSf0cmM28-rBwj2ZcqVvoQTT-" alt="Fahim" className="w-full h-full object-cover" />
                </div>
                <div className="text-left flex-1 min-w-0">
                  <p className="font-bold text-sm truncate">Fahim Rahman</p>
                  <p className="text-[10px] text-secondary font-medium uppercase tracking-widest">Suhrawardy Hall, BUET</p>
                </div>
                <div className="text-right">
                   <p className="font-black text-on-surface">৳ 200.00</p>
                   <span className="text-[10px] font-black text-green-600 uppercase tracking-tight">Settled</span>
                </div>
             </div>
          </div>
          
          <div className="p-5 flex justify-between items-center bg-surface-container-low">
             <div className="flex items-center gap-2">
               <Star size={14} className="text-primary fill-primary" />
               <span className="text-xs font-bold text-secondary">Earned Reward Points</span>
             </div>
             <span className="text-sm font-black text-primary">+15 pts</span>
          </div>
        </Card>

        <div className="flex flex-col w-full max-w-sm gap-2 pt-6 pb-6">
           <Button variant="primary" className="h-12 rounded-2xl shadow-xl shadow-primary/20" onClick={() => onNavigate(Screen.Home)}>
              Back to Dashboard
           </Button>
           <button className="h-10 font-bold text-xs text-primary flex items-center justify-center gap-2 active:opacity-60 transition-all" onClick={() => onNavigate(Screen.ActivityPage)}>
              <History size={16} />
              View Activity
           </button>
        </div>
      </main>
    </div>
  );
}

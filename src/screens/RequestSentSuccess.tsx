import { Header } from '../components/layout/Header';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { CheckCircle, Share2, X, Users, ArrowRight, User } from 'lucide-react';
import { Screen } from '../App';

interface RequestSentSuccessProps {
  onNavigate: (screen: Screen) => void;
}

export function RequestSentSuccess({ onNavigate }: RequestSentSuccessProps) {
  return (
    <div className="flex flex-col min-h-screen bg-surface">
      <header className="flex justify-end p-4">
        <button 
          className="p-2 border border-surface-container-high rounded-full hover:bg-surface-container transition-colors shadow-sm"
          onClick={() => onNavigate(Screen.Home)}
        >
          <X size={24} />
        </button>
      </header>

      <main className="flex-1 flex flex-col items-center justify-center p-6 text-center space-y-6">
        <div className="relative">
          <div className="w-24 h-24 rounded-full bg-green-500 flex items-center justify-center text-white shadow-xl shadow-green-500/20 animate-bounce">
            <CheckCircle size={48} strokeWidth={3} />
          </div>
          <div className="absolute -bottom-2 -right-2 w-10 h-10 rounded-full bg-primary flex items-center justify-center text-white border-4 border-surface shadow-md">
             <Share2 size={16} />
          </div>
        </div>

        <div className="space-y-2">
          <h1 className="text-3xl font-black tracking-tight">Requests Sent!</h1>
          <p className="text-secondary font-medium leading-relaxed max-w-[240px]">We've sent split requests to 3 participants successfully.</p>
        </div>

        <Card className="w-full max-w-sm bg-surface-container-low border-none shadow-sm flex flex-col gap-4 p-5 mt-6">
          <div className="flex justify-between items-center text-[10px] font-black text-secondary tracking-widest uppercase">
            <span>Summary</span>
            <span className="text-primary">Split Details</span>
          </div>
          
          <div className="space-y-3">
             <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full overflow-hidden border border-surface-container-high">
                  <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuBVQ1AN0ZScHuzKl5D4iK_e2O2YTb2vXnaXHmFJbEAcG9F1O12tdUD1f3L0EK0tdZJokUyhsA_mdHmjdLhGHVj8greSLq1UJ5cOruCZubcmxNWQsKBFI6lGcEDACIOIS_VCak8MyxGPeTk9Vpd1nYoElim6jSjFCH_2qksYDR3GuYs4LjaUfwz9Mtcw2kcRLWEFCEMz3VAI4zejnRxqiLuRtD052H8pRCxJzAL-AxEw5Uw3rE0Lm0NYHxCAl6OTZU9NV7Aaj2KnUN" alt="Sara" className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 text-left">
                  <p className="text-sm font-bold">Sara Q.</p>
                  <p className="text-[10px] text-secondary font-medium italic">Pending approval</p>
                </div>
                <p className="font-black">৳ 250</p>
             </div>
             
             <div className="flex items-center gap-3 opacity-60">
                <div className="w-8 h-8 rounded-full overflow-hidden border border-surface-container-high">
                  <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuDRXJPt6I-UubigjeERRbGkmLypKENqQSN8YMZ9kKZ3GzhMQGUMY4w5S5Im9dF_tLNyMAJaEg_XhrF998_FNnpxPlE7y_i1ZLqY5yPtjosX_L1kuAvXBvKDGycH-0EYbN50-vdn1mKvkrX6vW-nrUhIlag11EyjaJgTAp3ScNBYlf6-efglZsGl76El9WujbGO5g_rcLnfDJGNkNQkMGgerZCV0FOROvUZTjoAzkctdLiTPookSRzIcSf0cmM28-rBwj2ZcqVvoQTT-" alt="Ragib" className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 text-left">
                  <p className="text-sm font-bold">Ragib A.</p>
                  <p className="text-[10px] text-secondary font-medium">Pending approval</p>
                </div>
                <p className="font-black">৳ 250</p>
             </div>
          </div>
        </Card>

        <div className="flex flex-col w-full max-w-sm gap-3 pt-6 pb-8">
           <Button variant="primary" className="h-14 rounded-2xl shadow-xl shadow-primary/20" onClick={() => onNavigate(Screen.Home)}>
              Done
           </Button>
           <button className="h-12 font-bold text-primary flex items-center justify-center gap-2 active:opacity-60 transition-all">
              <Share2 size={18} />
              Share Link
           </button>
        </div>
      </main>
    </div>
  );
}

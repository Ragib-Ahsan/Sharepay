import { Header } from '../components/layout/Header';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Check, ArrowRight, User, Users, Info } from 'lucide-react';
import { Screen } from '../App';

interface QuickConfirmationProps {
  onNavigate: (screen: Screen) => void;
  onBack: () => void;
}

export function QuickConfirmation({ onNavigate, onBack }: QuickConfirmationProps) {
  return (
    <div className="flex flex-col min-h-screen bg-surface">
      <Header 
        title="Review Requests" 
        variant="primary" 
        onBack={onBack}
      />

      <main className="flex-1 p-4 space-y-6 pt-6">
        <section className="bg-white rounded-[32px] p-6 shadow-xl border border-surface-container-high space-y-6">
          <div className="flex flex-col items-center text-center gap-4 pt-4">
             <div className="w-20 h-20 rounded-full bg-primary-fixed flex items-center justify-center shadow-lg animate-bounce">
               <Users size={40} className="text-primary" />
             </div>
             <div className="space-y-1">
               <h2 className="text-xl font-black">Ready to request?</h2>
               <p className="text-sm text-secondary">You are sending split requests to 3 people.</p>
             </div>
          </div>

          <div className="bg-surface-container-low rounded-2xl p-5 space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-[10px] font-black text-secondary tracking-widest uppercase">Total Amount</span>
              <span className="text-xl font-black text-primary">৳ 750</span>
            </div>
            <div className="h-px bg-surface-container-highest" />
            <div className="flex justify-between items-center text-sm">
               <span className="text-secondary font-medium">Your Share</span>
               <span className="font-bold">৳ 250</span>
            </div>
            <div className="flex justify-between items-center text-sm">
               <span className="text-secondary font-medium">To Receive</span>
               <span className="font-bold">৳ 500</span>
            </div>
          </div>

          <div className="bg-primary-fixed/20 border border-primary-fixed rounded-2xl p-4 flex gap-4 items-start">
             <Info size={18} className="text-primary shrink-0 mt-0.5" />
             <p className="text-[11px] font-bold text-on-primary-fixed leading-snug">Requests will be sent instantly. You can track progress in the Activity page.</p>
          </div>
        </section>
      </main>

      <footer className="p-4 bg-white pb-10 flex flex-col gap-3">
        <Button variant="primary" className="h-14 rounded-2xl shadow-xl shadow-primary/20" onClick={() => onNavigate(Screen.RequestSentSuccess)}>
          Confirm & Send <ArrowRight size={22} />
        </Button>
        <button className="h-12 font-bold text-primary active:opacity-60 transition-opacity" onClick={onBack}>
          Edit Details
        </button>
      </footer>
    </div>
  );
}

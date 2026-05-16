import { Header } from '../components/layout/Header';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Check, X, Utensils, Info, ArrowLeft, ArrowRight, Smartphone } from 'lucide-react';
import { Screen } from '../App';

interface ReviewRequestFahimProps {
  onNavigate: (screen: Screen) => void;
  onBack: () => void;
}

export function ReviewRequestFahim({ onNavigate, onBack }: ReviewRequestFahimProps) {
  return (
    <div className="flex flex-col min-h-screen bg-surface">
      <Header 
        title="Review Request" 
        variant="primary" 
        onBack={onBack}
      />

      <main className="flex-1 p-4 space-y-6 pt-6">
        <div className="flex flex-col items-center text-center gap-3 py-2">
           <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-primary-fixed shadow-md">
             <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuD9689Yh5h_Xn3jT6fK4X9mZ3R4J_yY6k2Z6M_yY6k2Z6M_yY6k2Z6M_yY6k2Z6M_yY6k2Z6M_yY6k2Z6M_yY6k2Z6M_yY6k2Z6M_yY6k2Z" alt="Fahim" className="w-full h-full object-cover" />
           </div>
           <div className="space-y-0.5">
             <h2 className="text-lg font-black">Split request from Fahim</h2>
             <p className="text-xs text-secondary">To settle your shared expense for Friday Lunch.</p>
           </div>
        </div>

        <section className="bg-white rounded-[28px] p-5 shadow-xl border border-surface-container-high space-y-5 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-2 text-primary opacity-5">
            <Utensils size={100} />
          </div>

          <div className="flex justify-between items-center relative z-10">
             <div>
                <p className="text-[9px] font-black text-secondary tracking-widest uppercase">Request Amount</p>
                <div className="flex items-baseline gap-0.5 pt-1">
                   <span className="text-lg font-bold">৳</span>
                   <span className="text-3xl font-black tracking-tight text-primary">250.00</span>
                </div>
             </div>
             <div className="w-10 h-10 rounded-full bg-surface-container-low flex items-center justify-center text-secondary border border-surface-container-high">
                <Utensils size={20} />
             </div>
          </div>

          <div className="h-px bg-surface-container-highest relative z-10" />

          <div className="space-y-4 relative z-10">
            <div className="flex justify-between items-center text-[10px] font-bold">
               <span className="text-secondary uppercase tracking-[0.1em]">Total Bill</span>
               <span>৳ 750.00</span>
            </div>
            <div className="flex justify-between items-center text-[10px] font-bold">
               <span className="text-secondary uppercase tracking-[0.1em]">Your Share</span>
               <span className="text-on-surface">33.3%</span>
            </div>
          </div>

          <div className="bg-primary/5 rounded-[24px] p-4 flex gap-3 items-start relative z-10">
             <Info size={16} className="text-primary mt-0.5 shrink-0" />
             <p className="text-[10px] font-bold leading-relaxed text-on-surface/80">Ragib and 1 other person have already accepted this split.</p>
          </div>
        </section>

        <section className="space-y-3">
          <h3 className="text-xs font-black text-secondary uppercase tracking-widest px-1">Choose Payment Method</h3>
          <Card className="flex items-center gap-4 p-4 border border-primary shadow-sm ring-1 ring-primary relative overflow-hidden">
             <div className="absolute top-0 right-0 p-2">
                <Check size={16} className="text-primary" />
             </div>
             <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                <Smartphone size={20} />
             </div>
             <div>
                <p className="font-bold text-sm">bKash Balance</p>
                <p className="text-[10px] text-secondary font-medium">Available: ৳1,240.50</p>
             </div>
          </Card>
        </section>
      </main>

      <footer className="p-4 bg-white/80 backdrop-blur-md sticky bottom-0 border-t border-surface-container-high flex flex-col gap-3 pb-8">
        <Button variant="primary" className="h-12 rounded-2xl shadow-xl shadow-primary/20" onClick={() => onNavigate(Screen.PINVerification)}>
          Approve & Pay <ArrowRight size={20} className="ml-1" />
        </Button>
        <button className="h-10 font-bold text-xs text-error active:opacity-60 transition-opacity" onClick={onBack}>
          Decline Request
        </button>
      </footer>
    </div>
  );
}

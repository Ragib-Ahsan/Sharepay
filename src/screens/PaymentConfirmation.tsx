import { Header } from '../components/layout/Header';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { CheckCircle, ArrowLeft, Star, Copy } from 'lucide-react';
import { Screen } from '../App';

interface PaymentConfirmationProps {
  onNavigate: (screen: Screen) => void;
  onBack: () => void;
}

export function PaymentConfirmation({ onNavigate, onBack }: PaymentConfirmationProps) {
  return (
    <div className="flex flex-col min-h-screen bg-surface">
      <Header 
        title="Payment Confirmation" 
        variant="primary" 
        onBack={onBack}
      />

      <main className="flex-1 p-4 flex flex-col items-center pt-10">
        <div className="flex flex-col items-center text-center space-y-4 mb-8">
           <div className="w-20 h-20 rounded-full bg-primary-fixed flex items-center justify-center shadow-lg relative overflow-hidden">
              <div className="absolute inset-0 bg-white/20 animate-pulse" />
              <CheckCircle size={40} className="text-primary relative z-10" fill="currentColor" />
           </div>
           <h1 className="text-3xl font-black tracking-tight">Payment Successful</h1>
           <p className="text-sm text-secondary font-medium">Your transaction has been processed.</p>
        </div>

        <Card className="w-full max-w-sm flex flex-col p-5 gap-6 border border-outline-variant/30 shadow-xl overflow-hidden relative">
          <div className="absolute top-0 right-0 p-1 opacity-5"><CheckCircle size={100} /></div>
          
          <div className="flex items-center gap-4 relative z-10">
            <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-surface-container-highest shadow-sm">
              <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuD-ZH1Y6mDPyL66oUup9kLtSOdbPDfITN4Q3cU4vbV9FTG7MQ5Uv2DtSPh82Rdmb4b6bRRR1vCIyRjbCGmyUsU_lbBTzJ6RNIGWLrM4BURVfFfjYFnyyzLm9rYeE6aeXk9_IpH6jdQ-zyLOHy3U8iVwSEVwVV6Nbo-GjrmuoO7Xkuuw9JCsad49EfxmHYSHnjoPDVwmtpjkdwtwL1ObYahuLOyoJgWlqK6dWof4vr8bOIdSphqbXAic7zsnVj2fXzzYTYbZP2ePO8Io" alt="Ragib" className="w-full h-full object-cover" />
            </div>
            <div className="flex-1">
              <h3 className="font-bold text-lg">Ragib</h3>
              <p className="text-[10px] text-secondary font-black tracking-widest uppercase">01712-345678</p>
            </div>
          </div>

          <div className="h-px bg-surface-container-highest" />

          <div className="flex justify-between items-center relative z-10">
             <span className="text-xs font-bold text-secondary uppercase tracking-widest">Amount</span>
             <span className="text-2xl font-black tracking-tight text-on-surface">৳ 200.00</span>
          </div>

          <div className="h-px bg-surface-container-highest" />

          <div className="space-y-2 relative z-10">
            <div className="flex justify-between items-center text-[10px]">
              <span className="font-bold text-secondary uppercase tracking-widest">Time</span>
              <span className="font-black">14 Oct 2023, 10:42 AM</span>
            </div>
            <div className="flex justify-between items-center text-[10px]">
              <span className="font-bold text-secondary uppercase tracking-widest">Transaction ID</span>
              <span className="font-black font-mono">9G2A5X4B</span>
            </div>
            <div className="flex justify-between items-center text-[10px]">
              <span className="font-bold text-secondary uppercase tracking-widest">Reference</span>
              <span className="font-black">Sharepay - Lunch</span>
            </div>
          </div>

          <div className="bg-primary-fixed-dim/15 rounded-xl p-3 flex items-start gap-4 border border-primary-fixed-dim/40 relative z-10">
             <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
               <Star size={18} fill="currentColor" />
             </div>
             <p className="text-[10px] font-bold text-on-primary-fixed leading-relaxed">
               You earned 5 bKash Rewards points for this transaction.
             </p>
          </div>
        </Card>

        <div className="mt-auto w-full max-w-sm pb-8">
           <Button variant="primary" className="w-full h-14 rounded-2xl shadow-xl shadow-primary/30" onClick={() => onNavigate(Screen.Home)}>
             Continue
           </Button>
        </div>
      </main>
    </div>
  );
}

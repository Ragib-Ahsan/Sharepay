import { Header } from '../components/layout/Header';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Utensils, Fuel, Wifi, Info, Minus, Equal } from 'lucide-react';
import { Screen } from '../App';

interface SettlementSummaryProps {
  onNavigate: (screen: Screen) => void;
  onBack: () => void;
}

export function SettlementSummary({ onNavigate, onBack }: SettlementSummaryProps) {
  return (
    <div className="flex flex-col min-h-screen bg-surface">
      <Header title="Sharepay" variant="primary" onBack={onBack} />
      
      <main className="p-4 space-y-4 flex-1">
        <div className="text-center py-2">
          <h2 className="text-lg font-bold">Settlement Summary</h2>
          <p className="text-xs text-secondary mt-1">Review your shared expenses with Fahim.</p>
        </div>

        {/* You owe Fahim */}
        <section className="bg-white rounded-2xl bKash-shadow p-4 border border-surface-container relative">
          <div className="flex items-center gap-3 mb-3 pb-2 border-b border-surface-container-highest">
            <div className="w-7 h-7 rounded-full bg-error-container text-error flex items-center justify-center text-xs">
              <span className="rotate-45">↑</span>
            </div>
            <h3 className="font-bold text-sm">You owe Fahim</h3>
          </div>
          
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-surface-container-low flex items-center justify-center text-secondary">
                  <Utensils size={16} />
                </div>
                <span className="text-xs">Dinner</span>
              </div>
              <span className="font-bold text-sm">৳300</span>
            </div>
            
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-surface-container-low flex items-center justify-center text-secondary">
                  <Fuel size={16} />
                </div>
                <span className="text-xs">Fuel</span>
              </div>
              <span className="font-bold text-sm">৳200</span>
            </div>
          </div>

          <div className="mt-3 pt-2 border-t border-surface-container-highest flex justify-between items-center">
            <span className="text-[10px] text-secondary font-medium">Subtotal</span>
            <span className="text-base font-bold text-error">৳500</span>
          </div>
        </section>

        {/* Math Visual */}
        <div className="flex justify-center -my-3 relative z-10">
          <div className="w-8 h-8 rounded-full bg-surface border-2 border-surface-container flex items-center justify-center text-secondary">
            <Minus size={16} />
          </div>
        </div>

        {/* Fahim owes you */}
        <section className="bg-white rounded-2xl bKash-shadow p-4 border border-surface-container relative">
          <div className="flex items-center gap-3 mb-4 pb-3 border-b border-surface-container-highest">
            <div className="w-8 h-8 rounded-full bg-green-100 text-green-700 flex items-center justify-center">
              <span className="rotate-[225deg]">↑</span>
            </div>
            <h3 className="font-bold">Fahim owes you</h3>
          </div>
          
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-surface-container-low flex items-center justify-center text-secondary">
                  <Wifi size={20} />
                </div>
                <span className="text-sm">Internet</span>
              </div>
              <span className="font-bold">৳300</span>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-surface-container-highest flex justify-between items-center">
            <span className="text-xs text-secondary font-medium">Subtotal</span>
            <span className="text-lg font-bold text-green-700">৳300</span>
          </div>
        </section>

        {/* Math Visual */}
        <div className="flex justify-center -my-3 relative z-10">
          <div className="w-8 h-8 rounded-full bg-surface border-2 border-surface-container flex items-center justify-center text-secondary">
            <Equal size={16} />
          </div>
        </div>

        {/* Final Calculation */}
        <section className="bg-primary-fixed rounded-2xl p-4 text-center shadow-sm">
          <p className="text-[9px] text-primary font-bold uppercase tracking-widest mb-1 opacity-70">After Settlement</p>
          <h2 className="text-base font-bold text-on-primary-fixed">You pay Fahim ৳200</h2>
          <div className="mt-2 bg-white/40 rounded-xl p-3 flex items-start gap-2 text-left">
            <Info size={14} className="shrink-0 mt-0.5" />
            <p className="text-[10px] leading-snug">This request will settle all related pending shares between you and Fahim.</p>
          </div>
        </section>

        <div className="flex flex-col gap-3 pt-4 pb-8">
          <Button variant="primary" onClick={() => onNavigate(Screen.SettlementRequestSent)}>
            Send Settlement Request
          </Button>
          <Button variant="secondary" onClick={onBack}>
            Cancel
          </Button>
        </div>
      </main>
    </div>
  );
}

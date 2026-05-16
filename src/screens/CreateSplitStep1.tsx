import { useState } from 'react';
import { Header } from '../components/layout/Header';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { X, FileText, Wallet, Group, ArrowRight, Home, Plane, Utensils, LayoutGrid } from 'lucide-react';
import { Screen } from '../App';

interface CreateSplitStep1Props {
  onNavigate: (screen: Screen) => void;
  onBack: () => void;
}

export function CreateSplitStep1({ onNavigate, onBack }: CreateSplitStep1Props) {
  const [amount, setAmount] = useState('');

  return (
    <div className="flex flex-col min-h-screen bg-surface">
      <header className="flex items-center px-4 h-16 bg-white sticky top-0 z-50">
        <button onClick={onBack} className="p-1 -ml-1 rounded-full"><X size={20} /></button>
        <h1 className="ml-4 font-bold text-base">Sharepay</h1>
      </header>
      
      <main className="flex-1 p-4 flex flex-col pt-6">
        {/* Progress */}
        <div className="flex gap-1.5 mb-8">
          <div className="h-1 flex-1 bg-primary rounded-full" />
          <div className="h-1 flex-1 bg-surface-container-highest rounded-full" />
          <div className="h-1 flex-1 bg-surface-container-highest rounded-full" />
        </div>

        <div className="flex flex-col items-center mb-6">
          <label className="text-[10px] font-bold text-secondary mb-3 uppercase tracking-widest">Enter Amount</label>
          <div className="flex items-center justify-center w-full">
            <span className="text-3xl font-black text-primary mr-2 leading-none">৳</span>
            <input 
              autoFocus
              type="number"
              placeholder="0"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="bg-transparent border-none text-4xl font-black w-40 text-left p-0 focus:ring-0 placeholder:text-surface-container-highest"
            />
          </div>
          <div className="mt-4 bg-primary-fixed/30 px-3 py-1 rounded-full">
            <p className="text-[9px] font-bold text-primary uppercase">Available: ৳2,450.50</p>
          </div>
        </div>

        <Card className="p-4 mb-6 border border-surface-container-high transition-shadow focus-within:shadow-md">
          <label className="text-[10px] font-bold text-secondary uppercase tracking-widest block mb-2">What is this for?</label>
          <div className="flex items-center gap-3">
            <FileText size={20} className="text-secondary opacity-50" />
            <input 
              placeholder="Lunch, Grocery, Cinema..."
              className="flex-1 bg-transparent border-none p-0 text-sm focus:ring-0 placeholder:opacity-50"
            />
          </div>
        </Card>

        <div className="grid grid-cols-2 gap-4 mb-8">
          <Card className="flex flex-col gap-3 items-start bg-surface-container-low border-none">
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
              <Group size={20} />
            </div>
            <div>
              <p className="text-[10px] font-bold text-secondary uppercase">Recipient</p>
              <p className="font-bold">Group Split</p>
            </div>
          </Card>
          
          <Card className="flex flex-col gap-3 items-start bg-surface-container-low border-none">
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
              <Wallet size={20} />
            </div>
            <div>
              <p className="text-[10px] font-bold text-secondary uppercase">Method</p>
              <p className="font-bold">Wallet</p>
            </div>
          </Card>
        </div>

        <div className="space-y-3">
          <p className="text-[10px] font-bold text-secondary uppercase tracking-widest px-1">Recent levels</p>
          <div className="flex gap-2">
            {['৳500', '৳1,200', '৳2,500'].map(val => (
              <button key={val} className="px-4 py-2 bg-surface-container-high rounded-full text-xs font-bold transition-transform active:scale-95" onClick={() => setAmount(val.replace('৳', '').replace(',', ''))}>
                {val}
              </button>
            ))}
          </div>
        </div>
      </main>

      <footer className="p-4 bg-white/80 backdrop-blur-sm sticky bottom-0 border-t border-surface-container-high flex flex-col gap-2">
        <Button variant="primary" className="w-full h-12 rounded-2xl" onClick={() => onNavigate(Screen.CreateSplitStep2)}>
          Continue <ArrowRight size={18} />
        </Button>
        <p className="text-[9px] text-secondary text-center font-medium mt-1">Step 1 of 3: Enter total bill amount to split</p>
      </footer>
    </div>
  );
}

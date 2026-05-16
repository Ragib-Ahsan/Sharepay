import { useState, useEffect } from 'react';
import { Header } from '../components/layout/Header';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { ShieldCheck, HelpCircle, Delete, ArrowLeft, Fingerprint, Lock } from 'lucide-react';
import { Screen } from '../App';

interface PINEntryProps {
  onNavigate: (screen: Screen) => void;
  onBack: () => void;
  onComplete?: () => void;
  amount: number;
}

export function PINEntry({ onNavigate, onBack, onComplete, amount }: PINEntryProps) {
  const [pin, setPin] = useState('');
  const [showBiometric, setShowBiometric] = useState(false);

  const handlePress = (num: string) => {
    if (pin.length < 5) setPin(prev => prev + num);
  };

  const handleDelete = () => setPin(prev => prev.slice(0, -1));

  return (
    <div className="flex flex-col min-h-screen bg-white">
      <header className="flex items-center justify-between px-4 h-16 bg-white shrink-0 border-b border-surface-container-high">
        <button onClick={onBack} className="p-2 -ml-2 rounded-full hover:bg-surface-container transition-colors"><ArrowLeft size={20} /></button>
        <span className="font-bold text-base text-on-surface">Confirm Payment</span>
        <div className="w-10"></div>
      </header>

      <main className="flex-1 flex flex-col p-4">
        <div className="flex flex-col items-center text-center space-y-4 my-6">
           <div className="w-14 h-14 rounded-full bg-primary/5 flex items-center justify-center text-primary border-2 border-primary/20 relative">
             <Lock size={28} />
           </div>
           <div>
             <h2 className="text-lg font-bold">Enter PIN</h2>
             <p className="text-xs text-secondary mt-1">To confirm payment of <span className="font-bold text-primary">৳ {amount.toLocaleString()}</span></p>
           </div>
        </div>

        {/* PIN Indicators */}
        <div className="flex gap-3 justify-center py-4">
          {[...Array(5)].map((_, i) => (
            <div 
              key={i} 
              className={`w-3 h-3 rounded-full border-2 transition-all duration-300 ${pin.length > i ? 'bg-primary border-primary scale-110 shadow-lg shadow-primary/20' : 'bg-transparent border-surface-container-highest'}`} 
            />
          ))}
        </div>

        {/* Keypad */}
        <div className="grid grid-cols-3 gap-y-1 gap-x-6 w-full max-w-[280px] mx-auto mt-auto mb-6 p-4">
          {['1', '2', '3', '4', '5', '6', '7', '8', '9', 'finger', '0', 'delete'].map((k, i) => (
            <button 
              key={i} 
              className={`flex items-center justify-center h-14 rounded-full text-xl font-medium text-on-surface transition-all active:scale-90 active:bg-surface-container select-none ${k === 'finger' ? 'text-primary' : ''}`}
              onClick={() => {
                if (k === 'delete') handleDelete();
                else if (k === 'finger') setShowBiometric(true);
                else handlePress(k);
              }}
            >
              {k === 'delete' ? <Delete size={20} className="opacity-60" /> : (k === 'finger' ? <Fingerprint size={24} /> : k)}
            </button>
          ))}
        </div>

        <Button 
          variant="primary" 
          className="w-full h-12 rounded-2xl shadow-xl shadow-primary/20 mb-8" 
          disabled={pin.length < 5}
          onClick={() => {
            if (onComplete) onComplete();
            onNavigate(Screen.PaymentConfirmation);
          }}
        >
          Confirm Payment
        </Button>
      </main>

      {/* Biometric Dialog Mockup */}
      {showBiometric && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] flex items-end animate-in fade-in duration-300">
           <div className="w-full bg-white rounded-t-[40px] p-10 flex flex-col items-center gap-6 animate-in slide-in-from-bottom duration-500">
              <div className="w-16 h-1 bg-surface-container-highest rounded-full mb-2" />
              <div className="w-24 h-24 rounded-full bg-primary/5 flex items-center justify-center text-primary relative">
                <Fingerprint size={56} />
                <div className="absolute inset-0 rounded-full border-4 border-primary/20 animate-pulse" />
              </div>
              <div className="text-center space-y-2">
                 <h3 className="text-xl font-bold">Biometric Authentication</h3>
                 <p className="text-sm text-secondary font-medium">Verify your identity using fingerprint to pay</p>
              </div>
              <div className="flex w-full gap-4 pt-4">
                 <Button variant="secondary" className="flex-1" onClick={() => setShowBiometric(false)}>Cancel</Button>
                 <Button variant="primary" className="flex-1" onClick={() => onNavigate(Screen.PaymentConfirmation)}>Try Again</Button>
              </div>
           </div>
        </div>
      )}
    </div>
  );
}

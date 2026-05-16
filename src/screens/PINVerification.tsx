import { useState, useEffect } from 'react';
import { Header } from '../components/layout/Header';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { ShieldCheck, HelpCircle, Delete, ArrowLeft } from 'lucide-react';
import { Screen } from '../App';

interface PINVerificationProps {
  onNavigate: (screen: Screen) => void;
  onBack: () => void;
}

export function PINVerification({ onNavigate, onBack }: PINVerificationProps) {
  const [pin, setPin] = useState('');
  const [error, setError] = useState(false);

  const handlePress = (num: string) => {
    if (pin.length < 5) {
      setPin(prev => prev + num);
      setError(false);
    }
  };

  const handleDelete = () => {
    setPin(prev => prev.slice(0, -1));
    setError(false);
  };

  useEffect(() => {
    if (pin.length === 5) {
      // Auto submit or wait for button
      // For this prototype, we just wait for the button click
    }
  }, [pin]);

  return (
    <div className="flex flex-col min-h-screen bg-surface">
      <header className="flex items-center justify-between px-4 h-14 bg-white border-b border-surface-container shadow-sm">
        <button onClick={onBack} className="p-2 -ml-2 rounded-full hover:bg-surface-container transition-colors text-on-surface"><ArrowLeft size={20} /></button>
        <span className="font-bold text-base text-on-surface">Enter PIN</span>
        <button className="p-2 -mr-2 rounded-full hover:bg-surface-container transition-colors text-secondary"><HelpCircle size={20} /></button>
      </header>

      <main className="flex-1 flex flex-col items-center p-4 pt-8">
        <div className="flex flex-col items-center text-center space-y-4 mb-8">
           <div className="relative">
              <div className="w-14 h-14 rounded-full bg-primary/5 flex items-center justify-center text-primary">
                <ShieldCheck size={32} />
              </div>
           </div>
           <div>
             <h2 className="text-lg font-bold">Security Verification</h2>
             <p className="text-xs text-secondary mt-1">Enter your 5-digit bKash PIN to pay</p>
           </div>
        </div>

        {/* PIN Indicators */}
        <div className="flex gap-4 justify-center py-6">
          {[...Array(5)].map((_, i) => (
            <div 
              key={i} 
              className={`w-3.5 h-3.5 rounded-full border-2 transition-all duration-300 ${pin.length > i ? 'bg-primary border-primary scale-110 shadow-lg shadow-primary/20' : 'bg-transparent border-surface-container-highest'}`} 
            />
          ))}
        </div>

        {error && (
          <p className="text-error font-bold text-xs bg-error/5 px-4 py-2 rounded-full mb-4 animate-shake border border-error/10">Incorrect PIN. Please try again.</p>
        )}

        {/* Keypad */}
        <div className="grid grid-cols-3 gap-y-3 gap-x-10 w-full max-w-[260px] mt-auto pb-8">
          {['1', '2', '3', '4', '5', '6', '7', '8', '9', '', '0', 'delete'].map((k, i) => (
            <button 
              key={i} 
              className={`flex items-center justify-center h-14 w-14 rounded-full text-xl font-bold text-on-surface transition-all active:scale-95 active:bg-surface-container select-none ${k === '' ? 'pointer-events-none' : ''}`}
              onClick={() => k === 'delete' ? handleDelete() : (k === '' ? null : handlePress(k))}
            >
              {k === 'delete' ? <Delete size={20} className="text-secondary" /> : k}
            </button>
          ))}
        </div>

        <div className="w-full pb-8">
          <Button 
            variant="primary"
            className="w-full h-12 rounded-xl shadow-xl shadow-primary/20 flex items-center justify-center gap-2 disabled:opacity-50 transition-all font-black"
            disabled={pin.length < 5}
            onClick={() => onNavigate(Screen.SettlementSuccessful)}
          >
            Confirm Payment <Check size={20} strokeWidth={4} />
          </Button>
        </div>
      </main>

      {/* Internal helper style for shake animaion */}
      <style>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-5px); }
          75% { transform: translateX(5px); }
        }
        .animate-shake { animation: shake 0.2s ease-in-out infinite; }
      `}</style>
    </div>
  );
}

import { Check } from 'lucide-react';

import { Header } from '../components/layout/Header';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Clock, User, X } from 'lucide-react';
import { Screen } from '../App';

interface SettlementRequestSentProps {
  onNavigate: (screen: Screen) => void;
}

export function SettlementRequestSent({ onNavigate }: SettlementRequestSentProps) {
  return (
    <div className="flex flex-col min-h-screen bg-surface">
      <main className="flex-1 flex flex-col p-4">
        <div className="flex-1 flex flex-col items-center justify-center text-center space-y-4">
          <div className="w-24 h-24 rounded-full bg-primary-fixed-dim/20 flex items-center justify-center mb-4 relative">
             <div className="absolute inset-0 rounded-full bg-primary-fixed-dim opacity-20 animate-pulse" />
             <Clock size={48} className="text-primary" />
          </div>
          
          <h1 className="text-3xl font-bold">Settlement request sent</h1>
          <p className="text-secondary max-w-[200px]">Waiting for Fahim's approval</p>

          <Card className="w-full max-w-sm mt-8 p-0 overflow-hidden divide-y divide-surface-container">
            <div className="p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-surface-container-high flex items-center justify-center">
                  <User size={20} className="text-secondary" />
                </div>
                <div className="text-left">
                  <p className="font-bold text-sm">Fahim Rahman</p>
                  <p className="text-xs text-secondary">01712-345678</p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-bold text-sm">৳ 1,250</p>
                <div className="flex items-center gap-1 justify-end mt-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                  <span className="text-[10px] font-bold text-secondary uppercase">Pending</span>
                </div>
              </div>
            </div>
            
            <div className="p-4 space-y-2">
              <div className="flex justify-between text-xs">
                <span className="text-secondary">Reference</span>
                <span className="font-bold">Dinner split</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-secondary">Time</span>
                <span className="font-bold">Today, 08:45 PM</span>
              </div>
            </div>
          </Card>
        </div>

        <div className="flex justify-center pb-12 pt-6">
          <Button 
            variant="primary" 
            className="w-48 h-12 shadow-lg shadow-primary/20" 
            onClick={() => onNavigate(Screen.Home)}
          >
            Back to Home
          </Button>
        </div>
      </main>
    </div>
  );
}

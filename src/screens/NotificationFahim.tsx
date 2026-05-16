import { Header } from '../components/layout/Header';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Utensils, CheckCircle, Clock, ArrowLeft } from 'lucide-react';
import { Screen } from '../App';

interface NotificationFahimProps {
  onNavigate: (screen: Screen) => void;
  onBack: () => void;
}

export function NotificationFahim({ onNavigate, onBack }: NotificationFahimProps) {
  return (
    <div className="flex flex-col min-h-screen bg-surface-container-low">
      <Header 
        title="Sharepay" 
        onBack={onBack}
        variant="primary"
      />

      <main className="flex-1 space-y-6 pt-4">
        <div className="px-4">
          <h2 className="text-sm font-bold text-secondary uppercase tracking-wider">New Requests</h2>
        </div>

        <Card className="mx-4 p-4 relative overflow-hidden flex flex-col gap-4 border border-outline-variant/20 shadow-lg">
          <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-primary" />
          
          <div className="flex items-start gap-4">
            <div className="relative">
              <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-outline-variant/40">
                <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuDj3TyHcj3KMCwlb3v2GzZbUQFGg3vga3Cxq43_xnElX7Nfj-Oi5xVxwxS2tP5o7xWm89zlcxj7JuENGRl2jlKqBVHaeikDZX69fdAuMmmaffPBswogT8buTK1RLoal2mlJVBtwLjUTFSImHpZ9IQNJyZH0PdoKfq9-Q8Dm1TSK4pXRJaXNqMmSNUeNEE64JR5h5Td9lWT204x609tHjplhD6t3yhhKtEaXdrJkl0XIX7_8Hv6n-VF2oqDm3OG2Kk0735PEyM2WX_MU" alt="Ragib" className="w-full h-full object-cover" />
              </div>
              <div className="absolute -top-1 -right-1 w-4 h-4 bg-primary border-2 border-white rounded-full transition-transform" />
            </div>
            
            <div className="flex-1">
               <div className="flex justify-between baseline">
                <h3 className="font-bold text-lg leading-tight">Ragib</h3>
                <span className="text-[10px] font-black text-primary uppercase">Just now</span>
              </div>
              <p className="text-sm text-secondary">Ragib wants to settle pending shares</p>
            </div>
          </div>

          <div className="bg-surface-container-low rounded-xl p-3 flex justify-between items-center border border-surface-container-highest">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                <Utensils size={18} />
              </div>
              <span className="text-xs font-medium">Dinner at Star Kabab</span>
            </div>
            <span className="text-lg font-bold text-primary">৳ 450</span>
          </div>

          <div className="flex gap-3 mt-1">
            <Button variant="secondary" className="flex-1 h-11" onClick={onBack}>Ignore</Button>
            <Button variant="primary" className="flex-1 h-11 shadow-primary/20" onClick={() => onNavigate(Screen.ReviewRequestFahim)}>Review</Button>
          </div>
        </Card>

        <div className="px-4">
          <h2 className="text-sm font-bold text-secondary uppercase tracking-wider">Earlier</h2>
        </div>

        <Card className="mx-4 p-4 opacity-80 border-none shadow-sm">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center text-secondary">
              <CheckCircle size={20} fill="currentColor" className="text-white" />
            </div>
            <div className="flex-1">
              <div className="flex justify-between items-center">
                <h4 className="font-bold text-sm">Payment Successful</h4>
                <span className="text-[10px] text-secondary">Yesterday</span>
              </div>
              <p className="text-xs text-secondary">You settled your share of ৳ 200 with Nabeel.</p>
            </div>
          </div>
        </Card>
      </main>
    </div>
  );
}

import { Header } from '../components/layout/Header';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Info, Smartphone, Check, Clock, ChevronRight, Share2, Utensils, Receipt, ArrowLeft } from 'lucide-react';
import { Screen } from '../App';

interface SettlementDetailsProps {
  onNavigate: (screen: Screen) => void;
  onBack: () => void;
}

export function SettlementDetails({ onNavigate, onBack }: SettlementDetailsProps) {
  return (
    <div className="flex flex-col min-h-screen bg-surface">
      <header className="bg-primary h-40 relative overflow-hidden flex flex-col p-4 text-white">
        <div className="absolute top-0 right-0 translate-x-1/4 -translate-y-1/4 w-60 h-60 bg-white/10 rounded-full blur-3xl" />
        
        <div className="flex items-center justify-between relative z-10">
           <button onClick={onBack} className="p-2 -ml-2 rounded-full hover:bg-white/10 transition-colors"><ArrowLeft size={20} /></button>
           <span className="text-[10px] font-black uppercase tracking-widest opacity-80">Transaction Details</span>
           <button className="p-2 -mr-2 rounded-full hover:bg-white/10 transition-colors"><Info size={20} /></button>
        </div>

        <div className="mt-4 flex flex-col items-center text-center relative z-10 space-y-1">
           <h2 className="text-3xl font-black tracking-tight">৳ 200.00</h2>
           <div className="flex items-center gap-1.5 bg-white/20 px-3 py-1 rounded-full text-[9px] font-bold uppercase tracking-widest backdrop-blur-md">
             <div className="w-1.5 h-1.5 rounded-full bg-green-400" />
             <span>Settle Successful</span>
           </div>
        </div>
      </header>

      <main className="flex-1 p-4 -mt-6 space-y-4 pb-10">
        <Card className="shadow-xl bg-white border-none p-0 overflow-hidden flex flex-col divide-y divide-surface-container relative z-20">
           <div className="p-4 flex items-center gap-4">
              <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-surface-container-high shadow-sm">
                <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuD89TyHcj3KMCwlb3v2GzZbUQFGg3vga3Cxq43_xnElX7Nfj-Oi5xVxwxS2tP5o7xWm89zlcxj7JuENGRl2jlKqBVHaeikDZX69fdAuMmmaffPBswogT8buTK1RLoal2mlJVBtwLjUTFSImHpZ9IQNJyZH0PdoKfq9-Q8Dm1TSK4pXRJaXNqMmSNUeNEE64JR5h5Td9lWT204x609tHjplhD6t3yhhKtEaXdrJkl0XIX7_8Hv6n-VF2oqDm3OG2Kk0735PEyM2WX_MU" alt="Fahim" className="w-full h-full object-cover" />
              </div>
              <div className="flex-1">
                <h3 className="font-black text-base">Fahim Rahman</h3>
                <p className="text-[9px] font-bold text-secondary uppercase tracking-widest">Suhrawardy Hall, BUET</p>
              </div>
              <button className="w-9 h-9 rounded-full bg-primary/5 flex items-center justify-center text-primary active:scale-90 transition-transform">
                <Smartphone size={18} />
              </button>
           </div>

           <div className="p-4 space-y-3">
              <div className="flex justify-between items-center text-xs font-bold">
                 <span className="text-secondary opacity-60">Activity</span>
                 <span className="text-on-surface">Mutual Settlement</span>
              </div>
              <div className="flex justify-between items-center text-xs font-bold">
                 <span className="text-secondary opacity-60">Payment Mode</span>
                 <div className="flex items-center gap-2">
                    <div className="w-5 h-5 rounded-full bg-primary-fixed text-primary flex items-center justify-center"><Check size={10} /></div>
                    <span className="text-on-surface">bKash Wallet</span>
                 </div>
              </div>
           </div>

            <div className="p-4 space-y-3">
              <div className="flex justify-between items-center text-[10px] font-bold text-secondary uppercase tracking-[0.15em]">
                 <span>Shares Consolidated</span>
                 <span>Subtotal</span>
              </div>
              
              <div className="space-y-2">
                 <div className="flex justify-between items-center text-xs font-bold">
                    <div className="flex items-center gap-3">
                       <div className="w-7 h-7 rounded-lg bg-surface-container flex items-center justify-center text-secondary"><Utensils size={14} /></div>
                       <span className="text-on-surface/80">Dinner Split</span>
                    </div>
                    <span className="text-on-surface">৳ 300.00</span>
                 </div>
                 <div className="flex justify-between items-center text-xs font-bold">
                    <div className="flex items-center gap-3">
                       <div className="w-7 h-7 rounded-lg bg-surface-container flex items-center justify-center text-secondary"><Receipt size={14} fill="currentColor" /></div>
                       <span className="text-on-surface/80">Internet Bill</span>
                    </div>
                    <span className="text-primary font-black">- ৳ 100.00</span>
                 </div>
              </div>
           </div>
        </Card>

        <section className="space-y-3">
           <h3 className="text-[10px] font-black text-secondary tracking-widest uppercase px-1">Proof of Transaction</h3>
           <Card className="flex items-center justify-between p-4 border border-surface-container-high bg-white/50 backdrop-blur-md shadow-sm">
              <div className="flex items-center gap-3">
                 <div className="w-10 h-10 rounded-full bg-primary/5 flex items-center justify-center text-primary">
                    <Clock size={20} />
                 </div>
                 <div className="flex flex-col">
                    <p className="text-[10px] font-black text-secondary uppercase tracking-tight">Timestamp</p>
                    <p className="text-sm font-bold">24 Oct, 2023 • 10:42 AM</p>
                 </div>
              </div>
              <ChevronRight size={20} className="text-secondary opacity-30" />
           </Card>
        </section>

        <div className="flex w-full gap-3 pt-4 pb-10">
           <Button variant="secondary" className="flex-1 shadow-sm h-12 rounded-2xl bg-white border border-surface-container-high">
              Report Issue
           </Button>
           <Button variant="primary" className="flex-1 shadow-xl shadow-primary/20 h-12 rounded-2xl flex items-center justify-center gap-2">
              Share <Share2 size={16} />
           </Button>
        </div>
      </main>
    </div>
  );
}

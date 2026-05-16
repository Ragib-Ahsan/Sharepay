import { Header } from '../components/layout/Header';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { RefreshCw as Sync, Wallet, Phone, FileText, Smartphone, Receipt, Trash2, ArrowDown, Utensils, ShoppingBag, Users } from 'lucide-react';
import { Screen } from '../App';

interface HomeSettlementProps {
  onNavigate: (screen: Screen) => void;
}

export function HomeSettlement({ onNavigate }: HomeSettlementProps) {
  return (
    <div className="flex flex-col min-h-screen bg-surface">
      <Header title="Sharepay" variant="primary" onBack={() => onNavigate(Screen.Home)} />
      
      <main className="p-4 space-y-4 pb-24">
        {/* Available Balance */}
        <Card className="p-4 space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-xs font-medium text-secondary">Available Balance</span>
            <button className="bg-primary-fixed text-primary px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-tight active:scale-95">Tap for Balance</button>
          </div>
          <div className="flex justify-between items-center">
            <h2 className="text-3xl font-black tracking-tight">৳ ***.**</h2>
            <div className="w-10 h-10 rounded-full bg-primary/5 flex items-center justify-center text-primary border border-primary/10">
              <Wallet size={20} />
            </div>
          </div>
        </Card>

        {/* Settlement High Impact Card */}
        <section className="bg-gradient-to-br from-primary-container to-primary rounded-[22px] p-[1px] shadow-lg">
          <div className="bg-white rounded-[21px] p-4 flex flex-col gap-4">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-white shadow-md">
                    <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuCBzaGdfEfSTFhvb_RpCmKEIk41TRDcStAGetkBVnmdH2AvvT10dbaGu6zpukxH6-AU-uNsLSiMVGmQNKxYVaXM3NSSJqZqQp8WZjF1x9Iuqf-QREorTCcAIzdZiC8PFKrkj6BKn2JKo081UCq5MwgL8zzHybm50XR5ym0evJPDIMtlOILKonTFYwpjY26vUSwHgLbJ_zHZw8xaH_HwSvH-C9VB-TTHnxReq5X1AfHUEwyGuKQrY3nhGUS4INtb4Niw4rr-62VT0vuh" alt="Fahim" className="w-full h-full object-cover" />
                  </div>
                  <div className="absolute -bottom-1 -right-1 bg-white rounded-full p-1 shadow-sm">
                    <Sync size={10} className="text-primary" />
                  </div>
                </div>
                <div>
                  <h3 className="font-bold text-lg">Fahim</h3>
                  <span className="inline-flex px-1.5 py-0.5 rounded text-[8px] font-black uppercase bg-primary-fixed text-primary border border-outline-variant/30">Settlement available</span>
                </div>
              </div>
            </div>

            <div className="space-y-3 h-full flex flex-col">
              <p className="text-sm text-secondary">
                You pay <strong className="text-on-surface">৳200</strong> instead of <del className="opacity-50">৳500</del>
              </p>
              <div className="bg-surface-container-low px-3 py-1.5 rounded-lg flex items-center gap-2 w-fit">
                <Users size={14} className="text-secondary opacity-60" />
                <span className="text-[10px] font-bold text-secondary">3 pending shares involved</span>
              </div>
            </div>

            <Button variant="primary" className="w-full h-11 text-sm shadow-xl shadow-primary/20" onClick={() => onNavigate(Screen.SettlementDetails)}>
              Review Settlement
            </Button>
          </div>
        </section>

        {/* Services */}
        <Card className="p-4 border-none shadow-sm">
          <div className="grid grid-cols-4 gap-2 text-center">
            {[
              { label: 'Send Money', icon: Smartphone },
              { label: 'Mobile Recharge', icon: Phone, badge: true },
              { label: 'Pay Bill', icon: Receipt },
              { label: 'Add Money', icon: Wallet },
            ].map((s, i) => (
              <button key={i} className="flex flex-col items-center gap-2 group active:scale-95 transition-transform">
                <div className="w-12 h-12 rounded-full bg-surface-container flex items-center justify-center group-hover:bg-primary/5 relative">
                  <s.icon size={22} className="text-secondary group-hover:text-primary" />
                  {s.badge && <span className="absolute top-0 right-0 w-2 h-2 bg-primary rounded-full border border-white" />}
                </div>
                <span className="text-[9px] font-bold text-secondary leading-tight">{s.label}</span>
              </button>
            ))}
          </div>
        </Card>

        {/* Recent Activity */}
        <section className="space-y-3">
          <h2 className="font-bold text-lg px-px">Recent Activity</h2>
          <Card className="p-0 overflow-hidden divide-y divide-surface-container shadow-sm border-none">
            <div className="flex items-center p-4 gap-4">
              <div className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center text-secondary">
                <ShoppingBag size={18} />
              </div>
              <div className="flex-1">
                <p className="text-sm font-bold">Daraz Bangladesh</p>
                <p className="text-xs text-secondary">Today, 10:45 AM</p>
              </div>
              <span className="text-sm font-black">- ৳1,250.00</span>
            </div>
            
            <div className="flex items-center p-4 gap-4">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                <ArrowDown size={18} />
              </div>
              <div className="flex-1">
                <p className="text-sm font-bold">Received Money</p>
                <p className="text-xs text-secondary">Yesterday, 06:30 PM</p>
              </div>
              <span className="text-sm font-black text-primary">+ ৳500.00</span>
            </div>

            <div className="flex items-center p-4 gap-4">
              <div className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center text-secondary">
                <Utensils size={18} />
              </div>
              <div className="flex-1">
                <p className="text-sm font-bold">Kacchi Bhai</p>
                <p className="text-xs text-secondary">24 Oct, 02:15 PM</p>
              </div>
              <span className="text-sm font-black">- ৳850.00</span>
            </div>
          </Card>
        </section>
      </main>
    </div>
  );
}

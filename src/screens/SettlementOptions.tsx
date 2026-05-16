import { Header } from '../components/layout/Header';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Bell, ChevronRight, RefreshCw as Sync } from 'lucide-react';
import { Screen } from '../App';

interface SettlementOptionsProps {
  onNavigate: (screen: Screen) => void;
  onBack: () => void;
}

export function SettlementOptions({ onNavigate, onBack }: SettlementOptionsProps) {
  const users = [
    { 
      name: "Fahim Rahman", 
      bills: 3, 
      amount: 200, 
      avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuDRXJPt6I-UubigjeERRbGkmLypKENqQSN8YMZ9kKZ3GzhMQGUMY4w5S5Im9dF_tLNyMAJaEg_XhrF998_FNnpxPlE7y_i1ZLqY5yPtjosX_L1kuAvXBvKDGycH-0EYbN50-vdn1mKvkrX6vW-nrUhIlag11EyjaJgTAp3ScNBYlf6-efglZsGl76El9WujbGO5g_rcLnfDJGNkNQkMGgerZCV0FOROvUZTjoAzkctdLiTPookSRzIcSf0cmM28-rBwj2ZcqVvoQTT-"
    },
    { 
      name: "Sadia Islam", 
      bills: 2, 
      amount: 850, 
      avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuACccvx7TUjf0-w5m9AV3pRFqf30iirbsdFggXkbO9IUmkvsB6d4aXNbCziMDaQrgdhK3z0lmvC_JO30ERG9Hpc_5C8PgcgOCA5FmI9rmMpfnpE1TMd_8ejlE5Ll4kMSBhziovh7o3L_Ol8LPv_ep1saIP_y90uWrqaobJbcGIO4zYT3MSWcci2A9qAm5IJWN5BmBYsAqqzt94clcAjwNeysl5eWc_kx8hxP74RsgfZtrNuBfdS_apiLamjoUpt3AwLW_5u0Pk9FapV"
    },
    { 
      name: "Rahim Ahmed", 
      bills: 5, 
      amount: 1250, 
      avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuDPELGxhk0k9UfcmPeu5DiJBj0Jg_X07bU4O0WOnktkvmnM6mWTlBGbynSdHs2p-9P_jmYgNFKnkWE9a7ifr_Zp7n8xv-mNJ_vsIAV59atc_e_T8hoJk9n6LT50G_QkM9Ods66ACv3pe5iJSXPbYohWH3hlwrp3988kocjozrR0h2kOR4pgYntQod1xlW09e4JXn-1xckCQ4UM5UVeeshLQ5c8ondb4IJexZtfH61kDw-xZ9GUdD38p-sDh6XBvZOL6qVQa8RFZJDHn"
    },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-surface">
      <Header title="Sharepay" variant="primary" onBack={onBack} />
      
      <main className="p-4 space-y-6">
        <div>
          <h2 className="text-2xl font-bold">Settlements</h2>
          <p className="text-sm text-secondary mt-1">Manage and clear your shared expenses</p>
        </div>

        {/* New Request Notification */}
        <Card 
          className="flex items-center gap-4 border border-outline-variant/30"
          onClick={() => onNavigate(Screen.NotificationFahim)}
        >
          <div className="w-12 h-12 rounded-full bg-primary-fixed flex items-center justify-center shrink-0">
            <Bell size={24} className="text-primary fill-primary" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-1.5">
              <h3 className="font-bold truncate">1 New Request from Fahim</h3>
              <span className="w-2 h-2 rounded-full bg-primary shrink-0" />
            </div>
            <p className="text-sm text-secondary truncate">Tap to review</p>
          </div>
          <ChevronRight size={20} className="text-secondary" />
        </Card>

        {/* Available for Settlement */}
        <section className="space-y-3">
          <h3 className="font-bold px-1">Available for Settlement</h3>
          <Card className="p-0 overflow-hidden divide-y divide-surface-container">
            {users.map((user, idx) => (
              <div 
                key={idx} 
                className="flex items-center justify-between p-4 hover:bg-surface-container-low cursor-pointer transition-colors"
                onClick={() => onNavigate(Screen.SettlementSummary)}
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full overflow-hidden bg-surface-container shrink-0">
                    <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex flex-col">
                    <span className="font-bold">{user.name}</span>
                    <span className="text-xs text-secondary">{user.bills} shared bills</span>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold text-primary">৳{user.amount}</p>
                  <span className="inline-block px-2 py-0.5 rounded-full bg-primary-fixed text-primary-container text-[10px] font-bold mt-1 uppercase">Settle</span>
                </div>
              </div>
            ))}
          </Card>
        </section>
      </main>
    </div>
  );
}

import { Header } from '../components/layout/Header';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Users, PlusCircle, UserPlus, ArrowUp, ArrowDown, Handshake, SquareArrowOutUpRight as Outbox, Banknote as Payments, ReceiptText } from 'lucide-react';
import { Screen, Activity } from '../App';

interface HomeProps {
  onNavigate: (screen: Screen) => void;
  activities: Activity[];
  pendingBalance: number;
  receivingBalance: number;
  pendingCount: number;
  receivingCount: number;
}

export function Home({ 
  onNavigate, 
  activities, 
  pendingBalance, 
  receivingBalance, 
  pendingCount, 
  receivingCount 
}: HomeProps) {
  const getIcon = (type: Activity['type']) => {
    switch (type) {
      case 'request': return <Outbox size={20} />;
      case 'settlement': return <Payments size={20} fill="currentColor" />;
      case 'received': return <ReceiptText size={20} />;
      default: return <Outbox size={20} />;
    }
  };

  const getIconBg = (type: Activity['type']) => {
    switch (type) {
      case 'request': return 'bg-secondary-container text-on-secondary-container';
      case 'settlement': return 'bg-primary/5 text-primary';
      case 'received': return 'bg-secondary-container text-on-secondary-container';
      default: return 'bg-secondary-container text-on-secondary-container';
    }
  };

  return (
    <div className="flex flex-col min-h-screen pb-6">
      <Header 
        title="Sharepay" 
        centerTitle={true}
        showBKashLogo={true}
        onNotification={() => {}}
        showNotification={true}
      />

      <main className="p-4 space-y-4">
        {/* Summary Bento Grid */}
        <div className="grid grid-cols-2 gap-4">
          <Card 
            className="border-l-4 border-primary" 
            onClick={() => onNavigate(Screen.PendingPayments)}
          >
            <span className="text-[10px] font-medium text-secondary block mb-1">To Pay</span>
            <span className="text-lg font-bold text-primary">৳{pendingBalance.toLocaleString()}</span>
            <div className="mt-2 flex items-center text-primary text-[9px] font-bold">
              <ArrowUp size={12} className="mr-1" />
              <span>{pendingCount} people owe you</span>
            </div>
          </Card>

          <Card 
            className="border-l-4 border-outline" 
            onClick={() => onNavigate(Screen.YoullReceiveRefined)}
          >
            <span className="text-[10px] font-medium text-secondary block mb-1">You’ll Receive</span>
            <span className="text-lg font-bold">৳{receivingBalance.toLocaleString()}</span>
            <div className="mt-2 flex items-center text-secondary text-[9px] font-bold">
              <ArrowDown size={12} className="mr-1" />
              <span>{receivingCount} people will pay you</span>
            </div>
          </Card>
        </div>

        {/* Settlement Opportunity */}
        <Card 
          className="bg-primary-container/10 border-2 border-primary-container/30 relative overflow-hidden"
        >
          <div className="flex items-center gap-4 mb-3">
            <div className="w-10 h-10 rounded-full bg-primary-container flex items-center justify-center text-on-primary-container shrink-0">
              <Handshake size={20} fill="currentColor" />
            </div>
            <div className="flex-1">
              <h3 className="font-bold text-sm">Settle Mutual Splits</h3>
              <p className="text-xs text-secondary leading-tight">You and Fahim can settle ৳250 now</p>
            </div>
          </div>
          <Button 
            variant="primary" 
            className="w-full h-9 text-xs"
            onClick={() => onNavigate(Screen.SettlementOptions)}
          >
            Settle Now
          </Button>
        </Card>

        {/* Primary Action Cluster */}
        <div className="grid grid-cols-2 gap-4">
          <Button 
            variant="secondary" 
            className="h-16 text-sm flex-col py-2"
            onClick={() => onNavigate(Screen.CreateSplitStep1)}
          >
            <PlusCircle size={20} className="text-primary" />
            Request Share
          </Button>
          <Button 
            variant="secondary" 
            className="h-16 text-sm flex-col py-2"
            onClick={() => onNavigate(Screen.GroupsPage)}
          >
            <Users size={20} className="text-primary" />
            View Groups
          </Button>
        </div>

        {/* Recent Activity */}
        <section className="space-y-2">
          <div className="flex items-center justify-between">
            <h2 className="font-bold text-base">Recent Activity</h2>
            <button className="text-primary text-xs font-semibold" onClick={() => onNavigate(Screen.ActivityPage)}>View All</button>
          </div>
          
          <Card className="p-0 overflow-hidden divide-y divide-surface-container">
            {activities.slice(0, 3).map((activity) => (
              <div key={activity.id} className="flex items-center p-4 gap-4">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${getIconBg(activity.type)}`}>
                  {getIcon(activity.type)}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm truncate">
                    {activity.type === 'request' ? 'Requested' : activity.type === 'settlement' ? 'Settled with' : 'Received from'}{' '}
                    <span className="font-bold">{activity.subject}</span>
                  </p>
                  <p className="text-xs text-secondary mt-1">{activity.date} • {activity.category}</p>
                </div>
                <div className="text-right shrink-0">
                  <p className={`font-bold ${activity.isPositive ? 'text-primary' : 'text-secondary'}`}>
                    {activity.isPositive ? '+' : '-'}৳{activity.amount}
                  </p>
                  <span className={`inline-block px-1.5 py-0.5 rounded-full text-[8px] font-bold uppercase tracking-wider mt-1 ${
                    activity.status === 'Pending' ? 'bg-primary/10 text-primary' : 'bg-green-100 text-green-800'
                  }`}>
                    {activity.status}
                  </span>
                </div>
              </div>
            ))}
          </Card>
        </section>
      </main>
    </div>
  );
}

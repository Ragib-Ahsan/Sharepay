import { Header } from '../components/layout/Header';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Screen, PayablePayment } from '../App';

interface PendingPaymentsProps {
  onNavigate: (screen: Screen) => void;
  onBack: () => void;
  payments: PayablePayment[];
  onPay: (id: string) => void;
}

export function PendingPayments({ onNavigate, onBack, payments, onPay }: PendingPaymentsProps) {
  return (
    <div className="flex flex-col min-h-screen bg-surface">
      <Header 
        title="Pending Payments" 
        variant="surface" 
        onBack={onBack}
        onInfo={() => {}} // Using as Help icon placeholder
      />
      
      <main className="p-4 space-y-4">
        {/* Outstanding Summary */}
        <section className="bg-primary rounded-2xl p-5 shadow-lg text-on-primary flex flex-col gap-1 relative overflow-hidden">
          <div className="absolute -top-10 -right-10 w-32 h-32 bg-white/10 rounded-full blur-2xl" />
          <p className="text-xs font-medium opacity-80 uppercase tracking-wider">Total Outstanding</p>
          <h2 className="text-2xl font-bold flex items-baseline gap-1">
            <span className="text-lg font-medium">৳</span> {payments.reduce((acc, curr) => acc + curr.amount, 0).toLocaleString()}
          </h2>
          <p className="text-[10px] opacity-70 mt-1">Across {payments.length} requests</p>
        </section>

        <div className="flex items-center justify-between pt-2">
          <h3 className="font-bold">Payment Requests</h3>
        </div>

        {/* Requests List */}
        <div className="space-y-4 pb-8">
          {payments.length === 0 ? (
            <div className="text-center py-12 text-secondary">
              <p>No pending payments!</p>
            </div>
          ) : (
            payments.map((req) => (
              <Card key={req.id} className="space-y-4 border border-surface-container-high">
                <div className="flex justify-between items-start">
                  <div className="flex items-center gap-3">
                    {req.avatar ? (
                      <div className="w-12 h-12 rounded-full overflow-hidden shrink-0 border border-surface-container-high">
                        <img src={req.avatar} alt={req.name} className="w-full h-full object-cover" />
                      </div>
                    ) : (
                      <div className="w-12 h-12 rounded-full bg-surface-container-high flex items-center justify-center text-primary font-bold border border-surface-container-high italic">
                        {req.name.split(' ').map(n => n[0]).join('')}
                      </div>
                    )}
                    <div className="flex flex-col">
                      <span className="font-bold text-sm">{req.name}</span>
                      <span className="text-[10px] text-secondary truncate max-w-[150px]">{req.title}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-base font-bold">৳ {req.amount.toLocaleString()}</p>
                    <span className="text-[9px] text-secondary mt-1 block">Due: {req.due}</span>
                  </div>
                </div>

                <div className="h-px bg-surface-container-high w-full" />

                <div className="flex gap-3">
                  <Button 
                    variant="secondary" 
                    className="flex-1" 
                    onClick={() => onNavigate(Screen.SettlementSummary)}
                  >
                    Settle
                  </Button>
                  <Button 
                    variant="primary" 
                    className="flex-1"
                    onClick={() => onPay(req.id)}
                  >
                    Pay
                  </Button>
                </div>
              </Card>
            ))
          )}
        </div>
      </main>
    </div>
  );
}

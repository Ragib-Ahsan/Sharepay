import { Header } from '../components/layout/Header';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Edit2, HelpCircle, Info, ArrowLeft, ArrowRight, User } from 'lucide-react';
import { Screen } from '../App';

interface SplitBreakdownProps {
  onNavigate: (screen: Screen) => void;
  onBack: () => void;
}

export function SplitBreakdown({ onNavigate, onBack }: SplitBreakdownProps) {
  const participants = [
    { name: 'Me', detail: 'Paid ৳ 750', amount: '250', avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBnmPqC8tl0Ots8igrcYIqzfa666PkMMavRukL0tonJXfGuV_n7kAJswx4YdxHR68stmGfbWAVJv8zYj0rKxp7Uqp2XVebtCZb2A0d7U1JYyse-lABnHbctov1gPDDNPTiuFTSpRQH-lF6xIvBUFUMGngy1T1FWpS6up3f7LysdGrhxjEFRCYMjwhfQcuqowvrfTLASiGbELHWuJKeoYrKKkQIGvREZCiypC0mFyxLxW0xSo3-CkcvXeXlpMw9xzh3ZqKDyXcNcABYQ' },
    { name: 'Sara', detail: 'Added from contacts', amount: '250', avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA9kpUEGJ8fPZfF7Sf4vIIBcZpo_5zBRGN1UFqta8cklMBK5vpbHOw1oAF1bMlpqIRTfHHmNR5qCC8tP4zk0kT_O5yXJo1PnwubfgENxqGNiRsuQ3y4BnVqZJvXyL7mXqMLXhWUtfU-u8tm0qgWPwJcGanvWekwMgIGVVRPZ1gmYCAjmC8NKsDQyoPlztA6qH-KmQO0hxoJw109W-FbWwNH5LcgUXeh0cqJinGm9TXqe8DhBaikaIP-8VU102_04iUSwX4bAzvwMIid' },
    { name: 'Fahim', detail: 'Added from contacts', amount: '250', avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB6KCDVZoY3FOO0kZAJSfPZjUx_xF6XNz4z6Ggmtks41RUOWrCWuxzwLZbq6wVzLMCfXRlGBbw0dh2Ftgz4HtXxFqVVIaJOsCHGLUZncPAaiEXJqsFAjA4jT0sbm5tPJ-xWNJfV4pxh0cANSmVGtDfvq50Fe8q-hLGv-Hs3C9LuN5w0AH3tDK0KTSL4i-IU7k05_U893YccQNNKMDiLXryMdwx4wt6OBoC8vSdldBO3Ab78ULvfWSLKgGw-4AcO7vvwvPq7MOmgst7H' },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-surface">
      <Header 
        title="Split Breakdown" 
        variant="primary" 
        onBack={onBack}
        onInfo={() => {}}
      />

      <main className="p-4 space-y-4 pb-32">
        <Card className="flex items-center justify-between shadow-md border-none p-4">
          <div className="space-y-0.5">
            <p className="text-[9px] font-black text-secondary uppercase tracking-[0.2em]">Paid By</p>
            <div className="flex items-center gap-2 pt-1">
              <div className="w-7 h-7 rounded-full overflow-hidden border-2 border-surface-container-highest shadow-sm">
                <img src={participants[0].avatar} alt="Me" className="w-full h-full object-cover" />
              </div>
              <span className="font-bold text-xs">Me</span>
            </div>
          </div>
          <div className="text-right">
             <p className="text-[9px] font-black text-secondary uppercase tracking-[0.2em] mb-0.5">Total</p>
             <h2 className="text-xl font-black text-primary tracking-tight">৳ 750</h2>
          </div>
        </Card>

        <section className="space-y-2">
          <div className="flex justify-between items-end px-1">
             <h3 className="font-bold text-base">Participants</h3>
             <button className="text-[9px] font-black text-primary tracking-widest uppercase mb-1 underline underline-offset-4 decoration-primary/30">Select All</button>
          </div>

          <div className="space-y-2">
            {participants.map((p, i) => (
              <Card key={i} className="flex flex-col gap-3 p-3 shadow-sm border border-surface-container-high">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full overflow-hidden border border-surface-container-high shadow-sm">
                      <img src={p.avatar} alt={p.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-bold text-xs">{p.name}</p>
                      <p className="text-[9px] text-secondary font-medium truncate">{p.detail}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-base font-black tracking-tight">৳ {p.amount}</span>
                    <button className="p-1 rounded hover:bg-surface-container transition-colors"><Edit2 size={14} className="text-secondary opacity-60" /></button>
                  </div>
                </div>
                
                <div className="flex gap-2">
                   <button className="flex-1 h-8 rounded-full bg-surface-container-low border border-surface-container-high text-[9px] font-black text-secondary uppercase tracking-widest active:bg-surface-container transition-all">- ৳10</button>
                   <button className="flex-1 h-8 rounded-full bg-surface-container-low border border-surface-container-high text-[9px] font-black text-secondary uppercase tracking-widest active:bg-surface-container transition-all">+ ৳10</button>
                </div>
              </Card>
            ))}
          </div>
        </section>

        <div className="bg-primary/5 rounded-[24px] p-5 border-l-4 border-primary flex items-start gap-4 shadow-sm">
           <Info size={20} className="text-primary mt-0.5 shrink-0" />
           <div className="space-y-1.5">
              <p className="text-[11px] font-bold leading-tight">Sara will pay you <span className="text-primary font-black">৳250</span></p>
              <p className="text-[11px] font-bold leading-tight">Fahim will pay you <span className="text-primary font-black">৳250</span></p>
           </div>
        </div>
      </main>

      <footer className="fixed bottom-0 left-0 right-0 p-4 bg-white/95 backdrop-blur-md border-t border-surface-container-high z-50 flex flex-col gap-2 pb-10">
        <Button variant="primary" className="h-14 rounded-2xl shadow-xl shadow-primary/20" onClick={() => onNavigate(Screen.RequestSentSuccess)}>
           Confirm Split
        </Button>
      </footer>
    </div>
  );
}

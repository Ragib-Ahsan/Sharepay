import { Header } from '../components/layout/Header';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { CheckCircle, ArrowLeft, Info, Utensils, UserPlus, Users, Star } from 'lucide-react';
import { Screen } from '../App';

interface ConfirmGroupCreationProps {
  onNavigate: (screen: Screen) => void;
  onBack: () => void;
}

export function ConfirmGroupCreation({ onNavigate, onBack }: ConfirmGroupCreationProps) {
  const members = [
    { name: 'You', role: 'Admin', avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBVQ1AN0ZScHuzKl5D4iK_e2O2YTb2vXnaXHmFJbEAcG9F1O12tdUD1f3L0EK0tdZJokUyhsA_mdHmjdLhGHVj8greSLq1UJ5cOruCZubcmxNWQsKBFI6lGcEDACIOIS_VCak8MyxGPeTk9Vpd1nYoElim6jSjFCH_2qksYDR3GuYs4LjaUfwz9Mtcw2kcRLWEFCEMz3VAI4zejnRxqiLuRtD052H8pRCxJzAL-AxEw5Uw3rE0Lm0NYHxCAl6OTZU9NV7Aaj2KnUN' },
    { name: 'Rahim U.', role: '+880 1711...', avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA7AFGROmV0uR2qvwoekeSpR7d8RBem5RpwkQASEKdiNyeTDRqtT2HoVqpj7ZqBZfCv6qmPBHnIJiTqyiCiswKfoUfRx0mbra69iAYzmRdQ2rGKg1StrYeKLqPzmQrYDHqz1NFv4_OIZDZqwtJl_Lkn3wwAgqEiewTAWpDnzZ1JfYFXj1ruViP5Zc6GV9lQ97kkLyKePXrQ9MyakvZMcc_RhQ2PfIUR0ErhyD9plRK4gnrbfFI8j8R9ObpGZLJH_eyzrJZDHlVl9g2u' },
    { name: 'Fatema B.', role: '+880 1822...', avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBms__p8UX3xWLkuFgI7NL1Tc89gHI1JNeWWNI5MS5i4_HWsHg7FrizfvJ-Mj76euUOooJYDe8MyP-TuuqRSoGvJAeIRhmEknRUg846thGx43C9iElR4wgD4QjEewNXM5y9GOFqwL3m04glbqw4XcP3l3HkoEYxHrqFzsZqxo9CjewAfZqxL1unnOL2cXKly6rRioUlue2OchU-PEALG4_0LKp0e4XY3USTLF1AfKPLFMAurEmmguPtS0xVJCjO8KWGnu_E_SZlFEgB' },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-surface-container-low">
      <Header 
        title="Review Group" 
        variant="primary" 
        onBack={onBack}
        onInfo={() => {}}
      />

      <main className="flex-1 p-4 space-y-6 pt-6">
        <section className="bg-white rounded-[32px] p-6 shadow-xl flex flex-col items-center text-center gap-6 relative overflow-hidden">
          <div className="absolute -top-10 -right-10 w-32 h-32 bg-primary-fixed/30 rounded-full blur-3xl" />
          
          <div className="w-20 h-20 rounded-full bg-primary-fixed flex items-center justify-center shadow-lg relative z-10">
            <Utensils size={40} className="text-on-primary-fixed" fill="currentColor" />
          </div>

          <div className="space-y-4 relative z-10 flex flex-col items-center">
            <h2 className="text-3xl font-black tracking-tight">Dinner Outing</h2>
            <div className="bg-surface-container-low rounded-full px-5 py-2 flex items-center gap-3 border border-surface-container-high">
              <Users size={18} className="text-primary" />
              <p className="text-[10px] font-black uppercase tracking-widest text-secondary">3 members in group</p>
            </div>
          </div>
        </section>

        <section className="bg-white rounded-[32px] p-6 shadow-xl space-y-6">
           <div className="flex justify-between items-center px-1">
             <h3 className="font-bold text-lg">Members</h3>
             <button className="text-xs font-black text-primary uppercase tracking-widest">Edit</button>
           </div>

           <div className="grid grid-cols-2 gap-4">
             {members.map((m, i) => (
               <div key={i} className={`bg-surface rounded-[24px] p-4 flex flex-col items-center text-center gap-3 border border-surface-container-highest shadow-sm relative overflow-hidden ${i === 0 ? 'ring-2 ring-primary ring-inset' : ''}`}>
                 {i === 0 && <div className="absolute top-0 left-0 w-full h-1 bg-primary" />}
                 <div className="relative">
                   <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-white shadow-md">
                     <img src={m.avatar} alt={m.name} className="w-full h-full object-cover" />
                   </div>
                   {i === 0 && (
                     <div className="absolute -bottom-1 -right-1 bg-primary text-white w-6 h-6 rounded-full flex items-center justify-center border-2 border-white shadow-sm">
                       <Star size={12} fill="currentColor" />
                     </div>
                   )}
                 </div>
                 <div className="min-w-0">
                    <p className="font-bold text-sm truncate w-full">{m.name}</p>
                    <p className={`text-[9px] font-black uppercase mt-1 tracking-widest ${i === 0 ? 'text-primary' : 'text-secondary opacity-60'}`}>{m.role}</p>
                 </div>
               </div>
             ))}

             <button className="bg-surface-container-low rounded-[24px] p-4 flex flex-col items-center justify-center text-center gap-2 border-2 border-dashed border-outline-variant hover:bg-surface-container cursor-pointer transition-colors group">
                <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-secondary group-hover:scale-110 transition-transform shadow-sm">
                  <UserPlus size={24} />
                </div>
                <p className="text-[10px] font-black text-primary uppercase tracking-widest pt-1">Add More</p>
             </button>
           </div>
        </section>
      </main>

      <footer className="p-4 bg-white/50 backdrop-blur-sm sticky bottom-0 border-t border-surface-container-high flex flex-col gap-2 pb-10">
         <Button variant="primary" className="h-14 rounded-2xl shadow-xl shadow-primary/20 flex items-center justify-center gap-3" onClick={() => onNavigate(Screen.GroupsPage)}>
            Create Group <CheckCircle size={22} />
         </Button>
      </footer>
    </div>
  );
}

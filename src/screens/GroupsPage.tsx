import { Header } from '../components/layout/Header';
import { Card } from '../components/ui/Card';
import { Users, Plus, ChevronRight, Info, Utensils, Plane, Home as HomeIcon } from 'lucide-react';
import { Screen, Group as GroupType } from '../App';

interface GroupsPageProps {
  onNavigate: (screen: Screen) => void;
  onBack: () => void;
  groups: GroupType[];
  onSelectGroup: (id: string) => void;
}

export function GroupsPage({ onNavigate, onBack, groups, onSelectGroup }: GroupsPageProps) {
  const getGroupIcon = (name: string) => {
    if (name.toLowerCase().includes('dinner') || name.toLowerCase().includes('lunch')) return Utensils;
    if (name.toLowerCase().includes('trip') || name.toLowerCase().includes('travel')) return Plane;
    return HomeIcon;
  };

  const getGroupColor = (name: string) => {
    if (name.toLowerCase().includes('dinner') || name.toLowerCase().includes('lunch')) return 'bg-primary/10 text-primary';
    if (name.toLowerCase().includes('trip') || name.toLowerCase().includes('travel')) return 'bg-blue-100 text-blue-600';
    return 'bg-green-100 text-green-600';
  };

  return (
    <div className="flex flex-col min-h-screen bg-surface">
      <Header title="My Groups" variant="primary" onBack={() => onNavigate(Screen.Home)} />

      <main className="flex-1 p-4 space-y-6 pt-6 pb-24">
        <div className="flex items-center justify-between px-1">
          <div className="flex flex-col">
            <h2 className="text-lg font-black text-on-surface">Manage Groups</h2>
            <p className="text-[10px] text-secondary font-medium uppercase tracking-wider">Coordinate shares with friends</p>
          </div>
          <button 
            className="w-10 h-10 rounded-full bg-primary shadow-lg shadow-primary/20 flex items-center justify-center text-white active:scale-90 transition-transform"
            onClick={() => onNavigate(Screen.AddMembers)}
          >
            <Plus size={20} strokeWidth={3} />
          </button>
        </div>

        <section className="space-y-4">
           {groups.map((g) => {
             const Icon = getGroupIcon(g.name);
             return (
              <Card 
                key={g.id} 
                className="p-4 border border-surface-container-high hover:border-primary/20 transition-all flex flex-col gap-4 shadow-sm"
                onClick={() => onSelectGroup(g.id)}
              >
                  <div className="flex justify-between items-start">
                    <div className="flex items-center gap-4">
                        <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${getGroupColor(g.name)} shadow-sm`}>
                          <Icon size={24} />
                        </div>
                        <div className="flex flex-col">
                          <h3 className="font-bold text-sm tracking-tight">{g.name}</h3>
                          <div className="flex items-center gap-2">
                            <span className="text-[10px] font-black uppercase tracking-widest text-secondary opacity-60">
                              {g.name.includes('Trip') ? 'Trip' : g.name.includes('Lunch') ? 'Food' : 'Home'}
                            </span>
                            <span className="w-1 h-1 rounded-full bg-surface-container-highest" />
                            <span className="text-[10px] font-black text-secondary opacity-60 uppercase">{g.members} People</span>
                          </div>
                        </div>
                    </div>
                    <ChevronRight size={20} className="text-secondary opacity-30" />
                  </div>
                  
                  <div className="flex justify-between items-center bg-surface-container-low rounded-xl px-4 py-3">
                    <span className="text-[10px] font-black text-secondary tracking-widest uppercase">Your Share</span>
                    <span className="font-black text-on-surface">৳ {g.balance.toLocaleString()}</span>
                  </div>
              </Card>
             );
           })}

           <Card className="p-6 border-2 border-dashed border-outline-variant bg-transparent flex flex-col items-center justify-center text-center gap-4 group cursor-pointer hover:bg-surface-container-low transition-colors" onClick={() => onNavigate(Screen.AddMembers)}>
              <div className="w-14 h-14 rounded-full bg-surface-container-high flex items-center justify-center text-secondary group-hover:scale-110 transition-transform">
                <Users size={28} />
              </div>
              <div className="space-y-1">
                <h4 className="font-bold text-sm">Create New Group</h4>
                <p className="text-[10px] text-secondary font-medium px-4">Start organizing shared bills by creating a group for any occasion.</p>
              </div>
           </Card>
        </section>
      </main>

      <footer className="fixed bottom-0 left-0 right-0 p-4 bg-primary/5 backdrop-blur-md flex items-center gap-3 border-t border-surface-container-high z-10">
         <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
           <Info size={18} />
         </div>
         <p className="text-[10px] font-bold text-secondary leading-tight">Swipe left on a group to view more options or leave the group.</p>
      </footer>
    </div>
  );
}

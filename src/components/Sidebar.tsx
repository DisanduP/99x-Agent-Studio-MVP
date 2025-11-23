import { LayoutDashboard, Bot, Workflow, ScrollText, BarChart3, Settings } from 'lucide-react';

const navItems = [
  { icon: LayoutDashboard, label: 'Dashboard', id: 'dashboard' },
  { icon: Bot, label: 'Agents', id: 'agents' },
  { icon: Workflow, label: 'Pipelines', id: 'pipelines' },
  { icon: ScrollText, label: 'Logs', id: 'logs' },
  { icon: BarChart3, label: 'Analytics', id: 'analytics' },
  { icon: Settings, label: 'Settings', id: 'settings' },
];

interface SidebarProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

export function Sidebar({ currentPage, onNavigate }: SidebarProps) {
  return (
    <aside className="w-20 h-[calc(100vh-4rem)] bg-[#111319]/60 backdrop-blur-xl border-r border-white/10 fixed left-0 top-16 flex flex-col items-center py-6 gap-2">
      {navItems.map((item) => {
        const Icon = item.icon;
        const isActive = item.id === currentPage;
        
        return (
          <button
            key={item.label}
            onClick={() => onNavigate(item.id)}
            className={`
              relative w-14 h-14 rounded-2xl flex items-center justify-center transition-all group
              ${isActive 
                ? 'bg-gradient-to-br from-[#4A90E2] to-[#A26BFF] shadow-lg shadow-[#4A90E2]/20' 
                : 'bg-white/5 hover:bg-white/10'
              }
            `}
          >
            <Icon className="w-6 h-6" />
            
            {/* Tooltip */}
            <div className="absolute left-full ml-4 px-3 py-2 bg-[#111319] border border-white/10 rounded-xl text-sm whitespace-nowrap opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity">
              {item.label}
            </div>
            
            {/* Active Indicator */}
            {isActive && (
              <div className="absolute -right-2 w-1 h-8 bg-gradient-to-b from-[#14F1F1] to-[#A26BFF] rounded-full"></div>
            )}
          </button>
        );
      })}
    </aside>
  );
}
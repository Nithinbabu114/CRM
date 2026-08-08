import { LayoutDashboard, Users, Zap, TrendingUp, MessageSquare, LayoutTemplate, Settings, LogOut, Link as LinkIcon } from 'lucide-react';

type SidebarProps = {
  activeTab: string;
  setActiveTab: (tab: string) => void;
};

export default function Sidebar({ activeTab, setActiveTab }: SidebarProps) {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'leads', label: 'Leads & CRM', icon: Users },
    { id: 'automations', label: 'Automations', icon: Zap },
    { id: 'campaigns', label: 'Campaigns', icon: TrendingUp },
    { id: 'chat', label: 'Live Chat', icon: MessageSquare },
    { id: 'profiles', label: 'Client Profiles', icon: LayoutTemplate },
    { id: 'integrations', label: 'Integrations', icon: LinkIcon },
  ];

  return (
    <div className="w-64 bg-white border-r border-slate-200 text-slate-600 flex flex-col h-screen flex-shrink-0">
      <div className="p-6">
        <h1 className="text-xl font-bold text-slate-900 flex items-center gap-2 tracking-tight uppercase">
          <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white">
            <TrendingUp size={18} />
          </div>
          Nexus CRM
        </h1>
      </div>
      <nav className="flex-1 px-4 space-y-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                isActive 
                  ? 'bg-indigo-50 text-indigo-600' 
                  : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              <Icon size={18} />
              {item.label}
            </button>
          );
        })}
      </nav>
      <div className="p-4 border-t border-slate-200 space-y-1">
        <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-slate-500 transition-colors hover:bg-slate-50 hover:text-slate-900">
          <Settings size={18} /> Settings
        </button>
        <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors hover:bg-red-50 hover:text-red-600 text-slate-500">
          <LogOut size={18} /> Logout
        </button>
      </div>
    </div>
  );
}

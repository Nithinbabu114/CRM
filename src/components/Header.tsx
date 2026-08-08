import { Bell, Search } from 'lucide-react';

export default function Header({ title }: { title: string }) {
  return (
    <header className="bg-white border-b border-slate-200 h-16 flex items-center justify-between px-8 shrink-0">
      <h2 className="text-lg font-medium text-slate-800 tracking-tight">{title}</h2>
      
      <div className="flex items-center gap-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={14} />
          <input 
            type="text" 
            placeholder="Search leads, behaviors, or ads..." 
            className="pl-9 pr-4 py-2 bg-slate-100 border-none rounded-full text-xs focus:outline-none focus:ring-1 focus:ring-indigo-500 w-64 text-slate-700"
          />
        </div>
        
        <button className="relative p-2 text-slate-400 hover:text-slate-600 transition-colors">
          <Bell size={18} />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
        </button>
        
        <div className="flex items-center gap-3 border-l border-slate-200 pl-6">
          <div className="w-8 h-8 bg-slate-200 rounded-full border border-white shadow-sm flex items-center justify-center text-[10px] text-white overflow-hidden">
            <div className="w-full h-full bg-slate-400 flex items-center justify-center font-bold">JD</div>
          </div>
          <div className="text-sm hidden sm:block">
            <p className="font-medium text-slate-700 leading-none">Jane Doe</p>
            <p className="text-slate-500 text-[10px] mt-1 uppercase tracking-wider">Admin</p>
          </div>
        </div>
      </div>
    </header>
  );
}

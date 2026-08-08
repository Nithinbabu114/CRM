import { mockAutomations } from '../mockData';
import { Plus, Play, Pause, GitMerge, Mail, Clock, MousePointerClick, MoreHorizontal } from 'lucide-react';
import { useToast } from '../components/ToastContext';

export default function AutomationsView() {
  const { showToast } = useToast();
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
        <div>
          <h3 className="font-semibold text-slate-700">Workflow Automations</h3>
          <p className="text-xs text-slate-500 mt-1">Manage email sequences and behavioral triggers.</p>
        </div>
        <button 
          onClick={() => showToast('Opening workflow builder...', 'info')}
          className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-colors text-xs font-bold uppercase tracking-wider"
        >
          <Plus size={14} /> New Workflow
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {mockAutomations.map((auto) => (
          <div key={auto.id} className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col group hover:border-indigo-200 transition-colors">
            <div className="p-6 border-b border-slate-100">
              <div className="flex justify-between items-start mb-4">
                <h4 className="font-semibold text-slate-800">{auto.name}</h4>
                <div className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider flex items-center gap-1
                  ${auto.active ? 'bg-green-50 text-green-600' : 'bg-slate-100 text-slate-500'}
                `}>
                  {auto.active ? <Play size={10} /> : <Pause size={10} />}
                  {auto.active ? 'Active' : 'Paused'}
                </div>
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-600 bg-slate-50 p-2.5 rounded-xl border border-slate-100 font-medium">
                <MousePointerClick size={14} className="text-indigo-500" />
                <span className="text-[10px] uppercase tracking-widest text-slate-400 font-bold">Trigger:</span> {auto.trigger}
              </div>
            </div>
            
            <div className="p-6 flex-1 bg-white">
              <div className="relative pl-6 border-l-2 border-slate-100 space-y-6 ml-2">
                <div className="relative">
                  <div className="absolute -left-[33px] top-0 p-1 bg-white border-2 border-slate-200 rounded-full text-slate-400 group-hover:border-indigo-200 transition-colors">
                    <Mail size={12} />
                  </div>
                  <p className="text-sm font-medium text-slate-700">Send Email 1</p>
                  <p className="text-xs text-slate-400 mt-1">"Here is your Ebook!"</p>
                </div>
                <div className="relative">
                  <div className="absolute -left-[33px] top-0 p-1 bg-white border-2 border-slate-200 rounded-full text-slate-400 group-hover:border-indigo-200 transition-colors">
                    <Clock size={12} />
                  </div>
                  <p className="text-sm font-medium text-slate-700">Wait 2 Days</p>
                </div>
                <div className="relative">
                  <div className="absolute -left-[33px] top-0 p-1 bg-white border-2 border-slate-200 rounded-full text-slate-400 group-hover:border-indigo-200 transition-colors">
                    <GitMerge size={12} />
                  </div>
                  <p className="text-sm font-medium text-slate-700">Condition</p>
                  <p className="text-xs text-slate-400 mt-1">Opened Email 1?</p>
                </div>
                <div className="text-[10px] text-slate-400 font-bold uppercase tracking-widest pt-2">
                  + {auto.steps - 3} more steps
                </div>
              </div>
            </div>
            
            <div className="p-4 border-t border-slate-100 flex gap-2 bg-slate-50">
              <button className="flex-1 py-2.5 text-xs font-bold uppercase tracking-wider text-slate-700 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 transition-colors">
                Edit Workflow
              </button>
              <button className="py-2.5 px-3 text-slate-400 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 transition-colors">
                <MoreHorizontal size={16} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

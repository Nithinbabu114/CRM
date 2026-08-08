import { useState } from 'react';
import { mockLeads } from '../mockData';
import { Filter, Download, MoreHorizontal, Activity, Globe } from 'lucide-react';
import { useToast } from '../components/ToastContext';

export default function LeadsView() {
  const { showToast } = useToast();
  const [segment, setSegment] = useState('All');

  const filteredLeads = segment === 'All' 
    ? mockLeads 
    : mockLeads.filter(l => l.segment === segment);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
        <div className="flex items-center gap-3">
          <span className="text-[10px] uppercase tracking-widest text-slate-400 font-bold">Segment</span>
          <select 
            value={segment}
            onChange={(e) => setSegment(e.target.value)}
            className="bg-slate-50 border-none rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:ring-1 focus:ring-indigo-500 font-medium text-slate-700"
          >
            <option value="All">All Contacts</option>
            <option value="High Intent">High Intent</option>
            <option value="E-commerce">E-commerce</option>
            <option value="Enterprise">Enterprise</option>
            <option value="SaaS">SaaS</option>
          </select>
        </div>
        
        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-4 py-2 bg-slate-50 text-slate-700 rounded-xl hover:bg-slate-100 transition-colors text-xs font-bold uppercase tracking-wider">
            <Filter size={14} /> Filters
          </button>
          <button 
            onClick={() => showToast('Exporting leads data to CSV...', 'info')}
            className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-colors text-xs font-bold uppercase tracking-wider"
          >
            <Download size={14} /> Export
          </button>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col">
        <div className="px-6 py-5 border-b border-slate-100 flex justify-between items-center bg-white">
          <h3 className="font-semibold text-slate-700">Audience Segmentation & Behavior</h3>
          <div className="flex gap-2 text-[10px] font-bold">
            <span className="px-2 py-1 bg-indigo-100 text-indigo-600 rounded">Location</span>
            <span className="px-2 py-1 bg-slate-100 text-slate-400 rounded">Interest</span>
            <span className="px-2 py-1 bg-slate-100 text-slate-400 rounded">Intent</span>
          </div>
        </div>
        <div className="overflow-x-auto flex-1 p-6 pt-2">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="text-[10px] text-slate-400 border-b border-slate-50 uppercase tracking-widest">
                <th className="pb-3 font-medium">Lead Name</th>
                <th className="pb-3 font-medium">Source</th>
                <th className="pb-3 font-medium">Status & Segment</th>
                <th className="pb-3 font-medium">Behavior Tracking</th>
                <th className="pb-3 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="text-sm">
              {filteredLeads.map((lead) => (
                <tr key={lead.id} className="border-b border-slate-50 group hover:bg-slate-50 transition-colors">
                  <td className="py-4 pr-6">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 font-bold text-xs uppercase">
                        {lead.name.charAt(0)}
                      </div>
                      <div>
                        <div className="font-medium text-slate-900">{lead.name}</div>
                        <div className="text-slate-400 text-xs mt-0.5 font-mono">{lead.email}</div>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 pr-6">
                    <div className="flex items-center gap-1.5 text-slate-500 text-xs">
                      <Globe size={12} className="text-slate-400" /> {lead.source}
                    </div>
                  </td>
                  <td className="py-4 pr-6">
                    <div className="flex flex-col items-start gap-1">
                      <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold uppercase
                        ${lead.status === 'New' ? 'bg-indigo-50 text-indigo-600' : ''}
                        ${lead.status === 'Qualified' ? 'bg-green-50 text-green-600' : ''}
                        ${lead.status === 'Contacted' ? 'bg-orange-50 text-orange-600' : ''}
                      `}>
                        {lead.status}
                      </span>
                      <span className="inline-block px-2 py-0.5 bg-slate-100 text-slate-500 rounded text-[10px] font-bold uppercase">
                        {lead.segment}
                      </span>
                    </div>
                  </td>
                  <td className="py-4 pr-6">
                    <div className="flex items-center gap-3 w-48">
                      <div className="flex-1">
                        <div className="flex justify-between text-[10px] mb-1 uppercase font-bold text-slate-400">
                          <span>Intent Score</span>
                          <span className="text-slate-700">{lead.behaviorScore}</span>
                        </div>
                        <div className="w-full bg-slate-100 rounded-full h-1">
                          <div 
                            className={`h-1 rounded-full ${lead.behaviorScore > 80 ? 'bg-green-500' : lead.behaviorScore > 50 ? 'bg-amber-500' : 'bg-red-500'}`} 
                            style={{ width: `${lead.behaviorScore}%` }}
                          ></div>
                        </div>
                      </div>
                      <div className="relative group cursor-pointer text-slate-400 hover:text-indigo-500">
                        <Activity size={16} />
                        <div className="absolute right-0 w-48 p-3 bg-slate-800 text-white text-xs rounded-xl shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-10 bottom-full mb-2 border border-slate-700">
                          <p className="font-bold mb-2 pb-2 border-b border-slate-700 uppercase tracking-widest text-[10px] text-slate-400">Recent Pages</p>
                          <ul className="list-disc pl-4 space-y-1 text-slate-300">
                            {lead.recentPagesVisited.map((page, i) => <li key={i}>{page}</li>)}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 text-right">
                    <button className="p-1.5 text-slate-400 hover:text-indigo-600 rounded-lg hover:bg-indigo-50 transition-colors">
                      <MoreHorizontal size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

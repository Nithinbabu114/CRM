import { mockCampaigns } from '../mockData';
import { Target, TrendingUp, DollarSign, BarChart2 } from 'lucide-react';

export default function CampaignsView() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-indigo-50 text-indigo-600 rounded-xl"><Target size={20} /></div>
          <div>
            <p className="text-[10px] uppercase tracking-widest text-slate-400 font-bold mb-1">Active Campaigns</p>
            <p className="text-2xl font-semibold text-slate-900">{mockCampaigns.length}</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-indigo-50 text-indigo-600 rounded-xl"><DollarSign size={20} /></div>
          <div>
            <p className="text-[10px] uppercase tracking-widest text-slate-400 font-bold mb-1">Total Ad Spend</p>
            <p className="text-2xl font-semibold text-slate-900">${mockCampaigns.reduce((a, b) => a + b.spend, 0).toLocaleString()}</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-indigo-50 text-indigo-600 rounded-xl"><TrendingUp size={20} /></div>
          <div>
            <p className="text-[10px] uppercase tracking-widest text-slate-400 font-bold mb-1">Attributed Revenue</p>
            <p className="text-2xl font-semibold text-slate-900">${mockCampaigns.reduce((a, b) => a + b.revenue, 0).toLocaleString()}</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-indigo-50 text-indigo-600 rounded-xl"><BarChart2 size={20} /></div>
          <div>
            <p className="text-[10px] uppercase tracking-widest text-slate-400 font-bold mb-1">Avg. ROI</p>
            <p className="text-2xl font-semibold text-slate-900">
              {Math.round(mockCampaigns.reduce((a, b) => a + b.roi, 0) / mockCampaigns.length)}%
            </p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col">
        <div className="px-6 py-5 border-b border-slate-100 flex justify-between items-center bg-white">
          <h3 className="font-semibold text-slate-700">Campaign Performance</h3>
        </div>
        <div className="overflow-x-auto flex-1 p-6 pt-2">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="text-[10px] text-slate-400 border-b border-slate-50 uppercase tracking-widest">
                <th className="pb-3 font-medium">Campaign Name</th>
                <th className="pb-3 font-medium">Type</th>
                <th className="pb-3 font-medium">Spend</th>
                <th className="pb-3 font-medium">Conversions</th>
                <th className="pb-3 font-medium">Revenue</th>
                <th className="pb-3 font-medium text-right">ROI</th>
              </tr>
            </thead>
            <tbody className="text-sm">
              {mockCampaigns.map((campaign) => (
                <tr key={campaign.id} className="border-b border-slate-50 group hover:bg-slate-50 transition-colors">
                  <td className="py-4 font-medium text-slate-900">{campaign.name}</td>
                  <td className="py-4">
                    <span className="inline-block px-2 py-0.5 bg-slate-100 text-slate-500 rounded text-[10px] font-bold uppercase">
                      {campaign.type}
                    </span>
                  </td>
                  <td className="py-4 text-slate-500 font-mono">${campaign.spend.toLocaleString()}</td>
                  <td className="py-4 text-slate-500 font-mono">{campaign.conversions}</td>
                  <td className="py-4 font-medium text-green-600 font-mono">${campaign.revenue.toLocaleString()}</td>
                  <td className="py-4 text-right">
                    <span className={`inline-flex items-center gap-1 font-medium ${campaign.roi > 300 ? 'text-green-600' : 'text-indigo-600'}`}>
                      <TrendingUp size={14} /> {campaign.roi}%
                    </span>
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

import { useState } from 'react';
import { mockProfiles } from '../mockData';
import { LayoutTemplate, Settings2, Palette, Grid, List } from 'lucide-react';
import { useToast } from '../components/ToastContext';

export default function ClientProfilesView() {
  const { showToast } = useToast();
  const [activeProfileId, setActiveProfileId] = useState(mockProfiles[0].id);
  const activeProfile = mockProfiles.find(p => p.id === activeProfileId);

  if (!activeProfile) return null;

  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-xl font-semibold text-slate-800 tracking-tight">Client Dashboards Hub</h2>
          <p className="text-xs text-slate-500 mt-1">Configure personalized dashboard layouts for your marketing clients.</p>
        </div>
        <select 
          value={activeProfileId}
          onChange={(e) => setActiveProfileId(e.target.value)}
          className="bg-slate-50 border-none rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-1 focus:ring-indigo-500 font-medium text-slate-700"
        >
          {mockProfiles.map(p => (
            <option key={p.id} value={p.id}>{p.companyName}</option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Controls Sidebar */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-8">
          <div>
            <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-4 flex items-center gap-2">
              <Settings2 size={14} className="text-indigo-500" /> Widget Visibility
            </h3>
            <div className="space-y-2">
              <label className="flex items-center gap-3 p-3 border border-slate-100 rounded-xl bg-slate-50 cursor-pointer hover:bg-slate-100 transition-colors">
                <input type="checkbox" checked={activeProfile.dashboardPreferences.showRevenue} readOnly className="w-4 h-4 text-indigo-600 rounded border-slate-300" />
                <span className="text-xs font-semibold text-slate-700 uppercase tracking-wider">Revenue Overview</span>
              </label>
              <label className="flex items-center gap-3 p-3 border border-slate-100 rounded-xl bg-slate-50 cursor-pointer hover:bg-slate-100 transition-colors">
                <input type="checkbox" checked={activeProfile.dashboardPreferences.showLeads} readOnly className="w-4 h-4 text-indigo-600 rounded border-slate-300" />
                <span className="text-xs font-semibold text-slate-700 uppercase tracking-wider">Lead Gen Tracker</span>
              </label>
              <label className="flex items-center gap-3 p-3 border border-slate-100 rounded-xl bg-slate-50 cursor-pointer hover:bg-slate-100 transition-colors">
                <input type="checkbox" checked={activeProfile.dashboardPreferences.showCampaigns} readOnly className="w-4 h-4 text-indigo-600 rounded border-slate-300" />
                <span className="text-xs font-semibold text-slate-700 uppercase tracking-wider">Campaigns List</span>
              </label>
            </div>
          </div>

          <div>
            <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-4 flex items-center gap-2">
              <LayoutTemplate size={14} className="text-indigo-500" /> Layout Style
            </h3>
            <div className="grid grid-cols-2 gap-3">
              <button className={`flex flex-col items-center justify-center p-4 rounded-xl border ${activeProfile.dashboardPreferences.layout === 'Grid' ? 'border-indigo-200 bg-indigo-50 text-indigo-600' : 'border-slate-100 bg-slate-50 text-slate-400'} transition-colors`}>
                <Grid size={20} className="mb-2" />
                <span className="text-[10px] font-bold uppercase tracking-wider">Grid View</span>
              </button>
              <button className={`flex flex-col items-center justify-center p-4 rounded-xl border ${activeProfile.dashboardPreferences.layout === 'List' ? 'border-indigo-200 bg-indigo-50 text-indigo-600' : 'border-slate-100 bg-slate-50 text-slate-400'} transition-colors`}>
                <List size={20} className="mb-2" />
                <span className="text-[10px] font-bold uppercase tracking-wider">List View</span>
              </button>
            </div>
          </div>

          <div>
            <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-4 flex items-center gap-2">
              <Palette size={14} className="text-indigo-500" /> Theme
            </h3>
            <div className="flex gap-3">
              <button className={`flex-1 py-2.5 rounded-xl border text-[10px] font-bold uppercase tracking-wider transition-colors ${activeProfile.dashboardPreferences.theme === 'Light' ? 'border-indigo-900 bg-indigo-900 text-white' : 'border-slate-200 bg-white text-slate-500'}`}>
                Light
              </button>
              <button className={`flex-1 py-2.5 rounded-xl border text-[10px] font-bold uppercase tracking-wider transition-colors ${activeProfile.dashboardPreferences.theme === 'Dark' ? 'border-indigo-900 bg-indigo-900 text-white' : 'border-slate-200 bg-white text-slate-500'}`}>
                Dark
              </button>
            </div>
          </div>
          
          <button 
            onClick={() => showToast('Client preferences saved successfully!', 'success')}
            className="w-full py-3 bg-indigo-600 text-white text-xs font-bold uppercase tracking-wider rounded-xl hover:bg-indigo-700 transition-colors shadow-sm"
          >
            Save Client Preferences
          </button>
        </div>

        {/* Live Preview */}
        <div className="lg:col-span-2 bg-slate-50 rounded-2xl border border-slate-200 p-8 flex flex-col">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Live Client Portal Preview</h3>
            <span className="px-2 py-1 bg-white text-slate-400 text-[10px] rounded uppercase font-bold tracking-widest border border-slate-200">1440x900</span>
          </div>
          
          <div className={`flex-1 rounded-3xl shadow-sm border p-8 overflow-hidden flex flex-col ${activeProfile.dashboardPreferences.theme === 'Dark' ? 'bg-indigo-900 border-indigo-800' : 'bg-white border-slate-200'}`}>
            <div className="flex items-center gap-4 mb-10">
              <div className="w-12 h-12 rounded-full border-2 border-indigo-400 p-1">
                <div className="w-full h-full bg-slate-200 rounded-full flex items-center justify-center font-bold text-slate-400">
                  {activeProfile.companyName.charAt(0)}
                </div>
              </div>
              <div>
                <p className={`text-lg font-medium ${activeProfile.dashboardPreferences.theme === 'Dark' ? 'text-white' : 'text-slate-800'}`}>
                  {activeProfile.contactName}
                </p>
                <p className={`text-xs font-mono tracking-tight ${activeProfile.dashboardPreferences.theme === 'Dark' ? 'text-indigo-300' : 'text-slate-500'}`}>
                  Digital Lead @ {activeProfile.companyName}
                </p>
              </div>
            </div>

            <div className={activeProfile.dashboardPreferences.layout === 'Grid' ? 'grid grid-cols-2 gap-4' : 'flex flex-col gap-4'}>
              {activeProfile.dashboardPreferences.showRevenue && (
                <div className={`p-4 rounded-xl border ${activeProfile.dashboardPreferences.theme === 'Dark' ? 'bg-indigo-800/50 border-indigo-700/50' : 'bg-slate-50 border-slate-100'}`}>
                  <div className={`w-8 h-8 rounded mb-3 ${activeProfile.dashboardPreferences.theme === 'Dark' ? 'bg-indigo-700' : 'bg-slate-200'}`}></div>
                  <div className={`h-3 w-24 rounded mb-2 ${activeProfile.dashboardPreferences.theme === 'Dark' ? 'bg-indigo-700' : 'bg-slate-200'}`}></div>
                  <div className={`h-6 w-32 rounded ${activeProfile.dashboardPreferences.theme === 'Dark' ? 'bg-indigo-700' : 'bg-slate-200'}`}></div>
                </div>
              )}
              {activeProfile.dashboardPreferences.showLeads && (
                <div className={`p-4 rounded-xl border ${activeProfile.dashboardPreferences.theme === 'Dark' ? 'bg-indigo-800/50 border-indigo-700/50' : 'bg-slate-50 border-slate-100'}`}>
                  <div className={`w-8 h-8 rounded mb-3 ${activeProfile.dashboardPreferences.theme === 'Dark' ? 'bg-indigo-700' : 'bg-slate-200'}`}></div>
                  <div className={`h-3 w-24 rounded mb-2 ${activeProfile.dashboardPreferences.theme === 'Dark' ? 'bg-indigo-700' : 'bg-slate-200'}`}></div>
                  <div className={`h-6 w-32 rounded ${activeProfile.dashboardPreferences.theme === 'Dark' ? 'bg-indigo-700' : 'bg-slate-200'}`}></div>
                </div>
              )}
              {activeProfile.dashboardPreferences.showCampaigns && (
                <div className={`p-4 rounded-xl border flex flex-col justify-center ${activeProfile.dashboardPreferences.theme === 'Dark' ? 'bg-indigo-800/50 border-indigo-700/50' : 'bg-slate-50 border-slate-100'} ${activeProfile.dashboardPreferences.layout === 'Grid' ? 'col-span-2' : ''}`}>
                  <div className={`h-4 w-48 rounded mb-4 ${activeProfile.dashboardPreferences.theme === 'Dark' ? 'bg-indigo-700' : 'bg-slate-200'}`}></div>
                  <div className="space-y-2">
                    <div className={`h-10 w-full rounded ${activeProfile.dashboardPreferences.theme === 'Dark' ? 'bg-indigo-700' : 'bg-slate-200'}`}></div>
                    <div className={`h-10 w-full rounded ${activeProfile.dashboardPreferences.theme === 'Dark' ? 'bg-indigo-700' : 'bg-slate-200'}`}></div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

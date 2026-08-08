import { useState } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import DashboardView from './views/DashboardView';
import LeadsView from './views/LeadsView';
import AutomationsView from './views/AutomationsView';
import CampaignsView from './views/CampaignsView';
import LiveChatView from './views/LiveChatView';
import ClientProfilesView from './views/ClientProfilesView';
import IntegrationsView from './views/IntegrationsView';

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard': return <DashboardView />;
      case 'leads': return <LeadsView />;
      case 'automations': return <AutomationsView />;
      case 'campaigns': return <CampaignsView />;
      case 'chat': return <LiveChatView />;
      case 'profiles': return <ClientProfilesView />;
      case 'integrations': return <IntegrationsView />;
      default: return <DashboardView />;
    }
  };

  const getTitle = () => {
    switch (activeTab) {
      case 'dashboard': return 'Dashboard Overview';
      case 'leads': return 'Leads & CRM Synchronization';
      case 'automations': return 'Email & Behavior Automations';
      case 'campaigns': return 'Campaign Tracking & ROI';
      case 'chat': return 'Live Customer Support';
      case 'profiles': return 'Client Portal Layout Builder';
      case 'integrations': return 'Data Integrations';
      default: return 'Overview';
    }
  };

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden font-sans text-slate-900">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header title={getTitle()} />
        <main className="flex-1 overflow-y-auto p-8">
          <div className="max-w-7xl mx-auto">
            {renderContent()}
          </div>
        </main>
      </div>
    </div>
  );
}

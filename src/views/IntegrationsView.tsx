import { useState, useEffect } from 'react';
import { Facebook, Linkedin, Mail, CheckCircle, RefreshCcw } from 'lucide-react';
import { useToast } from '../components/ToastContext';

type ConnectionStatus = 'disconnected' | 'connecting' | 'connected';

export default function IntegrationsView() {
  const { showToast } = useToast();
  const [facebookStatus, setFacebookStatus] = useState<ConnectionStatus>('disconnected');
  const [linkedinStatus, setLinkedinStatus] = useState<ConnectionStatus>('disconnected');
  const [googleStatus, setGoogleStatus] = useState<ConnectionStatus>('disconnected');

  const [facebookClientId, setFacebookClientId] = useState('');
  const [linkedinClientId, setLinkedinClientId] = useState('');
  const [googleClientId, setGoogleClientId] = useState('');

  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      // Validate origin is from AI Studio preview or localhost
      const origin = event.origin;
      if (!origin.endsWith('.run.app') && !origin.includes('localhost')) {
        return;
      }
      if (event.data?.type === 'OAUTH_AUTH_SUCCESS') {
        const provider = event.data.provider;
        if (provider === 'facebook') setFacebookStatus('connected');
        if (provider === 'linkedin') setLinkedinStatus('connected');
        if (provider === 'google') setGoogleStatus('connected');
        showToast(`Successfully connected ${provider} account!`, 'success');
      }
    };
    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, []);

  const handleConnect = async (provider: 'facebook' | 'linkedin' | 'google') => {
    let clientId = '';
    try {
      if (provider === 'facebook') {
        clientId = facebookClientId;
      }
      if (provider === 'linkedin') {
        clientId = linkedinClientId;
      }
      if (provider === 'google') {
        clientId = googleClientId;
      }

      if (!clientId.trim()) {
        showToast(`Please enter your ${provider} Client ID first.`, 'error');
        return;
      }

      if (provider === 'facebook') setFacebookStatus('connecting');
      if (provider === 'linkedin') setLinkedinStatus('connecting');
      if (provider === 'google') setGoogleStatus('connecting');

      const response = await fetch(`/api/auth/url?provider=${provider}&clientId=${encodeURIComponent(clientId.trim())}`);
      if (!response.ok) throw new Error('Failed to get auth URL');
      
      const { url } = await response.json();

      const authWindow = window.open(
        url,
        'oauth_popup',
        'width=600,height=700'
      );

      if (!authWindow) {
        showToast('Please allow popups for this site to connect your account.', 'error');
        // reset status
        if (provider === 'facebook') setFacebookStatus('disconnected');
        if (provider === 'linkedin') setLinkedinStatus('disconnected');
        if (provider === 'google') setGoogleStatus('disconnected');
      }
    } catch (error) {
      console.error('OAuth error:', error);
      showToast(`Failed to connect to ${provider}. Please check your connection.`, 'error');
      if (provider === 'facebook') setFacebookStatus('disconnected');
      if (provider === 'linkedin') setLinkedinStatus('disconnected');
      if (provider === 'google') setGoogleStatus('disconnected');
    }
  };

  const handleDisconnect = (provider: 'facebook' | 'linkedin' | 'google') => {
    if (provider === 'facebook') setFacebookStatus('disconnected');
    if (provider === 'linkedin') setLinkedinStatus('disconnected');
    if (provider === 'google') setGoogleStatus('disconnected');
  };

  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
        <h2 className="text-xl font-semibold text-slate-800 tracking-tight">Data Integrations</h2>
        <p className="text-xs text-slate-500 mt-1">Connect your social media Ads Managers to sync campaigns and leads automatically.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Facebook Ads */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 flex flex-col">
          <div className="flex items-start justify-between mb-6">
            <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center">
              <Facebook size={24} />
            </div>
            <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider flex items-center gap-1
              ${facebookStatus === 'connected' ? 'bg-green-50 text-green-600' : 
                facebookStatus === 'connecting' ? 'bg-amber-50 text-amber-600' : 'bg-slate-100 text-slate-500'}
            `}>
              {facebookStatus === 'connected' && <CheckCircle size={10} />}
              {facebookStatus === 'connecting' && <RefreshCcw size={10} className="animate-spin" />}
              {facebookStatus}
            </span>
          </div>
          <h3 className="font-semibold text-slate-700">Facebook Ads</h3>
          <p className="text-xs text-slate-500 mt-2 flex-1">Sync your Facebook campaigns, ad sets, and lead generation forms directly into the CRM.</p>
          
          {facebookStatus !== 'connected' && (
            <div className="mt-4">
              <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5">Client ID</label>
              <input 
                type="text" 
                value={facebookClientId}
                onChange={(e) => setFacebookClientId(e.target.value)}
                placeholder="Enter Facebook App ID" 
                className="w-full bg-slate-50 border-none rounded-xl px-3 py-2 text-xs focus:outline-none focus:ring-1 focus:ring-indigo-500 text-slate-700"
              />
            </div>
          )}

          <div className="mt-6 pt-4 border-t border-slate-100">
            {facebookStatus === 'connected' ? (
              <button 
                onClick={() => handleDisconnect('facebook')}
                className="w-full py-2.5 bg-slate-50 text-slate-600 rounded-xl hover:bg-slate-100 transition-colors text-xs font-bold uppercase tracking-wider"
              >
                Disconnect
              </button>
            ) : (
              <button 
                onClick={() => handleConnect('facebook')}
                disabled={facebookStatus === 'connecting'}
                className="w-full py-2.5 bg-blue-600 text-white rounded-xl hover:bg-blue-700 disabled:opacity-50 transition-colors text-xs font-bold uppercase tracking-wider"
              >
                {facebookStatus === 'connecting' ? 'Connecting...' : 'Connect Account'}
              </button>
            )}
          </div>
        </div>

        {/* LinkedIn Ads */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 flex flex-col">
          <div className="flex items-start justify-between mb-6">
            <div className="w-12 h-12 bg-sky-50 text-sky-600 rounded-xl flex items-center justify-center">
              <Linkedin size={24} />
            </div>
            <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider flex items-center gap-1
              ${linkedinStatus === 'connected' ? 'bg-green-50 text-green-600' : 
                linkedinStatus === 'connecting' ? 'bg-amber-50 text-amber-600' : 'bg-slate-100 text-slate-500'}
            `}>
              {linkedinStatus === 'connected' && <CheckCircle size={10} />}
              {linkedinStatus === 'connecting' && <RefreshCcw size={10} className="animate-spin" />}
              {linkedinStatus}
            </span>
          </div>
          <h3 className="font-semibold text-slate-700">LinkedIn Ads</h3>
          <p className="text-xs text-slate-500 mt-2 flex-1">Import professional leads and track B2B campaign performance across LinkedIn.</p>
          
          {linkedinStatus !== 'connected' && (
            <div className="mt-4">
              <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5">Client ID</label>
              <input 
                type="text" 
                value={linkedinClientId}
                onChange={(e) => setLinkedinClientId(e.target.value)}
                placeholder="Enter LinkedIn Client ID" 
                className="w-full bg-slate-50 border-none rounded-xl px-3 py-2 text-xs focus:outline-none focus:ring-1 focus:ring-indigo-500 text-slate-700"
              />
            </div>
          )}

          <div className="mt-6 pt-4 border-t border-slate-100">
            {linkedinStatus === 'connected' ? (
              <button 
                onClick={() => handleDisconnect('linkedin')}
                className="w-full py-2.5 bg-slate-50 text-slate-600 rounded-xl hover:bg-slate-100 transition-colors text-xs font-bold uppercase tracking-wider"
              >
                Disconnect
              </button>
            ) : (
              <button 
                onClick={() => handleConnect('linkedin')}
                disabled={linkedinStatus === 'connecting'}
                className="w-full py-2.5 bg-sky-600 text-white rounded-xl hover:bg-sky-700 disabled:opacity-50 transition-colors text-xs font-bold uppercase tracking-wider"
              >
                {linkedinStatus === 'connecting' ? 'Connecting...' : 'Connect Account'}
              </button>
            )}
          </div>
        </div>

        {/* Google Ads */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 flex flex-col">
          <div className="flex items-start justify-between mb-6">
            <div className="w-12 h-12 bg-red-50 text-red-600 rounded-xl flex items-center justify-center">
              <Mail size={24} />
            </div>
            <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider flex items-center gap-1
              ${googleStatus === 'connected' ? 'bg-green-50 text-green-600' : 
                googleStatus === 'connecting' ? 'bg-amber-50 text-amber-600' : 'bg-slate-100 text-slate-500'}
            `}>
              {googleStatus === 'connected' && <CheckCircle size={10} />}
              {googleStatus === 'connecting' && <RefreshCcw size={10} className="animate-spin" />}
              {googleStatus}
            </span>
          </div>
          <h3 className="font-semibold text-slate-700">Google Ads</h3>
          <p className="text-xs text-slate-500 mt-2 flex-1">Connect your Google Ads account to track search intent and conversion metrics.</p>
          
          {googleStatus !== 'connected' && (
            <div className="mt-4">
              <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5">Client ID</label>
              <input 
                type="text" 
                value={googleClientId}
                onChange={(e) => setGoogleClientId(e.target.value)}
                placeholder="Enter Google Client ID" 
                className="w-full bg-slate-50 border-none rounded-xl px-3 py-2 text-xs focus:outline-none focus:ring-1 focus:ring-indigo-500 text-slate-700"
              />
            </div>
          )}

          <div className="mt-6 pt-4 border-t border-slate-100">
            {googleStatus === 'connected' ? (
              <button 
                onClick={() => handleDisconnect('google')}
                className="w-full py-2.5 bg-slate-50 text-slate-600 rounded-xl hover:bg-slate-100 transition-colors text-xs font-bold uppercase tracking-wider"
              >
                Disconnect
              </button>
            ) : (
              <button 
                onClick={() => handleConnect('google')}
                disabled={googleStatus === 'connecting'}
                className="w-full py-2.5 bg-red-600 text-white rounded-xl hover:bg-red-700 disabled:opacity-50 transition-colors text-xs font-bold uppercase tracking-wider"
              >
                {googleStatus === 'connecting' ? 'Connecting...' : 'Connect Account'}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export type Lead = {
  id: string;
  name: string;
  email: string;
  source: 'Website Form' | 'Landing Page' | 'Facebook Ad' | 'LinkedIn Ad';
  status: 'New' | 'Contacted' | 'Qualified' | 'Lost';
  segment: string;
  behaviorScore: number;
  recentPagesVisited: string[];
  lastActive: string;
};

export type Campaign = {
  id: string;
  name: string;
  type: 'Social Ad' | 'Blog Post' | 'Email';
  spend: number;
  revenue: number;
  conversions: number;
  roi: number;
};

export type Automation = {
  id: string;
  name: string;
  trigger: string;
  steps: number;
  active: boolean;
};

export type ChatMessage = {
  id: string;
  sender: 'Agent' | 'Customer';
  text: string;
  timestamp: string;
};

export type ChatSession = {
  id: string;
  customerName: string;
  status: 'Active' | 'Resolved' | 'Waiting';
  messages: ChatMessage[];
};

export type ClientProfile = {
  id: string;
  companyName: string;
  contactName: string;
  plan: string;
  dashboardPreferences: {
    showRevenue: boolean;
    showLeads: boolean;
    showCampaigns: boolean;
    layout: 'Grid' | 'List';
    theme: 'Light' | 'Dark';
  };
};

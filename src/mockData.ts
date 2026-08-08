import { Lead, Campaign, Automation, ChatSession, ClientProfile } from './types';

export const mockLeads: Lead[] = [
  { id: '1', name: 'Alice Smith', email: 'alice@example.com', source: 'Website Form', status: 'New', segment: 'High Intent', behaviorScore: 85, recentPagesVisited: ['/pricing', '/features/automation'], lastActive: '10 mins ago' },
  { id: '2', name: 'Bob Johnson', email: 'bob@example.com', source: 'Facebook Ad', status: 'Contacted', segment: 'E-commerce', behaviorScore: 60, recentPagesVisited: ['/blog/email-marketing'], lastActive: '2 hours ago' },
  { id: '3', name: 'Charlie Davis', email: 'charlie@example.com', source: 'Landing Page', status: 'Qualified', segment: 'Enterprise', behaviorScore: 92, recentPagesVisited: ['/enterprise', '/contact-sales'], lastActive: '1 day ago' },
  { id: '4', name: 'Diana Prince', email: 'diana@example.com', source: 'LinkedIn Ad', status: 'New', segment: 'SaaS', behaviorScore: 45, recentPagesVisited: ['/home'], lastActive: '3 days ago' },
];

export const mockCampaigns: Campaign[] = [
  { id: 'c1', name: 'Q3 Retargeting - FB', type: 'Social Ad', spend: 1200, revenue: 4500, conversions: 120, roi: 275 },
  { id: 'c2', name: 'Ultimate Guide to SEO', type: 'Blog Post', spend: 300, revenue: 2100, conversions: 45, roi: 600 },
  { id: 'c3', name: 'Cart Abandonment Series', type: 'Email', spend: 50, revenue: 3800, conversions: 85, roi: 7500 },
];

export const mockAutomations: Automation[] = [
  { id: 'a1', name: 'Ebook Download Nurture', trigger: 'Downloads "Marketing 101"', steps: 4, active: true },
  { id: 'a2', name: 'Cart Abandonment', trigger: 'Leaves cart with items', steps: 3, active: true },
  { id: 'a3', name: 'Welcome Series', trigger: 'Subscribes to newsletter', steps: 5, active: false },
];

export const mockChatSessions: ChatSession[] = [
  {
    id: 's1', customerName: 'Emma Watson', status: 'Active', messages: [
      { id: 'm1', sender: 'Customer', text: 'Hi, I have a question about your pricing.', timestamp: '10:00 AM' },
      { id: 'm2', sender: 'Agent', text: 'Hello Emma! Id be happy to help. Which plan are you looking at?', timestamp: '10:02 AM' },
    ]
  },
  {
    id: 's2', customerName: 'Frank Castle', status: 'Waiting', messages: [
      { id: 'm3', sender: 'Customer', text: 'My dashboard is not loading.', timestamp: '10:15 AM' },
    ]
  }
];

export const mockProfiles: ClientProfile[] = [
  {
    id: 'p1', companyName: 'TechFlow Solutions', contactName: 'Sarah Connor', plan: 'Enterprise',
    dashboardPreferences: { showRevenue: true, showLeads: true, showCampaigns: true, layout: 'Grid', theme: 'Light' }
  },
  {
    id: 'p2', companyName: 'GreenEarth Goods', contactName: 'Mark Ruffalo', plan: 'Pro',
    dashboardPreferences: { showRevenue: false, showLeads: true, showCampaigns: false, layout: 'List', theme: 'Dark' }
  }
];

export const chartData = [
  { name: 'Jan', revenue: 4000, leads: 240 },
  { name: 'Feb', revenue: 3000, leads: 139 },
  { name: 'Mar', revenue: 2000, leads: 980 },
  { name: 'Apr', revenue: 2780, leads: 390 },
  { name: 'May', revenue: 1890, leads: 480 },
  { name: 'Jun', revenue: 2390, leads: 380 },
  { name: 'Jul', revenue: 3490, leads: 430 },
];

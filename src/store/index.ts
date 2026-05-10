import { create } from 'zustand';

// --- Types ---
export type LeadStatus = 'New' | 'Contacted' | 'Working' | 'Opportunity' | 'Quotation' | 'Lost Quotation' | 'Converted' | 'Replied';
export type OpportunityStatus = 'Open' | 'Quotation' | 'Converted' | 'Lost' | 'Closed';
export type QuotationStatus = 'Draft' | 'Sent' | 'Accepted' | 'Rejected' | 'Expired';
export type ActivityType = 'Visit' | 'Call' | 'Event';

export interface Lead {
  id: string;
  first_name: string;
  last_name: string;
  company_name?: string;
  email: string;
  mobile_number: string;
  status: LeadStatus;
  notes?: string;
  createdAt: string;
}

export interface Opportunity {
  id: string;
  name: string;
  customer_name: string;
  amount: number;
  expected_close_date: string;
  status: OpportunityStatus;
  createdAt: string;
}

export interface Quotation {
  id: string;
  quotation_number: string;
  customer_name: string;
  total_amount: number;
  valid_until: string;
  status: QuotationStatus;
  createdAt: string;
}

export interface Activity {
  id: string;
  type: ActivityType;
  subject: string;
  related_to: string; // e.g. "Lead: John Doe"
  datetime: string;
  duration_mins: number;
  outcome?: string;
  createdAt: string;
}

interface AppState {
  // Auth
  isAuthenticated: boolean;
  user: { name: string; email: string } | null;
  login: () => void;
  logout: () => void;
  
  // Preferences
  appTheme: 'light' | 'dark';
  appLanguage: 'en' | 'ar';
  setTheme: (theme: 'light' | 'dark') => void;
  setLanguage: (lang: 'en' | 'ar') => void;
  
  // Data
  leads: Lead[];
  opportunities: Opportunity[];
  quotations: Quotation[];
  activities: Activity[];
  
  // Sync Status
  syncStatus: 'synced' | 'syncing' | 'pending';
  pendingChanges: number;
}

// Mock Data
const MOCK_LEADS: Lead[] = [
  { id: 'L-001', first_name: 'John', last_name: 'Doe', company_name: 'Acme Corp', email: 'john@acme.com', mobile_number: '+1234567890', status: 'New', createdAt: new Date().toISOString() },
  { id: 'L-002', first_name: 'Jane', last_name: 'Smith', company_name: 'TechFlow', email: 'jane@techflow.com', mobile_number: '+0987654321', status: 'Contacted', createdAt: new Date().toISOString() },
  { id: 'L-003', first_name: 'Robert', last_name: 'Johnson', email: 'robert.j@gmail.com', mobile_number: '+1122334455', status: 'Working', createdAt: new Date().toISOString() },
];

const MOCK_OPPS: Opportunity[] = [
  { id: 'O-001', name: '100x Software Licenses', customer_name: 'Acme Corp', amount: 25000, expected_close_date: '2026-06-15', status: 'Open', createdAt: new Date().toISOString() },
  { id: 'O-002', name: 'Annual Support Contract', customer_name: 'TechFlow', amount: 12000, expected_close_date: '2026-05-20', status: 'Quotation', createdAt: new Date().toISOString() },
];

const MOCK_QUOTES: Quotation[] = [
  { id: 'Q-001', quotation_number: 'QT-2026-001', customer_name: 'TechFlow', total_amount: 12000, valid_until: '2026-06-01', status: 'Sent', createdAt: new Date().toISOString() },
  { id: 'Q-002', quotation_number: 'QT-2026-002', customer_name: 'Acme Corp', total_amount: 4500, valid_until: '2026-05-15', status: 'Accepted', createdAt: new Date().toISOString() },
];

const MOCK_ACTIVITIES: Activity[] = [
  { id: 'A-001', type: 'Visit', subject: 'Site Survey', related_to: 'TechFlow', datetime: '2026-05-12T09:30:00', duration_mins: 60, outcome: 'Successful', createdAt: new Date().toISOString() },
  { id: 'A-002', type: 'Call', subject: 'Initial Contact', related_to: 'John Doe', datetime: '2026-05-10T14:00:00', duration_mins: 15, outcome: 'Connected', createdAt: new Date().toISOString() },
];

export const useAppStore = create<AppState>((set) => ({
  isAuthenticated: false, // Start unauthenticated to show login screen
  user: null,
  login: () => set({ isAuthenticated: true, user: { name: 'Alex Sales', email: 'alex@company.com' } }),
  logout: () => set({ isAuthenticated: false, user: null }),
  
  appTheme: 'light',
  appLanguage: 'en',
  setTheme: (theme) => set({ appTheme: theme }),
  setLanguage: (lang) => set({ appLanguage: lang }),
  
  leads: MOCK_LEADS,
  opportunities: MOCK_OPPS,
  quotations: MOCK_QUOTES,
  activities: MOCK_ACTIVITIES,
  
  syncStatus: 'synced',
  pendingChanges: 0,
}));

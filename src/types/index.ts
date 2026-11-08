export type Industry = 'real-estate' | 'healthcare' | 'saas' | 'home-services' | 'automotive';

export interface VoiceCallLog {
  id: string;
  contactName: string;
  phoneNumber: string;
  direction: 'inbound' | 'outbound';
  type: 'Qualification' | 'Support' | 'Reactivation' | 'Booking';
  duration: string;
  durationSeconds: number;
  sentiment: 'positive' | 'neutral' | 'needs-followup';
  summary: string;
  status: 'Completed' | 'In Progress' | 'Voicemail' | 'Scheduled';
  date: string;
  time: string;
  audioDuration: string;
  transcript: {
    speaker: 'agent' | 'user';
    text: string;
    timestamp: string;
  }[];
}

export interface LeadProspect {
  id: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  stage: 'New' | 'Contacted (Voice)' | 'Qualified' | 'Meeting Booked' | 'Closed Won';
  dealValue: number;
  source: 'Google Ads' | 'Meta Ads' | 'Programmatic SEO' | 'Website Direct';
  lastActivity: string;
  notes: string;
  aiScore: number; // 0 - 100
  channels: ('voice' | 'email' | 'sms' | 'whatsapp')[];
}

export interface WorkflowAutomation {
  id: string;
  name: string;
  description: string;
  trigger: string;
  actionCount: number;
  status: 'active' | 'paused';
  totalExecuted: number;
  successRate: string;
  lastRun: string;
  steps: {
    icon: string;
    title: string;
    description: string;
  }[];
}

export interface PerformanceMetric {
  title: string;
  value: string;
  change: string;
  isPositive: boolean;
  subtext: string;
}

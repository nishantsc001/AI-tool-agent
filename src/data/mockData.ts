import { VoiceCallLog, LeadProspect, WorkflowAutomation } from '../types';

export const mockVoiceCallLogs: VoiceCallLog[] = [
  {
    id: 'call-101',
    contactName: 'Marcus Vance',
    phoneNumber: '+1 (555) 234-8901',
    direction: 'outbound',
    type: 'Qualification',
    duration: '2m 45s',
    durationSeconds: 165,
    sentiment: 'positive',
    summary: 'Lead requested pricing for multi-location dental practice. Qualified for Enterprise plan. Booked calendar demo for Tuesday 2 PM.',
    status: 'Completed',
    date: 'Today',
    time: '11:42 AM',
    audioDuration: '2:45',
    transcript: [
      { speaker: 'agent', text: 'Hi Marcus, this is Sarah from Synthetix AI. I noticed you just requested information on our automated patient scheduling voice agent. Is now a good time for a quick 2-minute chat?', timestamp: '0:03' },
      { speaker: 'user', text: 'Yes, hi! We are running 4 dental clinics and our front desk is overwhelmed with missed after-hours calls. Can your AI actually book into our dental software?', timestamp: '0:15' },
      { speaker: 'agent', text: 'Absolutely! Our AI integrates directly with Dentrix, Curve Dental, and standard Google/Outlook calendars to verify open slots, check insurance carrier eligibility, and lock appointments in under 45 seconds.', timestamp: '0:28' },
      { speaker: 'user', text: 'That sounds exactly like what we need. How quickly can we get this deployed?', timestamp: '0:38' },
      { speaker: 'agent', text: 'We usually configure and test the custom voice workflow in 48 hours. I have an opening with our solutions architect on Tuesday at 2:00 PM EST. Would that work for you?', timestamp: '0:49' },
      { speaker: 'user', text: 'Yes, Tuesday at 2:00 PM is great. Send the calendar invite to marcus@vanceclinics.com.', timestamp: '0:56' },
      { speaker: 'agent', text: 'Invite sent to your inbox and a confirmation SMS is on its way. Looking forward to speaking Tuesday Marcus! Have a wonderful day.', timestamp: '1:06' },
    ]
  },
  {
    id: 'call-102',
    contactName: 'Elena Rostova',
    phoneNumber: '+1 (555) 872-3312',
    direction: 'inbound',
    type: 'Booking',
    duration: '3m 12s',
    durationSeconds: 192,
    sentiment: 'positive',
    summary: 'Inbound homeowner inquiring about residential solar incentives from Google Search Ad. Qualified roof age (5 yrs) and electric bill ($280/mo). Scheduled site assessment.',
    status: 'Completed',
    date: 'Today',
    time: '10:15 AM',
    audioDuration: '3:12',
    transcript: [
      { speaker: 'agent', text: 'Thank you for calling SunPeak Energy solutions powered by Synthetix AI. My name is Alex. How may I assist your home energy upgrade today?', timestamp: '0:02' },
      { speaker: 'user', text: 'Hello, I saw your Google Ad about federal tax rebates for solar panels. I want to check if my single-family home in Austin qualifies.', timestamp: '0:14' },
      { speaker: 'agent', text: 'I can quickly check that for you right now Elena! Could you let me know approximately what your average monthly electric bill runs during summer?', timestamp: '0:24' },
      { speaker: 'user', text: 'It is typically between $260 and $300 a month.', timestamp: '0:31' },
      { speaker: 'agent', text: 'At that tier, the federal credits and net-metering program typically cut electricity expenses by 45% to 60%. Our certified engineer can do a 15-minute drone roof scan tomorrow afternoon at 3 PM or Friday at 11 AM. Which do you prefer?', timestamp: '0:48' },
      { speaker: 'user', text: 'Tomorrow at 3 PM works perfectly for me.', timestamp: '0:55' },
      { speaker: 'agent', text: 'Locked in for tomorrow at 3:00 PM. Our engineer David will text you 30 minutes prior. Thank you Elena!', timestamp: '1:05' }
    ]
  },
  {
    id: 'call-103',
    contactName: 'David Sterling',
    phoneNumber: '+1 (555) 491-7620',
    direction: 'outbound',
    type: 'Reactivation',
    duration: '1m 50s',
    durationSeconds: 110,
    sentiment: 'neutral',
    summary: 'Lead had downloaded whitepaper 30 days ago. Outbound AI reached out. Prospect requested updated case studies via email before scheduling.',
    status: 'Completed',
    date: 'Yesterday',
    time: '4:20 PM',
    audioDuration: '1:50',
    transcript: [
      { speaker: 'agent', text: 'Hi David, this is Chloe from Synthetix AI. Following up on the enterprise lead conversion report you checked out last month. Did you have any questions regarding the ads-to-CRM sync?', timestamp: '0:04' },
      { speaker: 'user', text: 'Hi Chloe, we are currently reviewing our Q3 marketing budgets. Can you email me the case studies for B2B fintech companies?', timestamp: '0:18' },
      { speaker: 'agent', text: 'Right away David. I will trigger our fintech automated packet to david@sterlingcap.com with our 3.8x ROAS benchmark study. I will set a reminder to check in next week.', timestamp: '0:32' },
      { speaker: 'user', text: 'Sounds good, thanks Chloe.', timestamp: '0:40' }
    ]
  },
  {
    id: 'call-104',
    contactName: 'Sophia Lin',
    phoneNumber: '+1 (555) 609-1144',
    direction: 'inbound',
    type: 'Support',
    duration: '1m 15s',
    durationSeconds: 75,
    sentiment: 'positive',
    summary: 'Customer called to reschedule onboarding session. AI agent authenticated account and moved meeting to Friday 10 AM.',
    status: 'Completed',
    date: 'Yesterday',
    time: '2:05 PM',
    audioDuration: '1:15',
    transcript: [
      { speaker: 'agent', text: 'Welcome back Sophia! I see your onboarding session is slated for Thursday 9 AM. Are you looking to confirm or adjust your booking?', timestamp: '0:03' },
      { speaker: 'user', text: 'I need to move it to Friday at 10 AM if possible.', timestamp: '0:12' },
      { speaker: 'agent', text: 'One second while I check your specialist team calendar... Done! Your session has been rescheduled to Friday at 10:00 AM EST. Updated Google Meet details have been sent to your email.', timestamp: '0:25' },
      { speaker: 'user', text: 'Awesome, that was so fast. Thank you!', timestamp: '0:32' }
    ]
  }
];

export const mockLeadProspects: LeadProspect[] = [
  {
    id: 'lead-1',
    name: 'Marcus Vance',
    company: 'Vance Dental Group (4 locations)',
    email: 'marcus@vanceclinics.com',
    phone: '+1 (555) 234-8901',
    stage: 'Meeting Booked',
    dealValue: 18500,
    source: 'Google Ads',
    lastActivity: 'AI Voice Call completed: Meeting scheduled for Tue 2 PM',
    notes: 'Requires 4 clinic phone line setups with Dentrix EHR integration. High intent.',
    aiScore: 94,
    channels: ['voice', 'sms', 'email']
  },
  {
    id: 'lead-2',
    name: 'Elena Rostova',
    company: 'Rostova Properties & Solar',
    email: 'elena@rostovahomes.com',
    phone: '+1 (555) 872-3312',
    stage: 'Qualified',
    dealValue: 24000,
    source: 'Meta Ads',
    lastActivity: 'Site assessment locked; CAPI ad conversion event sent back to Meta',
    notes: 'Inbound ad lead. Converted within 42 seconds of form submission.',
    aiScore: 89,
    channels: ['voice', 'whatsapp', 'email']
  },
  {
    id: 'lead-3',
    name: 'David Sterling',
    company: 'Sterling Capital Advisors',
    email: 'david@sterlingcap.com',
    phone: '+1 (555) 491-7620',
    stage: 'Contacted (Voice)',
    dealValue: 36000,
    source: 'Programmatic SEO',
    lastActivity: 'Outbound AI reactivation call; Fintech case study packet emailed',
    notes: 'Q3 budget review in progress. Nurture sequence active.',
    aiScore: 78,
    channels: ['voice', 'email']
  },
  {
    id: 'lead-4',
    name: 'Rachel Adams',
    company: 'Summit Legal Partners',
    email: 'r.adams@summitlaw.co',
    phone: '+1 (555) 301-4498',
    stage: 'New',
    dealValue: 14000,
    source: 'Website Direct',
    lastActivity: 'Website demo form submitted 3 minutes ago; speed-to-lead queue triggered',
    notes: 'Needs 24/7 intake receptionist for accident law practice to stop losing after-hours clients.',
    aiScore: 91,
    channels: ['voice', 'sms']
  },
  {
    id: 'lead-5',
    name: 'Julian Thorne',
    company: 'Apex Luxury Real Estate',
    email: 'julian@apexrealty.luxury',
    phone: '+1 (555) 772-9901',
    stage: 'Closed Won',
    dealValue: 52000,
    source: 'Google Ads',
    lastActivity: 'Contract signed via DocuSign; automated onboarding sequence dispatched',
    notes: 'Closed in 6 days from initial AI voice outreach. Annual enterprise retainer.',
    aiScore: 98,
    channels: ['voice', 'whatsapp', 'email', 'sms']
  }
];

export const mockWorkflows: WorkflowAutomation[] = [
  {
    id: 'wf-1',
    name: 'Instant Speed-to-Lead Call & SMS Dispatch',
    description: 'When a new lead fills out an Ad form or website widget, trigger an ultra-realistic AI voice call in <45s and send WhatsApp/SMS backup.',
    trigger: 'Webhook: New Lead Received (Google Ads / Meta Ads / Webhook)',
    actionCount: 4,
    status: 'active',
    totalExecuted: 1482,
    successRate: '99.4%',
    lastRun: '4 mins ago',
    steps: [
      { icon: 'Zap', title: 'Lead Enriched & Scored', description: 'AI validates phone, detects company size, scores intent (0-100)' },
      { icon: 'PhoneCall', title: 'Outbound AI Voice Call', description: 'Dials lead within 45 seconds with dynamic context-aware greeting' },
      { icon: 'Calendar', title: 'Live Calendar Booking', description: 'Identifies mutual availability and books slot in CRM' },
      { icon: 'MessageSquare', title: 'Multi-Channel Confirmation', description: 'Sends calendar invite + WhatsApp reminder + SMS summary' }
    ]
  },
  {
    id: 'wf-2',
    name: 'Offline Conversion Feedback Loop (Meta CAPI + Google Ads)',
    description: 'Automatically pushes closed-won and qualified CRM deal values back into Google Ads & Meta Pixel to train ad algorithms for maximum ROAS.',
    trigger: 'CRM Event: Deal Stage changed to "Qualified" or "Closed Won"',
    actionCount: 3,
    status: 'active',
    totalExecuted: 624,
    successRate: '100%',
    lastRun: '12 mins ago',
    steps: [
      { icon: 'CheckCircle2', title: 'Stage Change Detected', description: 'Monitors CRM pipeline transitions to high-value milestones' },
      { icon: 'Share2', title: 'Hash & Match Contact Data', description: 'SHA-256 hashes email, phone, and IP for privacy compliance' },
      { icon: 'TrendingUp', title: 'Post Conversion Value to Ads', description: 'Transmits offline purchase/qualified event to Meta CAPI & Google Ads' }
    ]
  },
  {
    id: 'wf-3',
    name: 'Stalled Prospect AI Reactivation Sequence',
    description: 'Scans pipeline for leads with no reply after 5 days. Initiates conversational voice check-in and dynamic email value-drop.',
    trigger: 'Scheduled Cron: Daily 10:00 AM pipeline audit',
    actionCount: 3,
    status: 'active',
    totalExecuted: 890,
    successRate: '98.1%',
    lastRun: 'Yesterday',
    steps: [
      { icon: 'Clock', title: 'Identify Inactive Leads', description: 'Filters prospects with 5+ days without contact response' },
      { icon: 'PhoneForwarded', title: 'Conversational Voice Touchpoint', description: 'Friendly check-in call with soft reminder of previous interest' },
      { icon: 'Mail', title: 'Personalized Case Study Email', description: 'Sends hyper-targeted industry ROI breakdown' }
    ]
  },
  {
    id: 'wf-4',
    name: 'No-Show Recovery & Auto-Rescheduler',
    description: 'Triggers immediately when a scheduled meeting is marked no-show. AI calls within 5 minutes to offer seamless one-tap reschedule.',
    trigger: 'Calendar Event: Meeting status = "No Show"',
    actionCount: 3,
    status: 'active',
    totalExecuted: 215,
    successRate: '94.8%',
    lastRun: '2 days ago',
    steps: [
      { icon: 'AlertCircle', title: 'No-Show Detected', description: 'Calendar webhook fires when meeting ends with absent attendee' },
      { icon: 'Phone', title: 'Friendly Reschedule Call', description: 'AI agent offers 3 open calendar slots without friction' },
      { icon: 'CalendarCheck', title: 'Update Pipeline & Alerts', description: 'Re-books calendar and updates sales rep Slack channel' }
    ]
  }
];

export const industryDemos = {
  'real-estate': {
    name: 'Real Estate & Property',
    subtitle: 'Qualify buyers, book showings & answer listing inquiries 24/7',
    sampleAudio: 'Hi, I saw your listing for 442 Pine Crest Lane. Is this property still available for a private viewing this Saturday?',
    agentResponse: 'Yes! The 4-bedroom estate on Pine Crest is available. We have private viewing slots open this Saturday at 11:30 AM or 2:00 PM. Are you pre-approved for financing or purchasing all-cash?',
    metrics: { closeRateIncrease: '+42%', responseTime: '< 35s', missedCallsSaved: '98%' }
  },
  'healthcare': {
    name: 'Dental & Healthcare Clinics',
    subtitle: 'Zero missed emergency calls, insurance verification & EHR scheduling',
    sampleAudio: 'Hello, my tooth has been hurting since yesterday. Do you have any emergency appointments open today?',
    agentResponse: 'I am so sorry to hear you are in pain. We reserve emergency slots every day. Dr. Miller can examine you today at 1:45 PM or 4:15 PM. Which time suits you best?',
    metrics: { closeRateIncrease: '+56%', responseTime: '< 20s', missedCallsSaved: '100%' }
  },
  'saas': {
    name: 'B2B SaaS & Tech',
    subtitle: 'Inbound demo scheduling, ICP tier qualification & instant routing',
    sampleAudio: 'We are looking to migrate 150 sales reps from HubSpot to an automated dialer. Can your team handle enterprise SSO and volume discounts?',
    agentResponse: 'Absolutely. We support SAML 2.0 / Okta SSO, custom data residency, and tiered volume discounts for teams over 50 seats. Let me connect you directly with our VP of Sales.',
    metrics: { closeRateIncrease: '+68%', responseTime: '< 15s', missedCallsSaved: '99%' }
  },
  'home-services': {
    name: 'Home Services & HVAC / Solar',
    subtitle: 'Instant dispatch, quote qualification & storm surge call absorption',
    sampleAudio: 'Our AC unit stopped blowing cold air this morning and it is 95 degrees outside. Can someone come out?',
    agentResponse: 'We understand how urgent that is! Our certified HVAC technician is currently in your neighborhood and can arrive between 1:00 PM and 3:00 PM. May I confirm your home address?',
    metrics: { closeRateIncrease: '+74%', responseTime: '< 25s', missedCallsSaved: '100%' }
  },
  'automotive': {
    name: 'Automotive Dealerships',
    subtitle: 'Test drive bookings, service bay appointments & trade-in valuation calls',
    sampleAudio: 'I saw the 2024 Ford F-150 hybrid on your website. Is it still on the lot for a test drive?',
    agentResponse: 'Yes, that F-150 hybrid in Oxford White is on our showroom floor right now. I can set aside the keys for you this afternoon at 4:30 PM. Would you also like a complimentary trade-in appraisal on your current vehicle?',
    metrics: { closeRateIncrease: '+38%', responseTime: '< 30s', missedCallsSaved: '96%' }
  }
};

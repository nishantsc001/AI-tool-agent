import { AIBot, TaskTicket, TicketAvailabilityItem } from '@/types/taskAgents';

export const INITIAL_TICKET_AVAILABILITY: TicketAvailabilityItem[] = [
  {
    id: 'evt-coldplay-2026',
    eventName: 'Coldplay: Music of the Spheres World Tour',
    venue: 'Wembley Stadium',
    city: 'London, UK',
    date: '2026-08-22',
    category: 'Concert',
    status: 'FEW_LEFT',
    availableSeats: 4,
    totalCapacity: 90000,
    startingPrice: 185,
    currency: 'USD',
    lastChecked: 'Just now',
    notes: '4 Lower Tier tickets released due to production layout recalculation.'
  },
  {
    id: 'evt-f1-monaco-2026',
    eventName: 'Formula 1 Monaco Grand Prix 2026',
    venue: 'Circuit de Monaco',
    city: 'Monte Carlo, Monaco',
    date: '2026-05-24',
    category: 'Sports',
    status: 'SOLD_OUT',
    availableSeats: 0,
    totalCapacity: 37000,
    startingPrice: 650,
    currency: 'USD',
    lastChecked: '2m ago',
    notes: 'Standing grandstand completely sold out. Waiting for resale queue opening.'
  },
  {
    id: 'evt-taylor-eras-2026',
    eventName: 'Taylor Swift: The Eras Tour Final Show',
    venue: 'SoFi Stadium',
    city: 'Los Angeles, USA',
    date: '2026-10-18',
    category: 'Concert',
    status: 'WAITLIST',
    availableSeats: 0,
    totalCapacity: 70000,
    startingPrice: 220,
    currency: 'USD',
    lastChecked: '4m ago',
    notes: 'Verified Fan queue open. Next ticket drop scheduled at 10:00 AM PST.'
  },
  {
    id: 'evt-ai-summit-2026',
    eventName: 'Global AI & Frontier Intelligence Summit',
    venue: 'Moscone Center',
    city: 'San Francisco, USA',
    date: '2026-09-15',
    category: 'Conference',
    status: 'AVAILABLE',
    availableSeats: 48,
    totalCapacity: 3500,
    startingPrice: 399,
    currency: 'USD',
    lastChecked: '1m ago',
    notes: 'Early-bird Tier 2 passes active. 15% discount applied.'
  },
  {
    id: 'evt-eurostar-paris-2026',
    eventName: 'Eurostar Express: London St Pancras to Paris Gare du Nord',
    venue: 'Platform 4',
    city: 'London / Paris',
    date: '2026-07-10',
    category: 'Train',
    status: 'AVAILABLE',
    availableSeats: 12,
    totalCapacity: 450,
    startingPrice: 94,
    currency: 'EUR',
    lastChecked: 'Just now',
    notes: 'Standard Premier seat availability verified.'
  }
];

export const INITIAL_BOTS: AIBot[] = [
  {
    id: 'bot-ticket-scout',
    name: 'TicketPulse Scout',
    avatar: '🎟️',
    role: 'ticket-planner',
    description: 'Polls external ticket availability APIs, detects inventory drops, and plans booking actions.',
    systemPrompt: 'You are an elite Smart Ticket Planner. When given an event request or API endpoint, parse event parameters, verify seat availability, evaluate pricing thresholds, and generate an actionable booking blueprint with high priority.',
    capabilities: [
      'Live Ticket Availability API polling',
      'Inventory drop threshold triggers',
      'Smart ticket breakdown & pricing checks',
      'Instant P1 booking task creation'
    ],
    status: 'active',
    themeColor: '#3B82F6', // Blue
    apiIntegration: {
      enabled: true,
      endpointUrl: '/api/tickets/availability',
      method: 'GET',
      pollingIntervalSeconds: 30,
      queryParams: { eventId: 'evt-coldplay-2026' },
      triggerCondition: 'availableSeats > 0',
      lastSyncedAt: '2026-11-22T08:30:00Z',
      lastResponseSnippet: '{"status":"FEW_LEFT","availableSeats":4,"startingPrice":185}',
      status: 'connected'
    },
    tasksCompleted: 42,
    activeTasksCount: 2,
    createdAt: '2026-11-01'
  },
  {
    id: 'bot-action-strategist',
    name: 'WorkflowNova',
    avatar: '⚡',
    role: 'action-tracker',
    description: 'Turns goals and tickets into structured sequential checklists, tracking live milestones.',
    systemPrompt: 'You are an Action Planner and Tracker. You break down user tasks into discrete, verifiable milestones with clear dependencies, tracking completion progress from 0% to 100%.',
    capabilities: [
      'Milestone decomposition',
      'Step-by-step progress tracking',
      'Bottleneck detection',
      'Automated step execution'
    ],
    status: 'active',
    themeColor: '#10B981', // Emerald
    tasksCompleted: 68,
    activeTasksCount: 3,
    createdAt: '2026-11-03'
  },
  {
    id: 'bot-pending-sentinel',
    name: 'QueueGuard Sentinel',
    avatar: '⏳',
    role: 'pending-sentinel',
    description: 'Monitors pending queues, warns of expiring tickets/deadlines, and resolves blockers.',
    systemPrompt: 'You are a Pending Tasks Sentinel. Keep a watchful eye over pending items, detect idle blockers, auto-reprioritize urgent tasks, and ping the user before ticket windows close.',
    capabilities: [
      'Pending queue audit',
      'Deadline warning system',
      'Automated follow-up nudges',
      'Task reprioritization'
    ],
    status: 'active',
    themeColor: '#F59E0B', // Amber
    tasksCompleted: 35,
    activeTasksCount: 2,
    createdAt: '2026-11-05'
  },
  {
    id: 'bot-outcome-analyzer',
    name: 'InsightEngine AI',
    avatar: '📈',
    role: 'outcome-analyzer',
    description: 'Evaluates task outcomes, measures velocity, calculates time saved, and recommends optimizations.',
    systemPrompt: 'You are an Outcome & Retrospective Analyzer. Analyze completed workflows, compare estimated vs actual time, compute efficiency scores, and generate crisp executive takeaways.',
    capabilities: [
      'Post-task retrospective scoring',
      'Time saved quantification',
      'Bottleneck root-cause diagnosis',
      'Actionable productivity recommendations'
    ],
    status: 'idle',
    themeColor: '#8B5CF6', // Purple
    tasksCompleted: 89,
    activeTasksCount: 1,
    createdAt: '2026-11-02'
  }
];

export const INITIAL_TASKS: TaskTicket[] = [
  {
    id: 'task-1',
    title: 'Monitor & Secure 2 Wembley Coldplay Tickets under $200',
    description: 'AI Bot actively querying live Wembley Stadium inventory. Snag 2 lower-tier seats as soon as seats release.',
    category: 'ticket-booking',
    priority: 'p1-urgent',
    status: 'in-progress',
    assignedBotId: 'bot-ticket-scout',
    assignedBotName: 'TicketPulse Scout',
    assignedBotAvatar: '🎟️',
    dueDate: '2026-08-20',
    apiData: {
      endpoint: '/api/tickets/availability?id=evt-coldplay-2026',
      targetEventId: 'evt-coldplay-2026',
      currentStatus: 'FEW_LEFT',
      availableCount: 4,
      price: '$185',
      rawSummary: '4 Lower Tier tickets available ($185 each). Criteria matched!',
      lastChecked: 'Just now'
    },
    actionPlan: {
      progress: 60,
      steps: [
        {
          id: 'step-1-1',
          title: 'Connect to Ticket Availability API',
          description: 'Establish live polling loop on Wembley ticketing cluster.',
          status: 'completed',
          requiresApiCheck: true,
          order: 1,
          completedAt: '10:15 AM',
          logOutput: '200 OK: Polling initialized.'
        },
        {
          id: 'step-1-2',
          title: 'Detect seat threshold criteria (>= 2 seats, <= $200)',
          description: 'Verified 4 seats at $185. Trigger condition SATISFIED.',
          status: 'completed',
          requiresApiCheck: true,
          order: 2,
          completedAt: '10:16 AM',
          logOutput: 'Condition met: 4 seats found @ $185 USD.'
        },
        {
          id: 'step-1-3',
          title: 'Generate Quick-Checkout Cart Reservation',
          description: 'Prepare ticket reservation token and hold seats for 10 minutes.',
          status: 'running',
          order: 3,
          logOutput: 'Holding 2 seats in Cart #TX-90214...'
        },
        {
          id: 'step-1-4',
          title: 'Dispatch Instant Notification to User',
          description: 'Alert user via SMS/Push to confirm final 1-click authorization.',
          status: 'pending',
          order: 4
        },
        {
          id: 'step-1-5',
          title: 'Confirm e-Tickets & Save to Wallet',
          description: 'Receive digital passes and archive confirmation QR code.',
          status: 'pending',
          order: 5
        }
      ]
    },
    createdAt: '2026-11-22T08:00:00Z',
    updatedAt: '2026-11-22T08:25:00Z'
  },
  {
    id: 'task-2',
    title: 'Waitlist Alert: Monaco Grand Prix Grandstand Resale',
    description: 'Monitor sold-out Monaco F1 tickets. Notify instantly when official resale portal activates release batches.',
    category: 'ticket-booking',
    priority: 'p2-high',
    status: 'pending',
    assignedBotId: 'bot-pending-sentinel',
    assignedBotName: 'QueueGuard Sentinel',
    assignedBotAvatar: '⏳',
    dueDate: '2026-05-20',
    apiData: {
      endpoint: '/api/tickets/availability?id=evt-f1-monaco-2026',
      targetEventId: 'evt-f1-monaco-2026',
      currentStatus: 'SOLD_OUT',
      availableCount: 0,
      price: '$650',
      rawSummary: 'Currently Sold Out. Polling every 60s for batch drops.',
      lastChecked: '2m ago'
    },
    actionPlan: {
      progress: 25,
      steps: [
        {
          id: 'step-2-1',
          title: 'Set up circuit resale webhook listener',
          description: 'Monitor Monaco ACM resale API stream.',
          status: 'completed',
          order: 1,
          completedAt: 'Yesterday',
          logOutput: 'Webhook listener active.'
        },
        {
          id: 'step-2-2',
          title: 'Poll inventory state periodically',
          description: 'Current status: 0 seats. Sentinel standing by.',
          status: 'pending',
          requiresApiCheck: true,
          order: 2
        },
        {
          id: 'step-2-3',
          title: 'Auto-reserve first available pair',
          description: 'Lock tickets if starting price <= $700.',
          status: 'pending',
          order: 3
        }
      ]
    },
    createdAt: '2026-11-21T14:30:00Z',
    updatedAt: '2026-11-22T07:15:00Z'
  },
  {
    id: 'task-3',
    title: 'Structure Q3 Quarterly Business Review Plan & Deck',
    description: 'Break down stakeholder meetings, financial audit, slides synthesis, and leadership rehearsal.',
    category: 'workflow',
    priority: 'p3-medium',
    status: 'in-progress',
    assignedBotId: 'bot-action-strategist',
    assignedBotName: 'WorkflowNova',
    assignedBotAvatar: '⚡',
    dueDate: '2026-11-30',
    actionPlan: {
      progress: 50,
      steps: [
        {
          id: 'step-3-1',
          title: 'Aggregate revenue & churn numbers from Stripe/CRM',
          description: 'Pull quarterly ARR metrics and net retention statistics.',
          status: 'completed',
          order: 1,
          completedAt: '9:30 AM',
          logOutput: 'Financial summary sheet compiled.'
        },
        {
          id: 'step-3-2',
          title: 'Draft 10-slide executive overview outline',
          description: 'Core focus: product expansion, operational efficiency, enterprise pipeline.',
          status: 'completed',
          order: 2,
          completedAt: '10:00 AM',
          logOutput: 'Slide deck narrative locked.'
        },
        {
          id: 'step-3-3',
          title: 'Sync with Department Leads on pending blockers',
          description: 'Collect bullet points on engineering milestones and hiring needs.',
          status: 'running',
          order: 3
        },
        {
          id: 'step-3-4',
          title: 'Final leadership dry-run presentation',
          description: '30-minute walkthrough scheduled for Friday.',
          status: 'pending',
          order: 4
        }
      ]
    },
    createdAt: '2026-11-20T10:00:00Z',
    updatedAt: '2026-11-22T08:10:00Z'
  },
  {
    id: 'task-4',
    title: 'Book AI Summit Early-Bird Passes & Hotel Package',
    description: 'Procured 2 early bird passes for San Francisco Summit and generated expense audit.',
    category: 'ticket-booking',
    priority: 'p3-medium',
    status: 'completed',
    assignedBotId: 'bot-outcome-analyzer',
    assignedBotName: 'InsightEngine AI',
    assignedBotAvatar: '📈',
    dueDate: '2026-09-01',
    apiData: {
      endpoint: '/api/tickets/availability?id=evt-ai-summit-2026',
      targetEventId: 'evt-ai-summit-2026',
      currentStatus: 'AVAILABLE',
      availableCount: 48,
      price: '$399',
      rawSummary: 'Purchased 2 passes at $399 each. Confirmation #AIS-8819.',
      lastChecked: 'Earlier today'
    },
    actionPlan: {
      progress: 100,
      steps: [
        {
          id: 'step-4-1',
          title: 'Query Event Ticketing API for Tier 2 discount',
          description: 'Verified $399 early bird pricing is active.',
          status: 'completed',
          order: 1,
          completedAt: 'Yesterday 14:00'
        },
        {
          id: 'step-4-2',
          title: 'Complete corporate invoice checkout',
          description: 'Expense logged under 2026 Training & Events.',
          status: 'completed',
          order: 2,
          completedAt: 'Yesterday 14:15'
        },
        {
          id: 'step-4-3',
          title: 'Calendar invites sync to attendees',
          description: 'Added keynotes to team Google Calendar.',
          status: 'completed',
          order: 3,
          completedAt: 'Yesterday 14:20'
        }
      ]
    },
    outcome: {
      evaluatedAt: '2026-11-22T08:10:00Z',
      score: 96,
      summary: 'Task executed flawlessly. Captured Tier-2 early bird tickets before price hike, saving $150/pass ($300 total).',
      timeSavedMinutes: 85,
      bottlenecksIdentified: [
        'Manual expense categorization took 12m longer than automated receipt parsing.'
      ],
      keyRecommendations: [
        'Connect corporate card virtual card API for 0-click automated pass purchases.',
        'Schedule flight price tracker bot 90 days prior to conference date.'
      ],
      efficiencyGrade: 'A+'
    },
    createdAt: '2026-11-21T09:00:00Z',
    updatedAt: '2026-11-22T08:10:00Z'
  }
];

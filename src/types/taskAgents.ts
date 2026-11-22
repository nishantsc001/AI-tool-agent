export type BotRole = 
  | 'ticket-planner' 
  | 'action-tracker' 
  | 'pending-sentinel' 
  | 'outcome-analyzer' 
  | 'custom';

export interface BotApiIntegration {
  enabled: boolean;
  endpointUrl: string;
  method: 'GET' | 'POST';
  headers?: Record<string, string>;
  pollingIntervalSeconds?: number;
  queryParams?: Record<string, string>;
  triggerCondition?: string; // e.g. "availableSeats > 0", "status == 'AVAILABLE'"
  lastSyncedAt?: string;
  lastResponseSnippet?: string;
  status: 'idle' | 'syncing' | 'connected' | 'error';
  errorMessage?: string;
}

export interface AIBot {
  id: string;
  name: string;
  avatar: string; // Emoji or icon key
  role: BotRole;
  description: string;
  systemPrompt: string;
  capabilities: string[];
  status: 'active' | 'idle' | 'running';
  apiIntegration?: BotApiIntegration;
  tasksCompleted: number;
  activeTasksCount: number;
  createdAt: string;
  themeColor: string;
}

export type TaskPriority = 'p1-urgent' | 'p2-high' | 'p3-medium' | 'p4-low';
export type TaskStatus = 'inbox' | 'pending' | 'in-progress' | 'blocked' | 'completed';
export type TaskCategory = 'ticket-booking' | 'workflow' | 'reminder' | 'research' | 'support' | 'personal';

export interface ActionPlanStep {
  id: string;
  title: string;
  description: string;
  status: 'pending' | 'running' | 'completed' | 'failed' | 'skipped';
  requiresApiCheck?: boolean;
  order: number;
  completedAt?: string;
  logOutput?: string;
}

export interface TaskOutcome {
  evaluatedAt: string;
  score: number; // 0 to 100
  summary: string;
  timeSavedMinutes: number;
  bottlenecksIdentified: string[];
  keyRecommendations: string[];
  efficiencyGrade: 'A+' | 'A' | 'B' | 'C' | 'D';
}

export interface TaskTicket {
  id: string;
  title: string;
  description: string;
  category: TaskCategory;
  priority: TaskPriority;
  status: TaskStatus;
  assignedBotId: string;
  assignedBotName: string;
  assignedBotAvatar: string;
  dueDate?: string;
  apiData?: {
    endpoint?: string;
    currentStatus: string;
    availableCount?: number;
    price?: string;
    targetEventId?: string;
    rawSummary?: string;
    lastChecked?: string;
  };
  actionPlan: {
    steps: ActionPlanStep[];
    progress: number; // 0 to 100
  };
  outcome?: TaskOutcome;
  createdAt: string;
  updatedAt: string;
}

export interface TicketAvailabilityItem {
  id: string;
  eventName: string;
  venue: string;
  city: string;
  date: string;
  category: 'Concert' | 'Flight' | 'Sports' | 'Conference' | 'Train';
  status: 'AVAILABLE' | 'FEW_LEFT' | 'SOLD_OUT' | 'WAITLIST';
  availableSeats: number;
  totalCapacity: number;
  startingPrice: number;
  currency: string;
  lastChecked: string;
  notes?: string;
}

export interface OutcomeAnalyticsSummary {
  totalTasks: number;
  completedTasks: number;
  pendingTasks: number;
  activeBots: number;
  averageVelocityMinutes: number;
  totalTimeSavedHours: number;
  successRatePercentage: number;
  apiAvailabilityDetections: number;
}

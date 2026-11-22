'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { 
  Bot, 
  Sparkles, 
  Ticket, 
  Activity, 
  TrendingUp, 
  ArrowLeft, 
  Zap, 
  CheckCircle2, 
  AlertCircle 
} from 'lucide-react';
import { 
  AIBot, 
  TaskTicket, 
  TicketAvailabilityItem, 
  OutcomeAnalyticsSummary 
} from '@/types/taskAgents';
import { 
  INITIAL_BOTS, 
  INITIAL_TASKS, 
  INITIAL_TICKET_AVAILABILITY 
} from '@/data/taskAgentsInitialData';

import TaskAgentsHeader from '@/components/task-agents/TaskAgentsHeader';
import BotDeck from '@/components/task-agents/BotDeck';
import TaskBoardView from '@/components/task-agents/TaskBoardView';
import TicketAvailabilityMonitor from '@/components/task-agents/TicketAvailabilityMonitor';
import OutcomeAnalyzerView from '@/components/task-agents/OutcomeAnalyzerView';
import CreateBotModal from '@/components/task-agents/CreateBotModal';
import SmartTicketPlannerModal from '@/components/task-agents/SmartTicketPlannerModal';
import ActionPlannerDrawer from '@/components/task-agents/ActionPlannerDrawer';

export default function TaskAgentsPage() {
  // State
  const [bots, setBots] = useState<AIBot[]>(INITIAL_BOTS);
  const [tasks, setTasks] = useState<TaskTicket[]>(INITIAL_TASKS);
  const [tickets, setTickets] = useState<TicketAvailabilityItem[]>(INITIAL_TICKET_AVAILABILITY);
  
  // Navigation & View State
  const [activeTab, setActiveTab] = useState<'board' | 'bots' | 'tickets' | 'analytics'>('board');
  const [selectedBotFilter, setSelectedBotFilter] = useState<string | null>(null);
  const [apiConnected, setApiConnected] = useState(true);

  // Modals & Drawers
  const [isCreateBotOpen, setIsCreateBotOpen] = useState(false);
  const [isSmartPlannerOpen, setIsSmartPlannerOpen] = useState(false);
  const [selectedTaskForDrawer, setSelectedTaskForDrawer] = useState<TaskTicket | null>(null);

  // Interactive Execution States
  const [runningBotId, setRunningBotId] = useState<string | null>(null);
  const [checkingTaskId, setCheckingTaskId] = useState<string | null>(null);
  const [isSimulatingDrop, setIsSimulatingDrop] = useState(false);
  const [flashMessage, setFlashMessage] = useState<{ text: string; type: 'success' | 'info' | 'warning' } | null>(null);

  // Persistent storage hydration
  useEffect(() => {
    try {
      const storedBots = localStorage.getItem('taskorbit_bots');
      const storedTasks = localStorage.getItem('taskorbit_tasks');
      if (storedBots) setBots(JSON.parse(storedBots));
      if (storedTasks) setTasks(JSON.parse(storedTasks));
    } catch (e) {
      console.warn('LocalStorage hydration failed:', e);
    }
  }, []);

  // Save to localStorage when state changes
  useEffect(() => {
    try {
      localStorage.setItem('taskorbit_bots', JSON.stringify(bots));
      localStorage.setItem('taskorbit_tasks', JSON.stringify(tasks));
    } catch (e) {
      console.warn('LocalStorage save failed:', e);
    }
  }, [bots, tasks]);

  // Fetch live ticket availability from internal API endpoint
  const fetchTickets = async () => {
    try {
      const res = await fetch('/api/tickets/availability');
      if (res.ok) {
        const data = await res.json();
        if (data.tickets) {
          setTickets(data.tickets);
          setApiConnected(true);
        }
      }
    } catch (err) {
      console.error('Failed to fetch ticket availability:', err);
      setApiConnected(false);
    }
  };

  useEffect(() => {
    fetchTickets();
  }, []);

  // Trigger simulated flash drop
  const handleSimulateTicketDrop = async (targetEventId?: string) => {
    setIsSimulatingDrop(true);
    try {
      const res = await fetch('/api/tickets/availability', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          eventId: targetEventId,
          action: targetEventId ? 'drop' : 'simulate-random-drop',
          seats: 6
        })
      });

      if (res.ok) {
        const data = await res.json();
        if (data.allTickets) {
          setTickets(data.allTickets);
        }

        const eventName = data.event?.eventName || 'Ticket Portal';
        setFlashMessage({
          text: `⚡ FLASH DROP DETECTED: 6 seats released for ${eventName}! Autonomous bots notified.`,
          type: 'success'
        });

        // Update any tasks that are monitoring this event
        if (data.event) {
          setTasks((prevTasks) =>
            prevTasks.map((t) => {
              if (t.apiData?.targetEventId === data.event.id) {
                return {
                  ...t,
                  status: 'in-progress',
                  apiData: {
                    endpoint: t.apiData?.endpoint || '/api/tickets/availability',
                    targetEventId: data.event.id,
                    currentStatus: 'FEW_LEFT',
                    availableCount: data.event.availableSeats,
                    rawSummary: `LIVE DROP: ${data.event.availableSeats} seats released! Ready to execute hold.`,
                    lastChecked: 'Just now'
                  }
                };
              }
              return t;
            })
          );
        }

        setTimeout(() => setFlashMessage(null), 6000);
      }
    } catch (err) {
      console.error('Simulate drop error:', err);
    } finally {
      setIsSimulatingDrop(false);
    }
  };

  // Bot creation handler
  const handleCreateBot = (newBot: AIBot) => {
    setBots((prev) => [newBot, ...prev]);
    setFlashMessage({
      text: `🤖 AI Bot "${newBot.name}" successfully deployed to fleet!`,
      type: 'success'
    });
    setTimeout(() => setFlashMessage(null), 4000);
  };

  // Task creation handler
  const handleTaskCreated = (newTask: TaskTicket) => {
    setTasks((prev) => [newTask, ...prev]);
    setBots((prev) =>
      prev.map((b) =>
        b.id === newTask.assignedBotId
          ? { ...b, activeTasksCount: b.activeTasksCount + 1 }
          : b
      )
    );
    setFlashMessage({
      text: `🎫 Smart Ticket "${newTask.title}" generated and assigned to ${newTask.assignedBotName}!`,
      type: 'success'
    });
    setTimeout(() => setFlashMessage(null), 4000);
  };

  // Task update handler
  const handleUpdateTask = (updatedTask: TaskTicket) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === updatedTask.id ? updatedTask : t))
    );
    if (selectedTaskForDrawer?.id === updatedTask.id) {
      setSelectedTaskForDrawer(updatedTask);
    }
  };

  // Task delete handler
  const handleDeleteTask = (taskId: string) => {
    setTasks((prev) => prev.filter((t) => t.id !== taskId));
    if (selectedTaskForDrawer?.id === taskId) {
      setSelectedTaskForDrawer(null);
    }
  };

  // Run Bot Trigger
  const handleRunBot = async (botId: string) => {
    setRunningBotId(botId);
    try {
      const targetBot = bots.find((b) => b.id === botId);
      // Simulate bot reasoning cycle
      await new Promise((r) => setTimeout(r, 1000));

      // Refresh ticket state if it's a ticket scout bot
      if (targetBot?.role === 'ticket-planner') {
        await fetchTickets();
      }

      setFlashMessage({
        text: `⚡ ${targetBot?.name || 'AI Bot'} executed operational cycle. All connected tasks synchronized.`,
        type: 'info'
      });
      setTimeout(() => setFlashMessage(null), 4000);
    } finally {
      setRunningBotId(null);
    }
  };

  // Check API for a specific task
  const handleCheckApiForTask = async (task: TaskTicket) => {
    setCheckingTaskId(task.id);
    try {
      const res = await fetch('/api/bots/execute', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'check-api',
          task
        })
      });

      if (res.ok) {
        const data = await res.json();
        const updatedTask: TaskTicket = {
          ...task,
          apiData: task.apiData ? {
            ...task.apiData,
            currentStatus: data.status,
            availableCount: data.availableSeats,
            rawSummary: data.rawSummary,
            lastChecked: 'Just now'
          } : undefined,
          updatedAt: new Date().toISOString()
        };

        handleUpdateTask(updatedTask);

        setFlashMessage({
          text: `📡 API Response: ${data.rawSummary}`,
          type: 'info'
        });
        setTimeout(() => setFlashMessage(null), 4000);
      }
    } catch (err) {
      console.error('Check API error:', err);
    } finally {
      setCheckingTaskId(null);
    }
  };

  // Run Outcome Analyzer for a task
  const handleRunOutcomeAnalyzer = async (task: TaskTicket) => {
    try {
      const targetBot = bots.find((b) => b.role === 'outcome-analyzer') || bots[0];

      const res = await fetch('/api/bots/execute', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'analyze-outcome',
          task,
          bot: targetBot
        })
      });

      if (res.ok) {
        const data = await res.json();
        if (data.outcome) {
          const updatedTask: TaskTicket = {
            ...task,
            status: 'completed',
            outcome: data.outcome,
            updatedAt: new Date().toISOString()
          };

          handleUpdateTask(updatedTask);

          setFlashMessage({
            text: `📈 Outcome Analysis complete: Grade ${data.outcome.efficiencyGrade} (${data.outcome.score}%) · ${data.outcome.timeSavedMinutes}m saved!`,
            type: 'success'
          });
          setTimeout(() => setFlashMessage(null), 5000);
        }
      }
    } catch (err) {
      console.error('Analyzer error:', err);
    }
  };

  // 1-Click Track Event from Ticket Monitor
  const handleTrackEventWithBot = (item: TicketAvailabilityItem) => {
    setIsSmartPlannerOpen(true);
  };

  // Calculate aggregated stats
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter((t) => t.status === 'completed').length;
  const pendingTasks = tasks.filter((t) => t.status === 'pending').length;
  const activeBots = bots.filter((b) => b.status === 'active').length;
  const totalTimeSavedHours = Math.round(
    tasks.reduce((acc, t) => acc + (t.outcome?.timeSavedMinutes || 25), 0) / 60
  );
  const successRatePercentage = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) || 92 : 94;

  const stats: OutcomeAnalyticsSummary = {
    totalTasks,
    completedTasks,
    pendingTasks,
    activeBots,
    averageVelocityMinutes: 18,
    totalTimeSavedHours: totalTimeSavedHours > 0 ? totalTimeSavedHours : 8,
    successRatePercentage,
    apiAvailabilityDetections: 14
  };

  return (
    <div className="min-h-screen bg-[#0D0F12] text-foreground flex flex-col selection:bg-blue-600 selection:text-white">
      {/* Top App Header with Navigation Tabs */}
      <TaskAgentsHeader
        stats={stats}
        onOpenCreateBot={() => setIsCreateBotOpen(true)}
        onOpenSmartPlanner={() => setIsSmartPlannerOpen(true)}
        onSimulateTicketDrop={() => handleSimulateTicketDrop()}
        isSimulatingDrop={isSimulatingDrop}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        apiConnected={apiConnected}
      />

      {/* Live Toast / Flash Message Notification */}
      {flashMessage && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-3">
          <div className={`p-3 rounded-xl border text-xs flex items-center justify-between shadow-lg transition-all animate-in fade-in slide-in-from-top-2 duration-200 ${
            flashMessage.type === 'success'
              ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
              : flashMessage.type === 'warning'
              ? 'bg-amber-500/10 border-amber-500/30 text-amber-300'
              : 'bg-blue-500/10 border-blue-500/30 text-blue-300'
          }`}>
            <div className="flex items-center gap-2 font-medium">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-current opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-current"></span>
              </span>
              <span>{flashMessage.text}</span>
            </div>
            <button
              onClick={() => setFlashMessage(null)}
              className="text-gray-400 hover:text-white text-xs cursor-pointer ml-3"
            >
              Dismiss
            </button>
          </div>
        </div>
      )}

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        {/* Tab 1: Task Board (Kanban, List, Smart Ticket Planner) */}
        {activeTab === 'board' && (
          <div className="space-y-6">
            {/* Quick Hero Banner */}
            <div className="p-4 rounded-xl border border-[#232730] bg-gradient-to-r from-[#14171D] via-[#161B24] to-[#101318] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-base font-bold text-white flex items-center gap-2">
                  <Activity className="w-4 h-4 text-blue-400" />
                  Autonomous Task & Ticket Management
                </h2>
                <p className="text-xs text-gray-400 mt-0.5">
                  Track simple everyday tasks, smart ticket breakdowns, and pending work with active API listeners.
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setIsSmartPlannerOpen(true)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-blue-600 hover:bg-blue-500 text-white transition-all shadow-md shadow-blue-600/20 cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Smart Ticket Planner</span>
                </button>
              </div>
            </div>

            {/* Task Board Component */}
            <TaskBoardView
              tasks={tasks}
              onSelectTask={(task) => setSelectedTaskForDrawer(task)}
              onUpdateTask={handleUpdateTask}
              onDeleteTask={handleDeleteTask}
              onCheckApiForTask={handleCheckApiForTask}
              onRunOutcomeAnalyzer={handleRunOutcomeAnalyzer}
              selectedBotFilter={selectedBotFilter}
              checkingTaskId={checkingTaskId}
            />
          </div>
        )}

        {/* Tab 2: AI Bot Fleet */}
        {activeTab === 'bots' && (
          <BotDeck
            bots={bots}
            onOpenCreateBot={() => setIsCreateBotOpen(true)}
            onRunBot={handleRunBot}
            onSelectBotForFiltering={(botId) => {
              setSelectedBotFilter(botId);
              if (botId) setActiveTab('board');
            }}
            selectedBotFilter={selectedBotFilter}
            runningBotId={runningBotId}
          />
        )}

        {/* Tab 3: Live Ticket Availability API */}
        {activeTab === 'tickets' && (
          <TicketAvailabilityMonitor
            tickets={tickets}
            onRefresh={fetchTickets}
            onSimulateDrop={handleSimulateTicketDrop}
            isSimulating={isSimulatingDrop}
            onTrackEventWithBot={handleTrackEventWithBot}
          />
        )}

        {/* Tab 4: Outcome & Analyzer */}
        {activeTab === 'analytics' && (
          <OutcomeAnalyzerView
            tasks={tasks}
            stats={stats}
            onRunAnalysisForTask={handleRunOutcomeAnalyzer}
          />
        )}
      </main>

      {/* Modals & Drawers */}
      <CreateBotModal
        isOpen={isCreateBotOpen}
        onClose={() => setIsCreateBotOpen(false)}
        onCreateBot={handleCreateBot}
      />

      <SmartTicketPlannerModal
        isOpen={isSmartPlannerOpen}
        onClose={() => setIsSmartPlannerOpen(false)}
        bots={bots}
        onTaskCreated={handleTaskCreated}
      />

      <ActionPlannerDrawer
        task={selectedTaskForDrawer}
        isOpen={Boolean(selectedTaskForDrawer)}
        onClose={() => setSelectedTaskForDrawer(null)}
        onUpdateTask={handleUpdateTask}
        onRunOutcomeAnalyzer={handleRunOutcomeAnalyzer}
      />
    </div>
  );
}

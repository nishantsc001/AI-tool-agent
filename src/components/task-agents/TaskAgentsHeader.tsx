'use client';

import React from 'react';
import Link from 'next/link';
import { 
  Bot, 
  Sparkles, 
  PlusCircle, 
  Zap, 
  Ticket, 
  Activity, 
  Clock, 
  TrendingUp, 
  RefreshCw,
  Sliders,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import { OutcomeAnalyticsSummary } from '@/types/taskAgents';

interface TaskAgentsHeaderProps {
  stats: OutcomeAnalyticsSummary;
  onOpenCreateBot: () => void;
  onOpenSmartPlanner: () => void;
  onSimulateTicketDrop: () => void;
  isSimulatingDrop: boolean;
  activeTab: 'board' | 'bots' | 'tickets' | 'analytics';
  setActiveTab: (tab: 'board' | 'bots' | 'tickets' | 'analytics') => void;
  apiConnected: boolean;
}

export default function TaskAgentsHeader({
  stats,
  onOpenCreateBot,
  onOpenSmartPlanner,
  onSimulateTicketDrop,
  isSimulatingDrop,
  activeTab,
  setActiveTab,
  apiConnected,
}: TaskAgentsHeaderProps) {
  return (
    <header className="border-b border-[#232730] bg-[#0D0F12]/95 backdrop-blur-md sticky top-0 z-30">
      {/* Top Notification / Banner */}
      <div className="bg-gradient-to-r from-blue-900/30 via-emerald-900/20 to-purple-900/30 border-b border-[#232730] px-4 py-1.5 text-xs text-gray-300 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="flex h-2 w-2 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          <span className="font-medium text-emerald-400">Agent Flow Engine Active:</span>
          <span>Autonomous ticket availability polling, action planning & outcome telemetry online.</span>
        </div>
        <div className="flex items-center gap-4 hidden sm:flex">
          <span className="text-gray-400">API Endpoint: <code className="text-blue-400 bg-blue-950/60 px-1.5 py-0.5 rounded text-[11px]">/api/tickets/availability</code></span>
          <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11px] ${apiConnected ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30' : 'bg-amber-500/10 text-amber-400 border border-amber-500/30'}`}>
            {apiConnected ? <CheckCircle2 className="w-3 h-3" /> : <AlertCircle className="w-3 h-3" />}
            {apiConnected ? 'API Connected' : 'Checking API...'}
          </span>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        {/* Brand & Title */}
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-blue-600 via-indigo-600 to-emerald-500 p-0.5 shadow-lg shadow-blue-500/20 flex items-center justify-center">
            <div className="h-full w-full bg-[#0D0F12] rounded-[10px] flex items-center justify-center">
              <Bot className="w-5 h-5 text-blue-400" />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-lg font-bold tracking-tight text-white flex items-center gap-1.5">
                TaskOrbit AI
                <span className="text-[10px] font-semibold uppercase tracking-wider px-1.5 py-0.5 rounded bg-blue-500/10 text-blue-400 border border-blue-500/20">
                  Agent OS
                </span>
              </h1>
            </div>
            <p className="text-xs text-gray-400">
              Autonomous bots for smart ticket planning, live API tracking, action execution & outcome analysis.
            </p>
          </div>
        </div>

        {/* Global Action CTAs */}
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            onClick={onSimulateTicketDrop}
            disabled={isSimulatingDrop}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-gradient-to-r from-amber-500/20 to-orange-500/20 hover:from-amber-500/30 hover:to-orange-500/30 text-amber-300 border border-amber-500/30 transition-all shadow-sm cursor-pointer disabled:opacity-50"
            title="Simulates a surprise ticket release on the ticket availability API to trigger bots"
          >
            <Zap className={`w-3.5 h-3.5 text-amber-400 ${isSimulatingDrop ? 'animate-spin' : ''}`} />
            <span>{isSimulatingDrop ? 'Triggering Drop...' : 'Simulate Ticket Drop'}</span>
          </button>

          <button
            onClick={onOpenSmartPlanner}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-blue-600 hover:bg-blue-500 text-white shadow-md shadow-blue-600/20 transition-all cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Smart Ticket Planner</span>
          </button>

          <button
            onClick={onOpenCreateBot}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-[#1A1E26] hover:bg-[#232730] text-gray-200 border border-[#333945] transition-all cursor-pointer"
          >
            <PlusCircle className="w-3.5 h-3.5 text-emerald-400" />
            <span>Add AI Bot</span>
          </button>
        </div>
      </div>

      {/* Tabs & Quick Metrics Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-[#1C2028] flex flex-col sm:flex-row sm:items-center sm:justify-between">
        {/* Navigation Tabs */}
        <nav className="flex space-x-1 sm:space-x-4 py-2 overflow-x-auto scrollbar-none" aria-label="Tabs">
          <button
            onClick={() => setActiveTab('board')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all flex items-center gap-1.5 cursor-pointer whitespace-nowrap ${
              activeTab === 'board'
                ? 'bg-blue-600/15 text-blue-400 border border-blue-500/30'
                : 'text-gray-400 hover:text-gray-200 hover:bg-[#14171D]'
            }`}
          >
            <Activity className="w-3.5 h-3.5" />
            <span>Tasks & Tickets ({stats.totalTasks})</span>
            {stats.pendingTasks > 0 && (
              <span className="ml-1 px-1.5 py-0.2 rounded-full text-[10px] bg-amber-500/20 text-amber-300 font-semibold">
                {stats.pendingTasks} pending
              </span>
            )}
          </button>

          <button
            onClick={() => setActiveTab('bots')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all flex items-center gap-1.5 cursor-pointer whitespace-nowrap ${
              activeTab === 'bots'
                ? 'bg-blue-600/15 text-blue-400 border border-blue-500/30'
                : 'text-gray-400 hover:text-gray-200 hover:bg-[#14171D]'
            }`}
          >
            <Bot className="w-3.5 h-3.5" />
            <span>AI Bot Fleet ({stats.activeBots})</span>
          </button>

          <button
            onClick={() => setActiveTab('tickets')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all flex items-center gap-1.5 cursor-pointer whitespace-nowrap ${
              activeTab === 'tickets'
                ? 'bg-blue-600/15 text-blue-400 border border-blue-500/30'
                : 'text-gray-400 hover:text-gray-200 hover:bg-[#14171D]'
            }`}
          >
            <Ticket className="w-3.5 h-3.5" />
            <span>Live Ticket Availability API</span>
            <span className="relative flex h-1.5 w-1.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500"></span>
            </span>
          </button>

          <button
            onClick={() => setActiveTab('analytics')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all flex items-center gap-1.5 cursor-pointer whitespace-nowrap ${
              activeTab === 'analytics'
                ? 'bg-blue-600/15 text-blue-400 border border-blue-500/30'
                : 'text-gray-400 hover:text-gray-200 hover:bg-[#14171D]'
            }`}
          >
            <TrendingUp className="w-3.5 h-3.5" />
            <span>Outcome & Analyzer</span>
            <span className="px-1.5 py-0.2 rounded text-[10px] bg-purple-500/20 text-purple-300 font-semibold">
              96% Score
            </span>
          </button>
        </nav>

        {/* Quick Micro Metric Pills */}
        <div className="hidden lg:flex items-center gap-4 py-2 text-[11px] text-gray-400">
          <div className="flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-blue-400" />
            <span>Time Saved: <strong className="text-gray-200 font-semibold">{stats.totalTimeSavedHours}h</strong></span>
          </div>
          <span className="text-[#333945]">|</span>
          <div className="flex items-center gap-1.5">
            <TrendingUp className="w-3.5 h-3.5 text-emerald-400" />
            <span>Success Rate: <strong className="text-gray-200 font-semibold">{stats.successRatePercentage}%</strong></span>
          </div>
        </div>
      </div>
    </header>
  );
}

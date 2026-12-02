'use client';

import React from 'react';
import { 
  Bot, 
  PlusCircle, 
  Globe, 
  CheckCircle2, 
  Play, 
  Settings2, 
  Activity, 
  Zap, 
  ShieldCheck, 
  ExternalLink,
  ChevronRight,
  Database
} from 'lucide-react';
import { AIBot } from '@/types/taskAgents';

interface BotDeckProps {
  bots: AIBot[];
  onOpenCreateBot: () => void;
  onRunBot: (botId: string) => void;
  onSelectBotForFiltering: (botId: string | null) => void;
  selectedBotFilter: string | null;
  runningBotId: string | null;
}

export default function BotDeck({
  bots,
  onOpenCreateBot,
  onRunBot,
  onSelectBotForFiltering,
  selectedBotFilter,
  runningBotId,
}: BotDeckProps) {
  const getRoleBadge = (role: AIBot['role']) => {
    switch (role) {
      case 'ticket-planner':
        return { label: 'Ticket Planner', color: 'bg-blue-500/10 text-blue-400 border-blue-500/30' };
      case 'action-tracker':
        return { label: 'Action Tracker', color: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30' };
      case 'pending-sentinel':
        return { label: 'Pending Sentinel', color: 'bg-amber-500/10 text-amber-400 border-amber-500/30' };
      case 'outcome-analyzer':
        return { label: 'Outcome Analyzer', color: 'bg-purple-500/10 text-purple-400 border-purple-500/30' };
      default:
        return { label: 'Custom Agent', color: 'bg-gray-500/10 text-gray-400 border-gray-500/30' };
    }
  };

  return (
    <div className="space-y-4">
      {/* Deck Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h2 className="text-base font-bold text-white flex items-center gap-2">
            <Bot className="w-4 h-4 text-blue-400" />
            Configured AI Bot Fleet ({bots.length})
          </h2>
          <p className="text-xs text-gray-400">
            Specialized autonomous bots equipped with API connectors, step-by-step reasoning & task workflows.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {selectedBotFilter && (
            <button
              onClick={() => onSelectBotForFiltering(null)}
              className="text-xs text-blue-400 hover:text-blue-300 underline cursor-pointer"
            >
              Clear filter
            </button>
          )}
          <button
            onClick={onOpenCreateBot}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-emerald-600 hover:bg-emerald-500 text-white transition-all shadow-md shadow-emerald-600/20 cursor-pointer"
          >
            <PlusCircle className="w-3.5 h-3.5" />
            <span>Create New AI Bot</span>
          </button>
        </div>
      </div>

      {/* Grid of Bots */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {bots.map((bot) => {
          const roleBadge = getRoleBadge(bot.role);
          const isRunning = runningBotId === bot.id;
          const isSelected = selectedBotFilter === bot.id;

          return (
            <div
              key={bot.id}
              className={`group relative rounded-xl border p-4 transition-all duration-200 flex flex-col justify-between ${
                isSelected
                  ? 'border-blue-500 bg-[#161B24] ring-1 ring-blue-500/40 shadow-lg shadow-blue-500/10'
                  : 'border-[#344056] bg-[#20293A] hover:border-[#333945] hover:bg-[#181C24]'
              }`}
            >
              <div>
                {/* Bot Top Row */}
                <div className="flex items-start justify-between gap-2 mb-3">
                  <div className="flex items-center gap-2.5">
                    <div 
                      className="h-10 w-10 rounded-xl flex items-center justify-center text-xl shadow-inner border border-[#333945]"
                      style={{ backgroundColor: `${bot.themeColor}15` }}
                    >
                      {bot.avatar}
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-white group-hover:text-blue-400 transition-colors">
                        {bot.name}
                      </h3>
                      <span className={`inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-medium border ${roleBadge.color}`}>
                        {roleBadge.label}
                      </span>
                    </div>
                  </div>

                  {/* Status Indicator */}
                  <span className="flex items-center gap-1 text-[11px] font-medium text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    Active
                  </span>
                </div>

                {/* Description */}
                <p className="text-xs text-gray-400 mb-3 line-clamp-2 leading-relaxed">
                  {bot.description}
                </p>

                {/* API Integration Badge / Callout */}
                {bot.apiIntegration?.enabled ? (
                  <div className="mb-3.5 p-2 rounded-lg bg-[#0E1116] border border-[#344056] space-y-1">
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="text-gray-400 flex items-center gap-1">
                        <Database className="w-3 h-3 text-blue-400" />
                        API Attached:
                      </span>
                      <span className="text-emerald-400 text-[10px] font-mono">Live 200 OK</span>
                    </div>
                    <div className="text-[10px] font-mono text-gray-300 truncate bg-[#161B22] px-1.5 py-0.5 rounded border border-[#344056]">
                      {bot.apiIntegration.endpointUrl}
                    </div>
                    {bot.apiIntegration.triggerCondition && (
                      <div className="text-[10px] text-amber-300 flex items-center gap-1">
                        <Zap className="w-2.5 h-2.5" />
                        <span>Trigger: <code>{bot.apiIntegration.triggerCondition}</code></span>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="mb-3.5 p-2 rounded-lg bg-[#0E1116]/60 border border-[#344056]/60 text-[11px] text-gray-500 flex items-center gap-1.5">
                    <Globe className="w-3 h-3 text-gray-600" />
                    <span>Internal heuristic reasoning engine</span>
                  </div>
                )}

                {/* Capabilities pills */}
                <div className="space-y-1 mb-3">
                  <div className="text-[10px] uppercase font-semibold text-gray-500 tracking-wider">
                    Core Capabilities
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {bot.capabilities.slice(0, 2).map((cap, i) => (
                      <span
                        key={i}
                        className="text-[10px] px-1.5 py-0.5 rounded bg-[#1C212B] text-gray-300 border border-[#2A3140]"
                      >
                        {cap}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Card Footer Actions & Counters */}
              <div className="pt-3 border-t border-[#344056] flex items-center justify-between">
                <div className="text-[11px] text-gray-400">
                  <span className="font-semibold text-gray-200">{bot.tasksCompleted}</span> done · <span className="font-semibold text-blue-400">{bot.activeTasksCount}</span> active
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => onSelectBotForFiltering(isSelected ? null : bot.id)}
                    className="p-1.5 rounded-lg text-gray-400 hover:text-white hover:bg-[#344056] transition-colors cursor-pointer text-xs"
                    title={isSelected ? "View all tasks" : "Filter tasks for this bot"}
                  >
                    {isSelected ? 'Reset' : 'View Tasks'}
                  </button>
                  <button
                    onClick={() => onRunBot(bot.id)}
                    disabled={isRunning}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-semibold bg-blue-600/20 hover:bg-blue-600 text-blue-300 hover:text-white border border-blue-500/30 transition-all cursor-pointer disabled:opacity-50"
                  >
                    <Play className={`w-3 h-3 ${isRunning ? 'animate-spin' : ''}`} />
                    <span>{isRunning ? 'Running...' : 'Run'}</span>
                  </button>
                </div>
              </div>
            </div>
          );
        })}

        {/* Add Bot Ghost Card */}
        <button
          onClick={onOpenCreateBot}
          className="rounded-xl border-2 border-dashed border-[#282E3C] hover:border-blue-500/60 bg-[#20293A]/40 hover:bg-blue-500/5 p-6 transition-all flex flex-col items-center justify-center text-center gap-2.5 cursor-pointer min-h-[220px]"
        >
          <div className="h-10 w-10 rounded-full bg-[#1F2533] flex items-center justify-center text-blue-400 group-hover:scale-110 transition-transform">
            <PlusCircle className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-sm font-semibold text-gray-200">Add New AI Bot</h4>
            <p className="text-xs text-gray-400 mt-0.5 max-w-[200px]">
              Configure custom tasks, connect your own ticket API, or build special triggers.
            </p>
          </div>
        </button>
      </div>
    </div>
  );
}

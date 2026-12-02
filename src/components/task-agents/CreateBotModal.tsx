'use client';

import React, { useState } from 'react';
import { 
  X, 
  Bot, 
  Sparkles, 
  Database, 
  Plus, 
  HelpCircle, 
  ShieldCheck, 
  Check, 
  Sliders 
} from 'lucide-react';
import { AIBot, BotRole } from '@/types/taskAgents';

interface CreateBotModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreateBot: (bot: AIBot) => void;
}

const AVATAR_OPTIONS = ['🎟️', '⚡', '⏳', '📈', '🤖', '🎯', '🔍', '🛡️', '🚀', '🧠', '💼', '📊'];

const ROLE_PRESETS: {
  role: BotRole;
  label: string;
  defaultPrompt: string;
  defaultDesc: string;
  defaultCaps: string[];
  themeColor: string;
  defaultApi?: {
    endpointUrl: string;
    method: 'GET' | 'POST';
    triggerCondition: string;
  };
}[] = [
  {
    role: 'ticket-planner',
    label: 'Smart Ticket Planner',
    defaultDesc: 'Scans ticket inventory APIs, verifies seat drops, and drafts high-priority booking tickets.',
    defaultPrompt: 'You are an intelligent Ticket Planner. Parse user booking requests, compare them against API availability data, and create actionable booking tickets.',
    defaultCaps: ['Live Ticket API polling', 'Smart ticket breakdown', 'Drop alert trigger', 'Seat reservation holds'],
    themeColor: '#3B82F6',
    defaultApi: {
      endpointUrl: '/api/tickets/availability',
      method: 'GET',
      triggerCondition: 'availableSeats > 0'
    }
  },
  {
    role: 'action-tracker',
    label: 'Action Planner & Tracker',
    defaultDesc: 'Converts tasks into milestone roadmaps and tracks live execution progress.',
    defaultPrompt: 'You are an Action Planner and Tracker. Break any input into sequential, actionable steps, tracking milestone completion from 0% to 100%.',
    defaultCaps: ['Milestone decomposition', 'Sequential dependency tracking', 'Live progress meter', 'Subtask logs'],
    themeColor: '#10B981'
  },
  {
    role: 'pending-sentinel',
    label: 'Pending Tasks Sentinel',
    defaultDesc: 'Guards the pending queue, highlights overdue tasks, and prompts proactive action.',
    defaultPrompt: 'You are a Pending Tasks Sentinel. Continuously review pending tasks, evaluate API wait times, reprioritize urgent items, and prevent task decay.',
    defaultCaps: ['Pending queue audit', 'Bottleneck discovery', 'Follow-up alerts', 'Priority escalation'],
    themeColor: '#F59E0B'
  },
  {
    role: 'outcome-analyzer',
    label: 'Outcome & Retrospective Analyzer',
    defaultDesc: 'Analyzes completed work, calculates time saved, grades performance, and surfaces optimizations.',
    defaultPrompt: 'You are an Outcome Analyzer. Review completed action items, measure efficiency velocity, diagnose bottlenecks, and generate actionable recommendations.',
    defaultCaps: ['Retrospective grading', 'Time-saved calculation', 'Bottleneck analysis', 'Executive summary reports'],
    themeColor: '#8B5CF6'
  },
  {
    role: 'custom',
    label: 'Custom Autonomous Agent',
    defaultDesc: 'Tailored agent for your specific API, data source, or workflow needs.',
    defaultPrompt: 'You are a versatile autonomous task agent. Execute requested actions accurately and keep state updated.',
    defaultCaps: ['Custom API connection', 'Trigger workflows', 'Status monitoring'],
    themeColor: '#EC4899'
  }
];

export default function CreateBotModal({
  isOpen,
  onClose,
  onCreateBot,
}: CreateBotModalProps) {
  const [selectedRole, setSelectedRole] = useState<BotRole>('ticket-planner');
  const [name, setName] = useState('TicketScout Delta');
  const [avatar, setAvatar] = useState('🎟️');
  const [description, setDescription] = useState(ROLE_PRESETS[0].defaultDesc);
  const [systemPrompt, setSystemPrompt] = useState(ROLE_PRESETS[0].defaultPrompt);
  const [capabilities, setCapabilities] = useState(ROLE_PRESETS[0].defaultCaps.join(', '));
  
  // API settings
  const [enableApi, setEnableApi] = useState(true);
  const [endpointUrl, setEndpointUrl] = useState('/api/tickets/availability');
  const [method, setMethod] = useState<'GET' | 'POST'>('GET');
  const [pollingInterval, setPollingInterval] = useState(30);
  const [triggerCondition, setTriggerCondition] = useState('availableSeats > 0');
  const [customHeader, setCustomHeader] = useState('');

  if (!isOpen) return null;

  const handleRoleChange = (role: BotRole) => {
    setSelectedRole(role);
    const preset = ROLE_PRESETS.find((p) => p.role === role);
    if (preset) {
      setDescription(preset.defaultDesc);
      setSystemPrompt(preset.defaultPrompt);
      setCapabilities(preset.defaultCaps.join(', '));
      if (preset.defaultApi) {
        setEnableApi(true);
        setEndpointUrl(preset.defaultApi.endpointUrl);
        setMethod(preset.defaultApi.method);
        setTriggerCondition(preset.defaultApi.triggerCondition);
      } else {
        setEnableApi(false);
      }
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    const preset = ROLE_PRESETS.find((p) => p.role === selectedRole);
    const capsArray = capabilities
      .split(',')
      .map((c) => c.trim())
      .filter(Boolean);

    const newBot: AIBot = {
      id: `bot-${Date.now()}`,
      name: name.trim(),
      avatar,
      role: selectedRole,
      description: description.trim() || 'Custom AI Bot for autonomous task management.',
      systemPrompt: systemPrompt.trim(),
      capabilities: capsArray.length > 0 ? capsArray : ['Task management', 'Status tracking'],
      status: 'active',
      themeColor: preset?.themeColor || '#3B82F6',
      tasksCompleted: 0,
      activeTasksCount: 0,
      createdAt: new Date().toISOString().split('T')[0],
      apiIntegration: enableApi
        ? {
            enabled: true,
            endpointUrl: endpointUrl.trim() || '/api/tickets/availability',
            method,
            pollingIntervalSeconds: Number(pollingInterval) || 30,
            triggerCondition: triggerCondition.trim() || 'availableSeats > 0',
            lastSyncedAt: new Date().toISOString(),
            status: 'connected',
            lastResponseSnippet: 'Ready for initial sync.'
          }
        : undefined
    };

    onCreateBot(newBot);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div 
        className="relative w-full max-w-2xl bg-[#20293A] border border-[#2A303C] rounded-2xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="px-6 py-4 border-b border-[#344056] flex items-center justify-between bg-[#0E1116]">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-xl bg-blue-600/20 text-blue-400 flex items-center justify-center border border-blue-500/30">
              <Bot className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white">Create New AI Bot</h3>
              <p className="text-xs text-gray-400">
                Equip your workspace with a specialized assistant or ticket availability tracker.
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-gray-400 hover:text-white hover:bg-[#344056] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Body / Form */}
        <form onSubmit={handleSubmit} className="p-6 overflow-y-auto space-y-5 text-xs text-gray-300">
          {/* Archetype / Role Selector */}
          <div>
            <label className="block text-xs font-semibold text-gray-200 mb-2">
              Select Bot Specialization / Role
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {ROLE_PRESETS.map((preset) => (
                <button
                  type="button"
                  key={preset.role}
                  onClick={() => handleRoleChange(preset.role)}
                  className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer flex items-start gap-2.5 ${
                    selectedRole === preset.role
                      ? 'border-blue-500 bg-blue-500/10 text-white ring-1 ring-blue-500/30'
                      : 'border-[#344056] bg-[#1A2231] hover:border-[#333945] text-gray-300'
                  }`}
                >
                  <div className="text-lg mt-0.5">
                    {preset.role === 'ticket-planner' ? '🎟️' :
                     preset.role === 'action-tracker' ? '⚡' :
                     preset.role === 'pending-sentinel' ? '⏳' :
                     preset.role === 'outcome-analyzer' ? '📈' : '🤖'}
                  </div>
                  <div>
                    <div className="font-semibold text-xs text-white">{preset.label}</div>
                    <div className="text-[11px] text-gray-400 line-clamp-1 mt-0.5">{preset.defaultDesc}</div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Name & Avatar */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="sm:col-span-2 space-y-1.5">
              <label className="block text-xs font-medium text-gray-300">
                Bot Name
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Coldplay Ticket Scout, Sprint Sentinel..."
                required
                className="w-full px-3 py-2 rounded-lg bg-[#0E1116] border border-[#282E3C] focus:border-blue-500 focus:outline-none text-white text-xs"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-medium text-gray-300">
                Avatar Emoji
              </label>
              <div className="flex items-center gap-1.5 overflow-x-auto py-1">
                {AVATAR_OPTIONS.slice(0, 5).map((emoji) => (
                  <button
                    type="button"
                    key={emoji}
                    onClick={() => setAvatar(emoji)}
                    className={`h-8 w-8 rounded-lg flex items-center justify-center text-sm border cursor-pointer ${
                      avatar === emoji
                        ? 'border-blue-500 bg-blue-500/20 text-white'
                        : 'border-[#344056] bg-[#0E1116] hover:bg-[#1C212B]'
                    }`}
                  >
                    {emoji}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="space-y-1.5">
            <label className="block text-xs font-medium text-gray-300">
              Short Description / Mission
            </label>
            <input
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="What task or workflow does this bot own?"
              className="w-full px-3 py-2 rounded-lg bg-[#0E1116] border border-[#282E3C] focus:border-blue-500 focus:outline-none text-white text-xs"
            />
          </div>

          {/* API Integration Section */}
          <div className="p-4 rounded-xl border border-[#282E3C] bg-[#0E1116] space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Database className="w-4 h-4 text-blue-400" />
                <span className="font-semibold text-xs text-white">External API Integration</span>
                <span className="text-[10px] px-1.5 py-0.5 rounded bg-blue-500/20 text-blue-300 font-mono">
                  Ticket Availability & Data Feeds
                </span>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={enableApi}
                  onChange={(e) => setEnableApi(e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-9 h-5 bg-gray-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-blue-600"></div>
              </label>
            </div>

            {enableApi && (
              <div className="space-y-3 pt-2 border-t border-[#1F2533]">
                <div className="grid grid-cols-1 sm:grid-cols-4 gap-2">
                  <div className="sm:col-span-3 space-y-1">
                    <label className="text-[11px] text-gray-400">Target Endpoint URL</label>
                    <input
                      type="text"
                      value={endpointUrl}
                      onChange={(e) => setEndpointUrl(e.target.value)}
                      placeholder="/api/tickets/availability or https://..."
                      className="w-full px-2.5 py-1.5 rounded-md bg-[#161B24] border border-[#282E3C] text-blue-300 font-mono text-xs focus:outline-none focus:border-blue-500"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[11px] text-gray-400">Method</label>
                    <select
                      value={method}
                      onChange={(e) => setMethod(e.target.value as 'GET' | 'POST')}
                      className="w-full px-2.5 py-1.5 rounded-md bg-[#161B24] border border-[#282E3C] text-gray-200 text-xs focus:outline-none"
                    >
                      <option value="GET">GET</option>
                      <option value="POST">POST</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <div className="space-y-1">
                    <label className="text-[11px] text-gray-400">Trigger Condition (e.g. JavaScript check)</label>
                    <input
                      type="text"
                      value={triggerCondition}
                      onChange={(e) => setTriggerCondition(e.target.value)}
                      placeholder="availableSeats > 0 or status == 'AVAILABLE'"
                      className="w-full px-2.5 py-1.5 rounded-md bg-[#161B24] border border-[#282E3C] text-emerald-300 font-mono text-xs focus:outline-none"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[11px] text-gray-400">Polling Interval (seconds)</label>
                    <input
                      type="number"
                      min={5}
                      max={3600}
                      value={pollingInterval}
                      onChange={(e) => setPollingInterval(Number(e.target.value))}
                      className="w-full px-2.5 py-1.5 rounded-md bg-[#161B24] border border-[#282E3C] text-gray-200 text-xs focus:outline-none"
                    />
                  </div>
                </div>
                <p className="text-[10px] text-gray-500">
                  Tip: Use the built-in <code className="text-gray-400">/api/tickets/availability</code> to query live seats for Coldplay, Monaco F1, Taylor Swift, or plug in any real external REST API.
                </p>
              </div>
            )}
          </div>

          {/* System Instructions / Prompt */}
          <div className="space-y-1.5">
            <label className="block text-xs font-medium text-gray-300">
              Bot System Prompt & Reasoning Directives
            </label>
            <textarea
              rows={3}
              value={systemPrompt}
              onChange={(e) => setSystemPrompt(e.target.value)}
              className="w-full px-3 py-2 rounded-lg bg-[#0E1116] border border-[#282E3C] focus:border-blue-500 focus:outline-none text-gray-200 text-xs leading-relaxed font-mono"
            />
          </div>

          {/* Capabilities */}
          <div className="space-y-1.5">
            <label className="block text-xs font-medium text-gray-300">
              Capabilities (comma-separated tags)
            </label>
            <input
              type="text"
              value={capabilities}
              onChange={(e) => setCapabilities(e.target.value)}
              className="w-full px-3 py-2 rounded-lg bg-[#0E1116] border border-[#282E3C] focus:border-blue-500 focus:outline-none text-gray-300 text-xs"
            />
          </div>

          {/* Modal Footer Actions */}
          <div className="pt-4 border-t border-[#344056] flex items-center justify-end gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="px-3.5 py-2 rounded-lg text-xs font-medium text-gray-400 hover:text-white hover:bg-[#2D384D] transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-lg text-xs font-semibold bg-blue-600 hover:bg-blue-500 text-white shadow-md shadow-blue-600/30 transition-all cursor-pointer flex items-center gap-1.5"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Deploy Bot to Fleet</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

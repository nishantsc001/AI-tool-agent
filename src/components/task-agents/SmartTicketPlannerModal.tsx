'use client';

import React, { useState } from 'react';
import { 
  X, 
  Sparkles, 
  Bot, 
  Ticket, 
  ArrowRight, 
  CheckCircle2, 
  Zap, 
  Sliders, 
  Calendar,
  AlertTriangle
} from 'lucide-react';
import { AIBot, TaskCategory, TaskPriority, TaskTicket } from '@/types/taskAgents';

interface SmartTicketPlannerModalProps {
  isOpen: boolean;
  onClose: () => void;
  bots: AIBot[];
  onTaskCreated: (task: TaskTicket) => void;
}

const PRESET_IDEAS = [
  {
    title: 'Wembley Coldplay Tickets Drop',
    prompt: 'Monitor Coldplay Wembley Stadium inventory. Snag 2 lower-tier seats as soon as seats release under $200.',
    eventId: 'evt-coldplay-2026'
  },
  {
    title: 'Monaco F1 Resale Queue Sentinel',
    prompt: 'Keep track of Monaco Grand Prix resale passes. Alert when 2 tickets appear under $700 and hold reservation.',
    eventId: 'evt-f1-monaco-2026'
  },
  {
    title: 'Taylor Swift Eras Final Show Waitlist',
    prompt: 'Check SoFi Stadium waitlist opening for Eras Tour. Send priority alert when queue opens.',
    eventId: 'evt-taylor-eras-2026'
  },
  {
    title: 'Q3 Enterprise Product Milestone Plan',
    prompt: 'Create an action plan to coordinate engineering sprint sign-offs, customer feedback review, and executive sign-off.',
    eventId: ''
  }
];

export default function SmartTicketPlannerModal({
  isOpen,
  onClose,
  bots,
  onTaskCreated,
}: SmartTicketPlannerModalProps) {
  const [promptInput, setPromptInput] = useState('');
  const [selectedBotId, setSelectedBotId] = useState(bots[0]?.id || 'bot-ticket-scout');
  const [selectedEventId, setSelectedEventId] = useState('evt-coldplay-2026');
  const [isPlanning, setIsPlanning] = useState(false);
  const [dueDate, setDueDate] = useState('2026-08-25');

  if (!isOpen) return null;

  const handleApplyPreset = (preset: typeof PRESET_IDEAS[0]) => {
    setPromptInput(preset.prompt);
    if (preset.eventId) {
      setSelectedEventId(preset.eventId);
    }
  };

  const handleGenerateTicket = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!promptInput.trim()) return;

    setIsPlanning(true);

    try {
      const selectedBot = bots.find((b) => b.id === selectedBotId) || bots[0];

      // Call the AI bot planner endpoint
      const response = await fetch('/api/bots/execute', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'plan-ticket',
          rawInput: promptInput,
          bot: selectedBot,
          targetEventId: selectedEventId
        })
      });

      const data = await response.json();

      if (data.success && data.ticket) {
        const generated = data.ticket;
        const newTask: TaskTicket = {
          id: `task-${Date.now()}`,
          title: generated.title,
          description: generated.description,
          category: generated.category || 'ticket-booking',
          priority: generated.priority || 'p1-urgent',
          status: 'pending',
          assignedBotId: selectedBot.id,
          assignedBotName: selectedBot.name,
          assignedBotAvatar: selectedBot.avatar,
          dueDate: dueDate || undefined,
          apiData: generated.apiData,
          actionPlan: generated.actionPlan || {
            progress: 0,
            steps: []
          },
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        };

        onTaskCreated(newTask);
        onClose();
      }
    } catch (err) {
      console.error('Error generating smart ticket:', err);
    } finally {
      setIsPlanning(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div 
        className="relative w-full max-w-xl bg-[#20293A] border border-[#2A303C] rounded-2xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-4 border-b border-[#344056] flex items-center justify-between bg-[#0E1116]">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 text-white flex items-center justify-center shadow-md shadow-blue-500/20">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white">Smart Ticket & Action Planner</h3>
              <p className="text-xs text-gray-400">
                Transform any thought, ticket query, or goal into a structured plan with live API tracking.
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

        {/* Form Body */}
        <form onSubmit={handleGenerateTicket} className="p-6 overflow-y-auto space-y-4 text-xs text-gray-300">
          {/* Quick Preset Ideas */}
          <div>
            <label className="block text-xs font-semibold text-gray-300 mb-2">
              Quick Suggestions (Click to autofill):
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {PRESET_IDEAS.map((preset, idx) => (
                <button
                  type="button"
                  key={idx}
                  onClick={() => handleApplyPreset(preset)}
                  className="p-2 rounded-lg bg-[#0E1116] border border-[#344056] hover:border-blue-500/50 hover:bg-[#161B24] text-left transition-all cursor-pointer group"
                >
                  <div className="font-medium text-xs text-gray-200 group-hover:text-blue-400">
                    {preset.title}
                  </div>
                  <div className="text-[11px] text-gray-400 truncate mt-0.5">
                    {preset.prompt}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Natural Language Task Input */}
          <div className="space-y-1.5">
            <label className="block text-xs font-semibold text-gray-200">
              What simple or complex task do you want your AI Bot to track?
            </label>
            <textarea
              rows={4}
              value={promptInput}
              onChange={(e) => setPromptInput(e.target.value)}
              placeholder="e.g. Monitor Coldplay Wembley VIP tickets under $250. When seats appear on the API, reserve them and ping me to confirm payment..."
              required
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#0E1116] border border-[#282E3C] focus:border-blue-500 focus:outline-none text-white text-xs leading-relaxed"
            />
          </div>

          {/* Bot & Target Settings */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <label className="block text-xs font-medium text-gray-300">
                Assign To AI Bot
              </label>
              <select
                value={selectedBotId}
                onChange={(e) => setSelectedBotId(e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-[#0E1116] border border-[#282E3C] text-white text-xs focus:outline-none focus:border-blue-500"
              >
                {bots.map((bot) => (
                  <option key={bot.id} value={bot.id}>
                    {bot.avatar} {bot.name} ({bot.role})
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-medium text-gray-300">
                Target Ticket API Event (if applicable)
              </label>
              <select
                value={selectedEventId}
                onChange={(e) => setSelectedEventId(e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-[#0E1116] border border-[#282E3C] text-white text-xs focus:outline-none focus:border-blue-500"
              >
                <option value="evt-coldplay-2026">Coldplay: Wembley Stadium</option>
                <option value="evt-f1-monaco-2026">Formula 1: Monaco GP 2026</option>
                <option value="evt-taylor-eras-2026">Taylor Swift: Eras Final Show</option>
                <option value="evt-ai-summit-2026">AI Summit: San Francisco</option>
                <option value="evt-eurostar-paris-2026">Eurostar: London to Paris</option>
              </select>
            </div>
          </div>

          {/* AI Decomposition Preview Note */}
          <div className="p-3 rounded-xl bg-blue-500/10 border border-blue-500/20 text-[11px] text-blue-300 flex items-start gap-2.5">
            <Zap className="w-4 h-4 text-blue-400 mt-0.5 shrink-0" />
            <div>
              <strong>Autonomous Planning Engine:</strong> Upon submission, the bot automatically determines task priority, generates a 5-step milestone action plan, connects the live ticket API endpoint, and adds it to your Pending queue.
            </div>
          </div>

          {/* Modal Actions */}
          <div className="pt-3 border-t border-[#344056] flex items-center justify-end gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="px-3.5 py-2 rounded-lg text-xs font-medium text-gray-400 hover:text-white hover:bg-[#2D384D] transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isPlanning}
              className="px-4 py-2 rounded-lg text-xs font-semibold bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white shadow-md shadow-blue-600/30 transition-all cursor-pointer flex items-center gap-2 disabled:opacity-50"
            >
              <Sparkles className={`w-3.5 h-3.5 ${isPlanning ? 'animate-spin' : ''}`} />
              <span>{isPlanning ? 'Planning with AI...' : 'Generate Plan & Track'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

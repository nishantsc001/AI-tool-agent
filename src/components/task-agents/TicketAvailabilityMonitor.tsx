'use client';

import React, { useState } from 'react';
import { 
  Ticket, 
  RefreshCw, 
  Zap, 
  MapPin, 
  Calendar, 
  DollarSign, 
  Bot, 
  CheckCircle2, 
  AlertTriangle, 
  Code, 
  ExternalLink,
  ChevronDown,
  Sparkles
} from 'lucide-react';
import { TicketAvailabilityItem } from '@/types/taskAgents';

interface TicketAvailabilityMonitorProps {
  tickets: TicketAvailabilityItem[];
  onRefresh: () => void;
  onSimulateDrop: (eventId?: string) => void;
  isSimulating: boolean;
  onTrackEventWithBot: (item: TicketAvailabilityItem) => void;
}

export default function TicketAvailabilityMonitor({
  tickets,
  onRefresh,
  onSimulateDrop,
  isSimulating,
  onTrackEventWithBot,
}: TicketAvailabilityMonitorProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [showJsonRaw, setShowJsonRaw] = useState(false);

  const categories = ['all', 'Concert', 'Sports', 'Conference', 'Train'];

  const filteredTickets = selectedCategory === 'all'
    ? tickets
    : tickets.filter((t) => t.category.toLowerCase() === selectedCategory.toLowerCase());

  const getStatusBadge = (status: TicketAvailabilityItem['status']) => {
    switch (status) {
      case 'AVAILABLE':
        return { label: 'Available', color: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30' };
      case 'FEW_LEFT':
        return { label: 'Few Left (< 10)', color: 'bg-amber-500/10 text-amber-400 border-amber-500/30' };
      case 'SOLD_OUT':
        return { label: 'Sold Out', color: 'bg-red-500/10 text-red-400 border-red-500/30' };
      case 'WAITLIST':
        return { label: 'Waitlist Queue', color: 'bg-purple-500/10 text-purple-400 border-purple-500/30' };
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Banner & Simulator Info */}
      <div className="p-4 rounded-xl border border-blue-500/30 bg-gradient-to-r from-blue-950/40 via-[#20293A] to-purple-950/30 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <Ticket className="w-5 h-5 text-blue-400" />
            <h2 className="text-base font-bold text-white">Live Ticket Availability API & Ingestion</h2>
            <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
              Active Polling Feed
            </span>
          </div>
          <p className="text-xs text-gray-400 mt-1">
            Real-time ticket inventory endpoint (<code className="text-blue-300">GET /api/tickets/availability</code>). When availability changes or drops occur, autonomous bots react immediately.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={() => onSimulateDrop()}
            disabled={isSimulating}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-black shadow-md shadow-amber-500/20 transition-all cursor-pointer disabled:opacity-50"
          >
            <Zap className={`w-3.5 h-3.5 ${isSimulating ? 'animate-spin' : ''}`} />
            <span>{isSimulating ? 'Triggering...' : 'Simulate Flash Drop'}</span>
          </button>

          <button
            onClick={onRefresh}
            className="p-2 rounded-lg bg-[#1F2533] hover:bg-[#282E3C] text-gray-200 transition-colors cursor-pointer"
            title="Refresh feed"
          >
            <RefreshCw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Categories & View Options */}
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-1.5 overflow-x-auto">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-blue-600 text-white'
                  : 'bg-[#20293A] text-gray-400 hover:text-white border border-[#344056]'
              }`}
            >
              {cat.charAt(0).toUpperCase() + cat.slice(1)}
            </button>
          ))}
        </div>

        <button
          onClick={() => setShowJsonRaw(!showJsonRaw)}
          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-mono text-gray-400 hover:text-white bg-[#20293A] border border-[#282E3C] cursor-pointer"
        >
          <Code className="w-3.5 h-3.5 text-blue-400" />
          <span>{showJsonRaw ? 'Hide Raw API JSON' : 'Inspect API JSON'}</span>
        </button>
      </div>

      {/* Raw JSON viewer toggle */}
      {showJsonRaw && (
        <div className="p-4 rounded-xl bg-[#080A0D] border border-[#344056] text-xs font-mono text-emerald-400 overflow-x-auto max-h-64">
          <pre>{JSON.stringify(filteredTickets, null, 2)}</pre>
        </div>
      )}

      {/* Event Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredTickets.map((item) => {
          const statusBadge = getStatusBadge(item.status);
          const isFewOrAvailable = item.status === 'AVAILABLE' || item.status === 'FEW_LEFT';

          return (
            <div
              key={item.id}
              className="rounded-xl border border-[#344056] bg-[#20293A] hover:border-[#333945] p-4 flex flex-col justify-between transition-all space-y-4 group"
            >
              <div className="space-y-3">
                {/* Top Badges */}
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded bg-[#1C212B] text-gray-300 border border-[#2A3140]">
                    {item.category}
                  </span>
                  <span className={`px-2 py-0.5 rounded text-[10px] font-semibold border ${statusBadge.color}`}>
                    {statusBadge.label}
                  </span>
                </div>

                {/* Event Title */}
                <div>
                  <h3 className="text-sm font-bold text-white group-hover:text-blue-400 transition-colors">
                    {item.eventName}
                  </h3>
                  <div className="flex items-center gap-1.5 text-xs text-gray-400 mt-1">
                    <MapPin className="w-3 h-3 text-gray-500" />
                    <span>{item.venue}, {item.city}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-gray-400 mt-0.5">
                    <Calendar className="w-3 h-3 text-gray-500" />
                    <span>{item.date}</span>
                  </div>
                </div>

                {/* Inventory & Pricing Metrics */}
                <div className="p-3 rounded-lg bg-[#0E1116] border border-[#344056] grid grid-cols-2 gap-2 text-xs">
                  <div>
                    <div className="text-[10px] text-gray-500 uppercase tracking-wider">Available Seats</div>
                    <div className={`font-mono font-bold text-base mt-0.5 ${isFewOrAvailable ? 'text-emerald-400' : 'text-red-400'}`}>
                      {item.availableSeats}
                      <span className="text-xs text-gray-500 font-normal"> / {item.totalCapacity.toLocaleString()}</span>
                    </div>
                  </div>
                  <div>
                    <div className="text-[10px] text-gray-500 uppercase tracking-wider">Starting Price</div>
                    <div className="font-mono font-bold text-base text-white mt-0.5">
                      ${item.startingPrice} <span className="text-xs text-gray-500 font-normal">{item.currency}</span>
                    </div>
                  </div>
                </div>

                {/* Notes Snippet */}
                {item.notes && (
                  <p className="text-[11px] text-gray-400 bg-[#161B24] p-2 rounded-lg border border-[#344056] leading-relaxed">
                    💡 {item.notes}
                  </p>
                )}
              </div>

              {/* Action Buttons */}
              <div className="pt-3 border-t border-[#344056] flex items-center justify-between">
                <span className="text-[10px] text-gray-500">
                  Checked: {item.lastChecked}
                </span>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => onTrackEventWithBot(item)}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold bg-blue-600 hover:bg-blue-500 text-white transition-all shadow-md shadow-blue-600/20 cursor-pointer"
                  >
                    <Bot className="w-3.5 h-3.5" />
                    <span>Track with Bot</span>
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

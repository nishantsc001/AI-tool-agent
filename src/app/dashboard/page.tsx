'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  mockVoiceCallLogs,
  mockLeadProspects,
  mockWorkflows
} from '../../data/mockData';
import { VoiceCallLog, LeadProspect, WorkflowAutomation } from '../../types';
import {
  Bot,
  LayoutDashboard,
  PhoneCall,
  Users,
  Workflow,
  TrendingUp,
  Search,
  Plus,
  Play,
  Pause,
  Volume2,
  CheckCircle2,
  AlertCircle,
  Clock,
  ArrowUpRight,
  Filter,
  ArrowLeft,
  Calendar,
  MessageSquare,
  Mail,
  Zap,
  Globe,
  DollarSign,
  Activity,
  Share2,
  X,
  Sliders,
  Settings,
  Key,
  Copy,
  Check,
  Cpu,
  FileText,
  Sparkles
} from 'lucide-react';

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState<'overview' | 'calls' | 'crm' | 'workflows' | 'ads-seo' | 'agent-studio'>('overview');
  const [calls, setCalls] = useState<VoiceCallLog[]>(mockVoiceCallLogs);
  const [leads, setLeads] = useState<LeadProspect[]>(mockLeadProspects);
  const [workflows, setWorkflows] = useState<WorkflowAutomation[]>(mockWorkflows);
  
  // Call modal state
  const [selectedCall, setSelectedCall] = useState<VoiceCallLog | null>(null);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);

  // New Lead quick modal state
  const [isAddLeadModalOpen, setIsAddLeadModalOpen] = useState(false);
  const [newLeadForm, setNewLeadForm] = useState({
    name: '',
    company: '',
    phone: '',
    email: '',
    dealValue: '15000',
    source: 'Google Ads' as const
  });

  // Recent activity notification toast / log
  const [activityLogs, setActivityLogs] = useState<string[]>([
    'Offline conversion of $24,000 transmitted to Meta CAPI',
    'AI Voice Agent qualified Marcus Vance (Meeting booked for Tuesday 2 PM)',
    'Speed-to-lead queue triggered: Inbound lead dialed in 38 seconds',
    'Programmatic SEO landing page "Emergency Dental Austin" hit Google Rank #1'
  ]);

  // Agent Studio & Config state
  const [voicePersona, setVoicePersona] = useState<'sarah' | 'alex' | 'liam'>('sarah');
  const [latencyTarget, setLatencyTarget] = useState<'350ms' | '450ms' | '600ms'>('450ms');
  const [forwardingNumber, setForwardingNumber] = useState('+1 (838) 203-7844');
  const [agentInstructions, setAgentInstructions] = useState(
    `You are the 24/7 AI Voice Executive for our enterprise services.
- Greet callers warmly within 500ms of connect.
- Qualify their timeline, decision authority, and estimated monthly budget.
- If deal value exceeds $10,000, seamlessly book a calendar meeting on Google Calendar.
- For emergency or VIP requests, warm-transfer to the human forwarding number.`
  );
  const [testSpeechInput, setTestSpeechInput] = useState('Do you have openings this Thursday afternoon?');
  const [isSpeakingTest, setIsSpeakingTest] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  const handleToggleWorkflow = (id: string) => {
    setWorkflows((prev) =>
      prev.map((wf) =>
        wf.id === id ? { ...wf, status: wf.status === 'active' ? 'paused' : 'active' } : wf
      )
    );
  };

  const handleTriggerInstantCall = (lead: LeadProspect) => {
    const newActivity = `Dispatched immediate AI Voice Call to ${lead.name} (${lead.phone})`;
    setActivityLogs([newActivity, ...activityLogs]);

    // Update lead stage
    setLeads((prev) =>
      prev.map((l) => (l.id === lead.id ? { ...l, stage: 'Contacted (Voice)' } : l))
    );
  };

  const handleCreateLead = (e: React.FormEvent) => {
    e.preventDefault();
    const created: LeadProspect = {
      id: `lead-${Date.now()}`,
      name: newLeadForm.name,
      company: newLeadForm.company || 'Enterprise Prospect',
      email: newLeadForm.email,
      phone: newLeadForm.phone,
      stage: 'New',
      dealValue: Number(newLeadForm.dealValue) || 12000,
      source: newLeadForm.source,
      lastActivity: 'Form submitted; AI Speed-to-lead sequence triggered',
      notes: 'New prospect captured. Voice agent dialer queued.',
      aiScore: 92,
      channels: ['voice', 'sms', 'email']
    };

    setLeads([created, ...leads]);
    setActivityLogs([`New Lead ${created.name} captured from ${created.source} ($${created.dealValue.toLocaleString()})`, ...activityLogs]);
    setIsAddLeadModalOpen(false);
    setNewLeadForm({
      name: '',
      company: '',
      phone: '',
      email: '',
      dealValue: '15000',
      source: 'Google Ads'
    });
  };

  return (
    <div className="min-h-screen bg-[#080d1a] text-slate-100 flex flex-col selection:bg-indigo-500 selection:text-white">
      
      {/* Dashboard Top Header */}
      <header className="sticky top-0 z-40 bg-[#0c1322]/90 backdrop-blur-md border-b border-white/10 px-4 sm:px-6 lg:px-8 py-3.5">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="flex items-center gap-2 text-xs font-medium text-slate-400 hover:text-white transition-colors bg-white/5 hover:bg-white/10 px-2.5 py-1.5 rounded-lg border border-white/5"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Site</span>
            </Link>

            <div className="h-5 w-[1px] bg-white/10 hidden sm:block" />

            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-indigo-600/30 border border-indigo-500/40 flex items-center justify-center">
                <Bot className="w-4 h-4 text-sky-400" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="text-sm font-bold text-white tracking-tight">Apex &amp; Core Systems Telemetry Console</h1>
                  <span className="hidden md:inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-[10px] font-semibold">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    Telephony Live
                  </span>
                </div>
                <p className="text-[11px] text-slate-400 hidden sm:block">
                  Voice Calling Agents • CAPI Ads Tracking • CRM Pipelines
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsAddLeadModalOpen(true)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-gradient-to-r from-sky-500 to-indigo-600 hover:opacity-90 text-white shadow-md shadow-indigo-600/20"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Lead &amp; Trigger Call</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full flex-1">
        
        {/* Navigation Tabs (Smooth horizontal scroll on mobile) */}
        <div className="flex items-center gap-2 pb-4 border-b border-white/10 mb-8 overflow-x-auto flex-nowrap md:flex-wrap">
          <button
            onClick={() => setActiveTab('overview')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all shrink-0 ${
              activeTab === 'overview'
                ? 'bg-white/10 text-white border border-white/20 shadow-sm'
                : 'text-slate-400 hover:text-white hover:bg-white/5'
            }`}
          >
            <LayoutDashboard className="w-4 h-4 text-sky-400" />
            Overview Analytics
          </button>

          <button
            onClick={() => setActiveTab('calls')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all shrink-0 ${
              activeTab === 'calls'
                ? 'bg-white/10 text-white border border-white/20 shadow-sm'
                : 'text-slate-400 hover:text-white hover:bg-white/5'
            }`}
          >
            <PhoneCall className="w-4 h-4 text-emerald-400" />
            Voice Call Center ({calls.length})
          </button>

          <button
            onClick={() => setActiveTab('crm')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all shrink-0 ${
              activeTab === 'crm'
                ? 'bg-white/10 text-white border border-white/20 shadow-sm'
                : 'text-slate-400 hover:text-white hover:bg-white/5'
            }`}
          >
            <Users className="w-4 h-4 text-indigo-400" />
            CRM Pipeline ({leads.length})
          </button>

          <button
            onClick={() => setActiveTab('workflows')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all shrink-0 ${
              activeTab === 'workflows'
                ? 'bg-white/10 text-white border border-white/20 shadow-sm'
                : 'text-slate-400 hover:text-white hover:bg-white/5'
            }`}
          >
            <Workflow className="w-4 h-4 text-purple-400" />
            Active Automations ({workflows.length})
          </button>

          <button
            onClick={() => setActiveTab('ads-seo')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all shrink-0 ${
              activeTab === 'ads-seo'
                ? 'bg-white/10 text-white border border-white/20 shadow-sm'
                : 'text-slate-400 hover:text-white hover:bg-white/5'
            }`}
          >
            <TrendingUp className="w-4 h-4 text-amber-400" />
            SEO &amp; Ads CAPI Loop
          </button>

          <button
            onClick={() => setActiveTab('agent-studio')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all shrink-0 ${
              activeTab === 'agent-studio'
                ? 'bg-white/10 text-white border border-white/20 shadow-sm'
                : 'text-slate-400 hover:text-white hover:bg-white/5'
            }`}
          >
            <Sliders className="w-4 h-4 text-pink-400" />
            Agent Studio &amp; Config
          </button>
        </div>

        {/* TAB 1: OVERVIEW */}
        {activeTab === 'overview' && (
          <div className="space-y-8 animate-in fade-in duration-200">
            {/* 4 Metric Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="glass-panel p-5 rounded-2xl border border-white/10 bg-[#0d1526]/80">
                <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
                  <span>Total Pipeline Value</span>
                  <span className="text-emerald-400 font-semibold flex items-center gap-0.5">
                    +18.4% <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </div>
                <div className="text-2xl sm:text-3xl font-extrabold text-white font-mono">$144,500</div>
                <p className="text-[11px] text-slate-400 mt-1">Across 5 active high-value deals</p>
              </div>

              <div className="glass-panel p-5 rounded-2xl border border-white/10 bg-[#0d1526]/80">
                <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
                  <span>AI Calls Handled (Today)</span>
                  <span className="text-sky-400 font-semibold">99.1% Answered</span>
                </div>
                <div className="text-2xl sm:text-3xl font-extrabold text-sky-400 font-mono">84 Calls</div>
                <p className="text-[11px] text-slate-400 mt-1">Zero dropped after-hours leads</p>
              </div>

              <div className="glass-panel p-5 rounded-2xl border border-white/10 bg-[#0d1526]/80">
                <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
                  <span>Avg Speed to Lead</span>
                  <span className="text-emerald-400 font-semibold">-64% vs manual</span>
                </div>
                <div className="text-2xl sm:text-3xl font-extrabold text-emerald-400 font-mono">38 seconds</div>
                <p className="text-[11px] text-slate-400 mt-1">Form submission to AI voice dial</p>
              </div>

              <div className="glass-panel p-5 rounded-2xl border border-white/10 bg-[#0d1526]/80">
                <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
                  <span>Ads ROAS (CAPI Closed Loop)</span>
                  <span className="text-purple-400 font-semibold">+3.8x Lift</span>
                </div>
                <div className="text-2xl sm:text-3xl font-extrabold text-purple-400 font-mono">4.2x ROAS</div>
                <p className="text-[11px] text-slate-400 mt-1">Meta CAPI &amp; Google OCT active</p>
              </div>
            </div>

            {/* Grid 2 Cols: Live Activity Feed & High Priority Leads */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              
              {/* Left: Live Activity Feed */}
              <div className="lg:col-span-6 glass-panel rounded-2xl p-6 border border-white/10 bg-[#0d1526]/80">
                <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-4">
                  <h3 className="text-sm font-bold text-white flex items-center gap-2">
                    <Activity className="w-4 h-4 text-emerald-400" />
                    Live Autonomous Operations Stream
                  </h3>
                  <span className="text-[11px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                    Real-time
                  </span>
                </div>

                <div className="space-y-3">
                  {activityLogs.map((log, idx) => (
                    <div
                      key={idx}
                      className="p-3 rounded-xl bg-white/[0.02] border border-white/5 flex items-start gap-3 text-xs"
                    >
                      <div className="w-6 h-6 rounded-md bg-sky-500/10 text-sky-400 flex items-center justify-center shrink-0 mt-0.5">
                        <Zap className="w-3.5 h-3.5" />
                      </div>
                      <div className="flex-1">
                        <p className="text-slate-200 font-medium leading-relaxed">{log}</p>
                        <span className="text-[10px] text-slate-500">A few moments ago • Automated</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right: Quick CRM Lead Pipeline Spotlight */}
              <div className="lg:col-span-6 glass-panel rounded-2xl p-6 border border-white/10 bg-[#0d1526]/80">
                <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-4">
                  <h3 className="text-sm font-bold text-white flex items-center gap-2">
                    <Users className="w-4 h-4 text-indigo-400" />
                    Recent Prospects &amp; Deal Pipeline
                  </h3>
                  <button
                    onClick={() => setActiveTab('crm')}
                    className="text-xs text-sky-400 hover:text-sky-300 font-medium"
                  >
                    View All Leads →
                  </button>
                </div>

                <div className="space-y-3">
                  {leads.slice(0, 4).map((lead) => (
                    <div
                      key={lead.id}
                      className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5 flex items-center justify-between hover:border-white/15 transition-all text-xs"
                    >
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-white">{lead.name}</span>
                          <span className="text-slate-400">({lead.company})</span>
                        </div>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="text-emerald-400 font-mono font-semibold">
                            ${lead.dealValue.toLocaleString()}
                          </span>
                          <span className="text-slate-500">•</span>
                          <span className="text-slate-400">{lead.source}</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="px-2.5 py-1 rounded-md text-[10px] font-semibold bg-indigo-500/10 text-indigo-300 border border-indigo-500/20">
                          {lead.stage}
                        </span>
                        {lead.stage === 'New' && (
                          <button
                            onClick={() => handleTriggerInstantCall(lead)}
                            className="p-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white transition-colors"
                            title="Trigger Immediate AI Call"
                          >
                            <PhoneCall className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>
        )}

        {/* TAB 2: VOICE CALL CENTER */}
        {activeTab === 'calls' && (
          <div className="space-y-6 animate-in fade-in duration-200">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2">
              <div>
                <h2 className="text-lg font-bold text-white flex items-center gap-2">
                  <PhoneCall className="w-5 h-5 text-emerald-400" />
                  AI Voice Call Intelligence &amp; Transcripts
                </h2>
                <p className="text-xs text-slate-400">
                  Real-time recording playback, automated transcription, sentiment scoring, and calendar sync logs.
                </p>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-xs text-slate-400">Total Recorded:</span>
                <span className="font-mono text-xs px-2.5 py-1 rounded bg-white/5 border border-white/10 text-white">
                  {calls.length} Sessions
                </span>
              </div>
            </div>

            {/* Calls Table */}
            <div className="glass-panel rounded-2xl border border-white/10 bg-[#0d1526]/80 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="border-b border-white/10 bg-white/[0.02] text-slate-400">
                      <th className="py-3.5 px-4 font-semibold">Contact &amp; Phone</th>
                      <th className="py-3.5 px-4 font-semibold">Direction / Purpose</th>
                      <th className="py-3.5 px-4 font-semibold">Duration</th>
                      <th className="py-3.5 px-4 font-semibold">Sentiment</th>
                      <th className="py-3.5 px-4 font-semibold">AI Call Summary</th>
                      <th className="py-3.5 px-4 font-semibold text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {calls.map((call) => (
                      <tr key={call.id} className="hover:bg-white/[0.02] transition-colors">
                        <td className="py-3.5 px-4">
                          <p className="font-bold text-white text-sm">{call.contactName}</p>
                          <p className="text-slate-400 font-mono text-[11px]">{call.phoneNumber}</p>
                        </td>

                        <td className="py-3.5 px-4">
                          <div className="flex items-center gap-1.5">
                            <span className={`px-2 py-0.5 rounded text-[10px] font-semibold uppercase ${
                              call.direction === 'inbound' ? 'bg-sky-500/10 text-sky-400' : 'bg-indigo-500/10 text-indigo-300'
                            }`}>
                              {call.direction}
                            </span>
                            <span className="text-slate-300">{call.type}</span>
                          </div>
                        </td>

                        <td className="py-3.5 px-4 font-mono text-slate-300">
                          {call.duration}
                        </td>

                        <td className="py-3.5 px-4">
                          <span className={`px-2.5 py-1 rounded-full text-[10px] font-semibold border ${
                            call.sentiment === 'positive'
                              ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                              : 'bg-amber-500/10 text-amber-400 border-amber-500/20'
                          }`}>
                            {call.sentiment.toUpperCase()}
                          </span>
                        </td>

                        <td className="py-3.5 px-4 max-w-xs text-slate-300">
                          <p className="line-clamp-2 leading-relaxed">{call.summary}</p>
                        </td>

                        <td className="py-3.5 px-4 text-right">
                          <button
                            onClick={() => {
                              setSelectedCall(call);
                              setIsPlayingAudio(false);
                            }}
                            className="px-3 py-1.5 rounded-lg bg-indigo-600/30 hover:bg-indigo-600/50 text-indigo-300 border border-indigo-500/30 font-semibold transition-all"
                          >
                            Transcript &amp; Audio
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: CRM PIPELINE */}
        {activeTab === 'crm' && (
          <div className="space-y-6 animate-in fade-in duration-200">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2">
              <div>
                <h2 className="text-lg font-bold text-white flex items-center gap-2">
                  <Users className="w-5 h-5 text-indigo-400" />
                  Autonomous Prospecting Pipeline
                </h2>
                <p className="text-xs text-slate-400">
                  Prospects categorized by engagement stage. Click any prospect to trigger manual AI touchpoints.
                </p>
              </div>

              <button
                onClick={() => setIsAddLeadModalOpen(true)}
                className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-indigo-600 hover:bg-indigo-500 text-white shadow-md shadow-indigo-600/30 self-start sm:self-auto"
              >
                <Plus className="w-4 h-4" />
                Add New Prospect
              </button>
            </div>

            {/* Kanban Columns */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              
              {/* Column 1: New Leads */}
              <div className="glass-panel rounded-2xl p-4 border border-white/10 bg-[#0c1424] space-y-3">
                <div className="flex items-center justify-between pb-2 border-b border-white/10 text-xs">
                  <span className="font-bold text-slate-300 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-sky-400" />
                    New Leads
                  </span>
                  <span className="text-[11px] font-mono text-slate-400">
                    {leads.filter((l) => l.stage === 'New').length}
                  </span>
                </div>

                <div className="space-y-2.5">
                  {leads.filter((l) => l.stage === 'New').map((lead) => (
                    <div key={lead.id} className="p-3.5 rounded-xl bg-white/[0.03] border border-white/5 space-y-2 text-xs">
                      <div className="flex justify-between items-start">
                        <span className="font-bold text-white">{lead.name}</span>
                        <span className="text-[10px] font-mono text-emerald-400">${lead.dealValue.toLocaleString()}</span>
                      </div>
                      <p className="text-[11px] text-slate-400">{lead.company}</p>
                      <div className="pt-2 flex items-center justify-between">
                        <span className="text-[10px] text-slate-500">{lead.source}</span>
                        <button
                          onClick={() => handleTriggerInstantCall(lead)}
                          className="flex items-center gap-1 px-2 py-1 rounded bg-emerald-600 hover:bg-emerald-500 text-white text-[10px] font-semibold transition-all"
                        >
                          <PhoneCall className="w-3.5 h-3.5" />
                          <span>AI Call</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Column 2: Contacted (Voice) */}
              <div className="glass-panel rounded-2xl p-4 border border-white/10 bg-[#0c1424] space-y-3">
                <div className="flex items-center justify-between pb-2 border-b border-white/10 text-xs">
                  <span className="font-bold text-slate-300 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-indigo-400" />
                    Contacted (Voice)
                  </span>
                  <span className="text-[11px] font-mono text-slate-400">
                    {leads.filter((l) => l.stage === 'Contacted (Voice)').length}
                  </span>
                </div>

                <div className="space-y-2.5">
                  {leads.filter((l) => l.stage === 'Contacted (Voice)').map((lead) => (
                    <div key={lead.id} className="p-3.5 rounded-xl bg-white/[0.03] border border-white/5 space-y-2 text-xs">
                      <div className="flex justify-between items-start">
                        <span className="font-bold text-white">{lead.name}</span>
                        <span className="text-[10px] font-mono text-emerald-400">${lead.dealValue.toLocaleString()}</span>
                      </div>
                      <p className="text-[11px] text-slate-400">{lead.company}</p>
                      <p className="text-[10px] text-indigo-300 italic">{lead.lastActivity}</p>
                      <div className="pt-1 flex items-center gap-1.5 text-[10px] text-slate-400">
                        <Mail className="w-3.5 h-3.5 text-indigo-400" /> Follow-up active
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Column 3: Qualified & Meeting Booked */}
              <div className="glass-panel rounded-2xl p-4 border border-white/10 bg-[#0c1424] space-y-3">
                <div className="flex items-center justify-between pb-2 border-b border-white/10 text-xs">
                  <span className="font-bold text-slate-300 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-purple-400" />
                    Meeting Booked
                  </span>
                  <span className="text-[11px] font-mono text-slate-400">
                    {leads.filter((l) => l.stage === 'Qualified' || l.stage === 'Meeting Booked').length}
                  </span>
                </div>

                <div className="space-y-2.5">
                  {leads.filter((l) => l.stage === 'Qualified' || l.stage === 'Meeting Booked').map((lead) => (
                    <div key={lead.id} className="p-3.5 rounded-xl bg-indigo-950/30 border border-indigo-500/20 space-y-2 text-xs">
                      <div className="flex justify-between items-start">
                        <span className="font-bold text-white">{lead.name}</span>
                        <span className="text-[10px] font-mono text-emerald-400 font-bold">${lead.dealValue.toLocaleString()}</span>
                      </div>
                      <p className="text-[11px] text-slate-300">{lead.company}</p>
                      <div className="p-2 rounded bg-black/30 border border-white/5 text-[10px] text-slate-300">
                        <div className="flex items-center gap-1 text-emerald-400 font-semibold mb-0.5">
                          <Calendar className="w-3.5 h-3.5" /> Meeting Confirmed
                        </div>
                        <span>Synced to Google Calendar &amp; CAPI</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Column 4: Closed Won */}
              <div className="glass-panel rounded-2xl p-4 border border-emerald-500/20 bg-[#0c1c24] space-y-3">
                <div className="flex items-center justify-between pb-2 border-b border-white/10 text-xs">
                  <span className="font-bold text-emerald-300 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-400" />
                    Closed Won
                  </span>
                  <span className="text-[11px] font-mono text-emerald-400">
                    {leads.filter((l) => l.stage === 'Closed Won').length}
                  </span>
                </div>

                <div className="space-y-2.5">
                  {leads.filter((l) => l.stage === 'Closed Won').map((lead) => (
                    <div key={lead.id} className="p-3.5 rounded-xl bg-emerald-950/30 border border-emerald-500/30 space-y-2 text-xs">
                      <div className="flex justify-between items-start">
                        <span className="font-bold text-white">{lead.name}</span>
                        <span className="text-[11px] font-mono text-emerald-400 font-bold">${lead.dealValue.toLocaleString()}</span>
                      </div>
                      <p className="text-[11px] text-slate-300">{lead.company}</p>
                      <div className="text-[10px] text-emerald-400 flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5" /> Offline Deal Tag Transmitted
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>
        )}

        {/* TAB 4: WORKFLOWS */}
        {activeTab === 'workflows' && (
          <div className="space-y-6 animate-in fade-in duration-200">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2">
              <div>
                <h2 className="text-lg font-bold text-white flex items-center gap-2">
                  <Workflow className="w-5 h-5 text-purple-400" />
                  Active Automation Sequences
                </h2>
                <p className="text-xs text-slate-400">
                  Manage trigger events, multi-channel voice/SMS actions, and ad feedback synchronizations.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {workflows.map((wf) => (
                <div
                  key={wf.id}
                  className="glass-panel rounded-2xl p-6 border border-white/10 bg-[#0d1526]/80 flex flex-col justify-between space-y-4"
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-sm font-bold text-white flex items-center gap-2">
                        <Zap className="w-4 h-4 text-sky-400" />
                        {wf.name}
                      </span>
                      <button
                        onClick={() => handleToggleWorkflow(wf.id)}
                        className={`px-3 py-1 rounded-full text-xs font-semibold transition-all ${
                          wf.status === 'active'
                            ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                            : 'bg-slate-700/50 text-slate-400 border border-slate-600'
                        }`}
                      >
                        {wf.status === 'active' ? 'Active' : 'Paused'}
                      </button>
                    </div>

                    <p className="text-xs text-slate-300 leading-relaxed mb-4">
                      {wf.description}
                    </p>

                    <div className="p-3 rounded-xl bg-black/30 border border-white/5 space-y-1.5 text-xs">
                      <div className="flex justify-between text-slate-400">
                        <span>Trigger Rule:</span>
                        <span className="text-indigo-300 font-mono text-[11px]">{wf.trigger}</span>
                      </div>
                      <div className="flex justify-between text-slate-400">
                        <span>Total Runs:</span>
                        <span className="text-white font-mono">{wf.totalExecuted.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between text-slate-400">
                        <span>Success Rate:</span>
                        <span className="text-emerald-400 font-mono">{wf.successRate}</span>
                      </div>
                      <div className="flex justify-between text-slate-400">
                        <span>Last Executed:</span>
                        <span className="text-slate-300">{wf.lastRun}</span>
                      </div>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-white/5 flex items-center justify-between text-xs">
                    <span className="text-slate-400">{wf.actionCount} Automated Pipeline Steps</span>
                    <button
                      onClick={() => {
                        setActivityLogs([`Manually triggered workflow "${wf.name}"`, ...activityLogs]);
                      }}
                      className="px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-sky-300 border border-white/10 font-medium transition-colors"
                    >
                      Trigger Test Run
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 5: ADS & SEO GROWTH */}
        {activeTab === 'ads-seo' && (
          <div className="space-y-6 animate-in fade-in duration-200">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2">
              <div>
                <h2 className="text-lg font-bold text-white flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-amber-400" />
                  Ads Offline Conversion (CAPI) &amp; SEO Engine
                </h2>
                <p className="text-xs text-slate-400">
                  How revenue closed by the AI Voice Agent is fed back into Google &amp; Meta to reduce CPA and maximize ROAS.
                </p>
              </div>
            </div>

            {/* Sync Status Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="glass-panel p-5 rounded-2xl border border-white/10 bg-[#0d1526]/80 flex items-center justify-between">
                <div>
                  <div className="text-xs text-slate-400 mb-1">Meta Conversions API (CAPI)</div>
                  <div className="text-lg font-bold text-white">Connected &amp; Streaming</div>
                  <div className="text-[11px] text-emerald-400 font-mono mt-1">Event Match Quality: 9.2/10</div>
                </div>
                <div className="w-10 h-10 rounded-xl bg-blue-600/20 text-blue-400 flex items-center justify-center font-bold">
                  Meta
                </div>
              </div>

              <div className="glass-panel p-5 rounded-2xl border border-white/10 bg-[#0d1526]/80 flex items-center justify-between">
                <div>
                  <div className="text-xs text-slate-400 mb-1">Google Ads Offline (OCT)</div>
                  <div className="text-lg font-bold text-white">Live Closed Loop</div>
                  <div className="text-[11px] text-emerald-400 font-mono mt-1">GCLID Auto-Hashed</div>
                </div>
                <div className="w-10 h-10 rounded-xl bg-emerald-600/20 text-emerald-400 flex items-center justify-center font-bold">
                  GAds
                </div>
              </div>

              <div className="glass-panel p-5 rounded-2xl border border-white/10 bg-[#0d1526]/80 flex items-center justify-between">
                <div>
                  <div className="text-xs text-slate-400 mb-1">Programmatic SEO Pages</div>
                  <div className="text-lg font-bold text-white">520 Active Pages</div>
                  <div className="text-[11px] text-sky-400 font-mono mt-1">100% Mobile Indexed</div>
                </div>
                <div className="w-10 h-10 rounded-xl bg-purple-600/20 text-purple-400 flex items-center justify-center font-bold">
                  SEO
                </div>
              </div>
            </div>

            {/* In-depth details */}
            <div className="glass-panel rounded-2xl p-6 border border-white/10 bg-[#0d1526]/80 space-y-4">
              <h3 className="text-sm font-bold text-white">Offline Value Transmissions (Last 7 Days)</h3>
              <div className="space-y-3 text-xs">
                <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5 flex items-center justify-between">
                  <div>
                    <span className="font-semibold text-white">Marcus Vance (Vance Dental Group)</span>
                    <p className="text-slate-400 text-[11px]">Qualified Call Completed • Google Ads Search Campaign</p>
                  </div>
                  <div className="text-right">
                    <span className="font-mono font-bold text-emerald-400">+$18,500</span>
                    <p className="text-[10px] text-slate-500">Event &quot;Qualified_Lead&quot; Sent</p>
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5 flex items-center justify-between">
                  <div>
                    <span className="font-semibold text-white">Elena Rostova (Rostova Properties)</span>
                    <p className="text-slate-400 text-[11px]">Solar Assessment Booked • Meta Instagram Lead Ad</p>
                  </div>
                  <div className="text-right">
                    <span className="font-mono font-bold text-emerald-400">+$24,000</span>
                    <p className="text-[10px] text-slate-500">Event &quot;Schedule_Booking&quot; Sent</p>
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5 flex items-center justify-between">
                  <div>
                    <span className="font-semibold text-white">Julian Thorne (Apex Luxury)</span>
                    <p className="text-slate-400 text-[11px]">Contract Signed • Google Ads Retargeting</p>
                  </div>
                  <div className="text-right">
                    <span className="font-mono font-bold text-emerald-400">+$52,000</span>
                    <p className="text-[10px] text-slate-500">Event &quot;Closed_Won&quot; Sent</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 6: AGENT STUDIO & CONFIG */}
        {activeTab === 'agent-studio' && (
          <div className="space-y-8 animate-in fade-in duration-200">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2">
              <div>
                <h2 className="text-lg font-bold text-white flex items-center gap-2">
                  <Sliders className="w-5 h-5 text-pink-400" />
                  AI Voice Agent Studio &amp; Telephony Config
                </h2>
                <p className="text-xs text-slate-400">
                  Configure voice models, knowledge base prompts, human fallback phone numbers, and ads tracking tokens.
                </p>
              </div>

              {saveSuccess && (
                <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-xs font-semibold animate-pulse">
                  <Check className="w-3.5 h-3.5" />
                  <span>Configuration Deployed to Telephony Engine!</span>
                </div>
              )}
            </div>

            {/* Persona Model Selection Cards */}
            <div className="space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-300">
                1. Select Active Voice Persona &amp; Tone
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* Persona 1: Sarah */}
                <div
                  onClick={() => setVoicePersona('sarah')}
                  className={`p-5 rounded-2xl cursor-pointer transition-all border ${
                    voicePersona === 'sarah'
                      ? 'bg-gradient-to-b from-[#1b1c3d] to-[#0f172a] border-sky-400 shadow-lg shadow-sky-500/20 scale-[1.02]'
                      : 'bg-[#0d1424] border-white/5 hover:border-white/15'
                  }`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-bold text-white text-sm">Sarah (Warm &amp; Empathetic)</span>
                    <span className="text-[10px] px-2 py-0.5 rounded bg-sky-500/20 text-sky-300 font-mono">11Labs Neural</span>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed mb-3">
                    Optimized for dental clinics, healthcare intake, customer care, and booking appointments without friction.
                  </p>
                  <div className="text-[11px] text-slate-400 flex items-center gap-2">
                    <span>Pitch: Natural</span>
                    <span>•</span>
                    <span>Cadence: 1.0x</span>
                  </div>
                </div>

                {/* Persona 2: Alex */}
                <div
                  onClick={() => setVoicePersona('alex')}
                  className={`p-5 rounded-2xl cursor-pointer transition-all border ${
                    voicePersona === 'alex'
                      ? 'bg-gradient-to-b from-[#1b1c3d] to-[#0f172a] border-indigo-400 shadow-lg shadow-indigo-500/20 scale-[1.02]'
                      : 'bg-[#0d1424] border-white/5 hover:border-white/15'
                  }`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-bold text-white text-sm">Alex (Executive Consultant)</span>
                    <span className="text-[10px] px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-300 font-mono">Vapi Neural</span>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed mb-3">
                    Crisp, authoritative tone tailored for B2B SaaS demo scheduling, financial advisory, and high-ticket real estate.
                  </p>
                  <div className="text-[11px] text-slate-400 flex items-center gap-2">
                    <span>Pitch: Deep</span>
                    <span>•</span>
                    <span>Cadence: 1.05x</span>
                  </div>
                </div>

                {/* Persona 3: Liam */}
                <div
                  onClick={() => setVoicePersona('liam')}
                  className={`p-5 rounded-2xl cursor-pointer transition-all border ${
                    voicePersona === 'liam'
                      ? 'bg-gradient-to-b from-[#1b1c3d] to-[#0f172a] border-purple-400 shadow-lg shadow-purple-500/20 scale-[1.02]'
                      : 'bg-[#0d1424] border-white/5 hover:border-white/15'
                  }`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-bold text-white text-sm">Liam (High-Velocity Outbound)</span>
                    <span className="text-[10px] px-2 py-0.5 rounded bg-purple-500/20 text-purple-300 font-mono">Deepgram Nova</span>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed mb-3">
                    High energy and persuasive pacing. Best for speed-to-lead outbound calls, stale lead reactivation, and solar follow-ups.
                  </p>
                  <div className="text-[11px] text-slate-400 flex items-center gap-2">
                    <span>Pitch: Dynamic</span>
                    <span>•</span>
                    <span>Cadence: 1.1x</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Telephony Latency & Fallback Number Settings */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Latency Settings */}
              <div className="glass-panel rounded-2xl p-6 border border-white/10 bg-[#0d1424] space-y-4">
                <h4 className="text-xs font-bold uppercase tracking-wider text-white flex items-center gap-2">
                  <Cpu className="w-4 h-4 text-sky-400" />
                  Telephony Response Latency Target
                </h4>
                <p className="text-xs text-slate-300">
                  Select the speed vs reasoning trade-off for neural voice interruptions.
                </p>

                <div className="grid grid-cols-3 gap-2 text-xs">
                  <button
                    onClick={() => setLatencyTarget('350ms')}
                    className={`p-3 rounded-xl border text-center font-semibold transition-all ${
                      latencyTarget === '350ms'
                        ? 'bg-sky-500/20 border-sky-400 text-white shadow-md'
                        : 'bg-white/5 border-white/5 text-slate-400 hover:text-white'
                    }`}
                  >
                    <span className="block text-sm font-mono font-bold text-sky-400">350ms</span>
                    <span className="text-[10px] text-slate-400">Ultra-Fast</span>
                  </button>

                  <button
                    onClick={() => setLatencyTarget('450ms')}
                    className={`p-3 rounded-xl border text-center font-semibold transition-all ${
                      latencyTarget === '450ms'
                        ? 'bg-indigo-500/20 border-indigo-400 text-white shadow-md'
                        : 'bg-white/5 border-white/5 text-slate-400 hover:text-white'
                    }`}
                  >
                    <span className="block text-sm font-mono font-bold text-indigo-400">450ms</span>
                    <span className="text-[10px] text-slate-400">Recommended</span>
                  </button>

                  <button
                    onClick={() => setLatencyTarget('600ms')}
                    className={`p-3 rounded-xl border text-center font-semibold transition-all ${
                      latencyTarget === '600ms'
                        ? 'bg-purple-500/20 border-purple-400 text-white shadow-md'
                        : 'bg-white/5 border-white/5 text-slate-400 hover:text-white'
                    }`}
                  >
                    <span className="block text-sm font-mono font-bold text-purple-400">600ms</span>
                    <span className="text-[10px] text-slate-400">Deep Reasoning</span>
                  </button>
                </div>
              </div>

              {/* Human Forwarding Phone Number */}
              <div className="glass-panel rounded-2xl p-6 border border-white/10 bg-[#0d1424] space-y-4">
                <h4 className="text-xs font-bold uppercase tracking-wider text-white flex items-center gap-2">
                  <PhoneCall className="w-4 h-4 text-emerald-400" />
                  Human Warm Transfer Fallback Line
                </h4>
                <p className="text-xs text-slate-300">
                  When a caller explicitly asks for a human or has an emergency, the AI executes a live SIP transfer to this number.
                </p>

                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1">
                    Emergency Transfer Phone Number:
                  </label>
                  <input
                    type="tel"
                    value={forwardingNumber}
                    onChange={(e) => setForwardingNumber(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-black/40 border border-white/10 text-white font-mono text-sm focus:outline-none focus:border-emerald-400"
                  />
                  <div className="flex items-center gap-3 mt-2 text-[11px] text-slate-400">
                    <button
                      type="button"
                      onClick={() => setForwardingNumber('+1 (838) 203-7844')}
                      className="text-sky-400 hover:underline"
                    >
                      Use US Line: +1 (838) 203-7844
                    </button>
                    <span>•</span>
                    <button
                      type="button"
                      onClick={() => setForwardingNumber('+91 88251 22097')}
                      className="text-emerald-400 hover:underline"
                    >
                      Use India Line: +91 88251 22097
                    </button>
                  </div>
                </div>
              </div>

            </div>

            {/* Knowledge Base Prompt Editor */}
            <div className="glass-panel rounded-2xl p-6 border border-white/10 bg-[#0d1424] space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-white/10">
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-white flex items-center gap-2">
                    <FileText className="w-4 h-4 text-sky-400" />
                    Agent System Prompt &amp; Knowledge Base Rules
                  </h4>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Define qualification logic, booking instructions, and objection handling rules.
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() =>
                      setAgentInstructions(
                        `You are Dr. Vance's dental receptionist. Greet patients warmly, check if they have insurance, ask about dental emergency symptoms, and book them into open slots (Today 1:45 PM or 4:15 PM).`
                      )
                    }
                    className="px-2.5 py-1 rounded bg-white/5 hover:bg-white/10 text-[11px] text-slate-300"
                  >
                    Dental Template
                  </button>
                  <button
                    onClick={() =>
                      setAgentInstructions(
                        `You are an outbound speed-to-lead specialist. Dial the lead within 45s of ad submission. Ask what their monthly electric bill is, verify roof ownership, and book a free 15-min site scan.`
                      )
                    }
                    className="px-2.5 py-1 rounded bg-white/5 hover:bg-white/10 text-[11px] text-slate-300"
                  >
                    Solar Template
                  </button>
                </div>
              </div>

              <textarea
                rows={6}
                value={agentInstructions}
                onChange={(e) => setAgentInstructions(e.target.value)}
                className="w-full p-4 rounded-xl bg-black/40 border border-white/10 text-white font-mono text-xs focus:outline-none focus:border-sky-400 leading-relaxed"
              />

              <div className="flex items-center justify-between pt-2">
                <span className="text-xs text-slate-400">
                  Token count: ~180 tokens (Sub-50ms context compilation)
                </span>
                <button
                  onClick={() => {
                    setSaveSuccess(true);
                    setActivityLogs([
                      `Agent Studio updated: Persona "${voicePersona.toUpperCase()}" instructions deployed`,
                      ...activityLogs
                    ]);
                    setTimeout(() => setSaveSuccess(false), 3000);
                  }}
                  className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-sky-500 to-indigo-600 hover:opacity-90 text-white text-xs font-bold shadow-lg shadow-indigo-600/25 transition-all"
                >
                  Save &amp; Deploy to Telephony Engine
                </button>
              </div>
            </div>

            {/* Real-time Voice Tester Playground */}
            <div className="glass-panel rounded-2xl p-6 border border-white/10 bg-[#0d1424] space-y-4">
              <h4 className="text-xs font-bold uppercase tracking-wider text-white flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-emerald-400" />
                Live Persona Speech Playground
              </h4>
              <p className="text-xs text-slate-300">
                Type any customer inquiry below to test how {voicePersona.toUpperCase()} answers in real-time.
              </p>

              <div className="flex flex-col sm:flex-row items-center gap-3">
                <input
                  type="text"
                  value={testSpeechInput}
                  onChange={(e) => setTestSpeechInput(e.target.value)}
                  className="flex-1 w-full px-4 py-2.5 rounded-xl bg-black/40 border border-white/10 text-white text-xs focus:outline-none focus:border-emerald-400"
                  placeholder="e.g. What are your consultation hours?"
                />

                <button
                  onClick={() => {
                    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
                      window.speechSynthesis.cancel();
                      setIsSpeakingTest(true);
                      const responseSample =
                        voicePersona === 'sarah'
                          ? `Hi there! We are open Monday through Friday from 8 AM to 6 PM, and we have an emergency slot available this Thursday at 2:30 PM. Would you like me to reserve that for you?`
                          : voicePersona === 'alex'
                          ? `Thank you for inquiring. We have solutions architect consultations open Thursday afternoon at 2:00 PM EST. I will send calendar details immediately.`
                          : `Hey! Liam here. Thursday afternoon at 3:00 PM is wide open. Let us lock that in right now so you do not miss it!`;

                      const utter = new SpeechSynthesisUtterance(responseSample);
                      utter.rate = voicePersona === 'liam' ? 1.1 : 1.0;
                      utter.pitch = voicePersona === 'alex' ? 0.9 : 1.0;
                      utter.onend = () => setIsSpeakingTest(false);
                      window.speechSynthesis.speak(utter);
                    }
                  }}
                  className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition-all shadow-md flex items-center justify-center gap-2 shrink-0"
                >
                  <Volume2 className="w-4 h-4" />
                  <span>{isSpeakingTest ? 'Speaking...' : 'Test Voice Speech'}</span>
                </button>
              </div>
            </div>

            {/* API Webhook URLs Hub */}
            <div className="glass-panel rounded-2xl p-6 border border-white/10 bg-[#0d1424] space-y-4">
              <h4 className="text-xs font-bold uppercase tracking-wider text-white flex items-center gap-2">
                <Key className="w-4 h-4 text-purple-400" />
                Webhook Integration Endpoints (Ready to Plug Into Meta &amp; Google)
              </h4>

              <div className="space-y-3 text-xs">
                <div className="p-3 rounded-xl bg-black/40 border border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <span className="font-semibold text-white">Inbound Lead Webhook URL</span>
                    <p className="text-[11px] text-slate-400 font-mono">POST /api/leads</p>
                  </div>
                  <span className="text-[11px] font-mono text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded border border-emerald-500/20">
                    Active (Speed-to-Lead Dialing)
                  </span>
                </div>

                <div className="p-3 rounded-xl bg-black/40 border border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <span className="font-semibold text-white">Offline Conversions CAPI Dispatcher</span>
                    <p className="text-[11px] text-slate-400 font-mono">POST /api/conversions</p>
                  </div>
                  <span className="text-[11px] font-mono text-sky-400 bg-sky-500/10 px-2.5 py-1 rounded border border-sky-500/20">
                    Connected (Meta CAPI &amp; Google OCT)
                  </span>
                </div>

                <div className="p-3 rounded-xl bg-black/40 border border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <span className="font-semibold text-white">Telephony Status Webhook</span>
                    <p className="text-[11px] text-slate-400 font-mono">POST /api/voice/webhook</p>
                  </div>
                  <span className="text-[11px] font-mono text-purple-400 bg-purple-500/10 px-2.5 py-1 rounded border border-purple-500/20">
                    Listening (Vapi / Retell / Twilio)
                  </span>
                </div>
              </div>
            </div>

          </div>
        )}

      </div>

      {/* POPUP 1: Call Transcript & Audio Player Modal */}
      {selectedCall && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
          <div className="relative w-full max-w-2xl rounded-2xl glass-panel p-6 sm:p-8 border border-white/20 bg-[#0d162a] shadow-2xl max-h-[90vh] overflow-y-auto">
            
            <button
              onClick={() => {
                setSelectedCall(null);
                setIsPlayingAudio(false);
              }}
              className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white rounded-lg transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
                <PhoneCall className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">{selectedCall.contactName}</h3>
                <p className="text-xs text-slate-400 font-mono">{selectedCall.phoneNumber} • {selectedCall.time} ({selectedCall.date})</p>
              </div>
            </div>

            {/* Audio Wave Player Simulation */}
            <div className="p-4 rounded-xl bg-[#070b14] border border-white/10 mb-6">
              <div className="flex items-center justify-between mb-3 text-xs">
                <span className="text-slate-400 flex items-center gap-2">
                  <Volume2 className="w-4 h-4 text-sky-400" />
                  Call Audio Recording
                </span>
                <span className="font-mono text-slate-300">{selectedCall.audioDuration}</span>
              </div>

              <div className="flex items-center gap-4">
                <button
                  onClick={() => setIsPlayingAudio(!isPlayingAudio)}
                  className="w-10 h-10 rounded-full bg-indigo-600 hover:bg-indigo-500 text-white flex items-center justify-center shadow-lg transition-all active:scale-95 shrink-0"
                >
                  {isPlayingAudio ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5 fill-current" />}
                </button>

                <div className="flex-1 flex items-center gap-1 h-8 px-2 bg-white/5 rounded-lg overflow-hidden">
                  {[...Array(30)].map((_, i) => (
                    <span
                      key={i}
                      className={`flex-1 rounded-full transition-all duration-300 ${
                        isPlayingAudio ? 'bg-indigo-400 animate-pulse' : 'bg-slate-700'
                      }`}
                      style={{
                        height: `${Math.max(15, (Math.sin(i * 0.5) + 1) * 45)}%`
                      }}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Summary */}
            <div className="p-3.5 rounded-xl bg-white/5 border border-white/5 mb-6 text-xs space-y-1">
              <span className="font-bold text-white">AI Call Executive Summary:</span>
              <p className="text-slate-300 leading-relaxed">{selectedCall.summary}</p>
            </div>

            {/* Full Transcript */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Verbatim Transcript</h4>
              <div className="space-y-2.5 max-h-60 overflow-y-auto pr-2">
                {selectedCall.transcript.map((line, idx) => (
                  <div
                    key={idx}
                    className={`p-3 rounded-xl text-xs space-y-1 ${
                      line.speaker === 'agent'
                        ? 'bg-indigo-950/40 border border-indigo-500/20 ml-4'
                        : 'bg-white/5 border border-white/5 mr-4'
                    }`}
                  >
                    <div className="flex justify-between items-center text-[10px] text-slate-400">
                      <span className={line.speaker === 'agent' ? 'font-bold text-sky-400' : 'font-bold text-slate-300'}>
                        {line.speaker === 'agent' ? 'Apex Autonomous Voice Agent' : selectedCall.contactName}
                      </span>
                      <span className="font-mono">{line.timestamp}</span>
                    </div>
                    <p className="text-slate-200">{line.text}</p>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      )}

      {/* POPUP 2: Add Lead & Trigger Call Modal */}
      {isAddLeadModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
          <div className="relative w-full max-w-md rounded-2xl glass-panel p-6 sm:p-8 border border-white/20 bg-[#0d162a] shadow-2xl">
            
            <button
              onClick={() => setIsAddLeadModalOpen(false)}
              className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white rounded-lg transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-lg font-bold text-white mb-1">Add Lead &amp; Trigger AI Outreach</h3>
            <p className="text-xs text-slate-400 mb-5">
              Instantly simulates speed-to-lead calling and creates a CRM record.
            </p>

            <form onSubmit={handleCreateLead} className="space-y-3.5 text-xs">
              <div>
                <label className="block font-semibold text-slate-300 mb-1">Contact Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Liam Foster"
                  value={newLeadForm.name}
                  onChange={(e) => setNewLeadForm({ ...newLeadForm, name: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-white/5 border border-white/10 text-white text-xs focus:outline-none focus:border-sky-500"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-300 mb-1">Company / Organization</label>
                <input
                  type="text"
                  placeholder="e.g. Foster Auto Group"
                  value={newLeadForm.company}
                  onChange={(e) => setNewLeadForm({ ...newLeadForm, company: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-white/5 border border-white/10 text-white text-xs focus:outline-none focus:border-sky-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-300 mb-1">Phone Number</label>
                  <input
                    type="tel"
                    required
                    placeholder="+1 (838) 203-7844"
                    value={newLeadForm.phone}
                    onChange={(e) => setNewLeadForm({ ...newLeadForm, phone: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-white/5 border border-white/10 text-white text-xs focus:outline-none focus:border-sky-500"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-300 mb-1">Email</label>
                  <input
                    type="email"
                    required
                    placeholder="nishantsc0@proton.me"
                    value={newLeadForm.email}
                    onChange={(e) => setNewLeadForm({ ...newLeadForm, email: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-white/5 border border-white/10 text-white text-xs focus:outline-none focus:border-sky-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-300 mb-1">Estimated Deal ($)</label>
                  <input
                    type="number"
                    value={newLeadForm.dealValue}
                    onChange={(e) => setNewLeadForm({ ...newLeadForm, dealValue: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-white/5 border border-white/10 text-white text-xs focus:outline-none focus:border-sky-500 font-mono"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-300 mb-1">Acquisition Source</label>
                  <select
                    value={newLeadForm.source}
                    onChange={(e) => setNewLeadForm({ ...newLeadForm, source: e.target.value as any })}
                    className="w-full px-3 py-2 rounded-xl bg-[#090e1a] border border-white/10 text-white text-xs focus:outline-none focus:border-sky-500"
                  >
                    <option value="Google Ads">Google Ads</option>
                    <option value="Meta Ads">Meta Ads</option>
                    <option value="Programmatic SEO">Programmatic SEO</option>
                    <option value="Website Direct">Website Direct</option>
                  </select>
                </div>
              </div>

              <div className="pt-3">
                <button
                  type="submit"
                  className="w-full py-2.5 rounded-xl font-bold bg-gradient-to-r from-sky-500 to-indigo-600 text-white shadow-lg transition-all"
                >
                  Create &amp; Dispatch Speed-to-Lead Call
                </button>
              </div>
            </form>

          </div>
        </div>
      )}

    </div>
  );
}

'use client';

import React, { useState, useRef, useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import {
  X,
  Minus,
  Send,
  PhoneCall,
  ArrowUpRight,
  CheckCircle2,
  AlertCircle,
  Lock,
  Sparkles,
} from 'lucide-react';
import { BRAND_INFO } from '@/data/apexData';
import { useDemoAccess } from './DemoAccessProvider';
import type { AssistantAction } from '@/app/api/apex/chat/route';
import { trackEvent } from '@/lib/analytics';

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  actions?: AssistantAction[];
}

const WELCOME_MESSAGE: ChatMessage = {
  id: 'apex-welcome',
  role: 'assistant',
  content:
    "Hello! I'm APEX. I can help you explore our AI receptionist, appointment booking, and automation solutions. What would you like to know?",
};

const QUICK_REPLIES = [
  'How Does AI Receptionist Work?',
  'Appointment Booking',
  'Live AI Demo',
  'CRM & Calendar Sync',
  'Pricing & Packages',
  'Talk to Our Team',
];

interface ApexChatWindowProps {
  isOpen: boolean;
  isLightSurface: boolean;
  onMinimize: () => void;
  onClose: () => void;
}

/**
 * Floating APEX interactive AI chat panel with typing telemetry, verified service & pricing answers,
 * quick replies, and real team handoff / live demo actions.
 */
export default function ApexChatWindow({
  isOpen,
  isLightSurface,
  onMinimize,
  onClose,
}: ApexChatWindowProps) {
  const router = useRouter();
  const pathname = usePathname();
  const { isUnlocked, openDemoModal } = useDemoAccess();

  const [messages, setMessages] = useState<ChatMessage[]>([WELCOME_MESSAGE]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  // Team handoff lead capture state (only shown when user asks to talk to the team)
  const [showTeamForm, setShowTeamForm] = useState(false);
  const [leadName, setLeadName] = useState('');
  const [leadEmail, setLeadEmail] = useState('');
  const [leadCompany, setLeadCompany] = useState('');
  const [leadNotes, setLeadNotes] = useState('');
  const [leadError, setLeadError] = useState('');
  const [isSendingLead, setIsSendingLead] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping, showTeamForm]);

  useEffect(() => {
    if (isOpen) {
      const timer = setTimeout(() => inputRef.current?.focus(), 180);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  const sendMessage = async (rawText: string) => {
    const clean = rawText.trim();
    if (!clean || isTyping) return;

    trackEvent('apex_chat_message_sent', {
      path: pathname || '/',
      unlocked: isUnlocked,
    });

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      content: clean,
    };

    const nextMessages = [...messages, userMsg];
    setMessages(nextMessages);
    setInput('');
    setIsTyping(true);

    if (clean.toLowerCase().includes('talk to our team')) {
      setShowTeamForm(true);
    }

    try {
      const res = await fetch('/api/apex/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: clean,
          history: nextMessages.slice(-6).map((m) => ({
            role: m.role,
            content: m.content,
          })),
          isUnlocked,
          currentPath: pathname,
        }),
      });

      const data = await res.json().catch(() => null);
      const assistantMsg: ChatMessage = {
        id: `a-${Date.now()}`,
        role: 'assistant',
        content:
          data?.reply ||
          'I can help explain our 24/7 AI Voice Receptionist, appointment booking, or setup packages. Feel free to try our live demo or message our team.',
        actions: Array.isArray(data?.actions) ? data.actions : undefined,
      };
      setMessages((prev) => [...prev, assistantMsg]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: 'assistant',
          content:
            'Connection hiccup reaching the assistant service. You can still test the Live AI Demo or send a request directly to our team below.',
          actions: [
            { type: 'open-demo', label: 'Try Live AI Demo' },
            { type: 'open-team-form', label: 'Talk to Our Team' },
          ],
        },
      ]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleActionClick = (action: AssistantAction) => {
    trackEvent('apex_assistant_cta', {
      action: action.type,
      unlocked: isUnlocked,
    });
    if (action.type === 'open-demo') {
      if (isUnlocked) {
        window.location.href = `tel:${BRAND_INFO.phone}`;
      } else {
        openDemoModal('apex-assistant-chat');
      }
      return;
    }

    if (action.type === 'open-team-form') {
      setShowTeamForm(true);
      return;
    }

    if (action.type === 'scroll-pricing') {
      const target = document.getElementById('pricing');
      if (target) {
        onMinimize();
        target.scrollIntoView({ behavior: 'smooth' });
      } else {
        onClose();
        router.push('/pricing');
      }
    }
  };

  const handleTeamLeadSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLeadError('');
    setIsSendingLead(true);

    try {
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: leadName.trim(),
          email: leadEmail.trim(),
          company: leadCompany.trim() || undefined,
          source: `APEX Assistant (${pathname || '/'})`,
          notes:
            leadNotes.trim() ||
            'Requested AI Voice Receptionist setup discussion via APEX Assistant',
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setLeadError(data?.error || 'Please enter your valid name and email address.');
        setIsSendingLead(false);
        return;
      }

      setShowTeamForm(false);
      trackEvent('lead_submitted', {
        source: 'apex_assistant',
        path: pathname || '/',
        hasCompany: Boolean(leadCompany.trim()),
      });
      setLeadName('');
      setLeadEmail('');
      setLeadCompany('');
      setLeadNotes('');
      setMessages((prev) => [
        ...prev,
        {
          id: `sys-${Date.now()}`,
          role: 'assistant',
          content: `Sent! Ticket ${data?.ticketId || 'logged'} has been dispatched to the Apex & Core team. Expect a direct follow-up shortly.`,
        },
      ]);
    } catch {
      setLeadError('Network error submitting your request. Please try again.');
    } finally {
      setIsSendingLead(false);
    }
  };

  const surfaceShell = isLightSurface
    ? 'bg-white/95 backdrop-blur-xl border-slate-200/90 text-[#0F172A] shadow-[0_20px_60px_-12px_rgba(37,99,235,0.22),0_0_0_1px_rgba(59,130,246,0.12)]'
    : 'bg-[#0F131A]/95 backdrop-blur-xl border-[#2A3346] text-[#F3F4F6] shadow-[0_20px_60px_-12px_rgba(0,0,0,0.75),0_0_32px_rgba(59,130,246,0.18)]';

  const headerShell = isLightSurface
    ? 'bg-gradient-to-r from-slate-50 via-blue-50/70 to-violet-50/70 border-b border-slate-200/80'
    : 'bg-gradient-to-r from-[#131822] via-[#151D2C] to-[#19172A] border-b border-[#232B3B]';

  const assistantBubble = isLightSurface
    ? 'bg-slate-100/95 border border-slate-200/80 text-[#0F172A]'
    : 'bg-[#171C26] border border-[#252D3D] text-[#E5E7EB]';

  const userBubble =
    'bg-gradient-to-r from-[#2563EB] via-[#0EA5E9] to-[#6366F1] text-white shadow-sm';

  const chipStyle = isLightSurface
    ? 'bg-slate-50 hover:bg-blue-50 border-slate-200 hover:border-blue-300 text-[#334155] hover:text-[#1D4ED8]'
    : 'bg-[#141923] hover:bg-[#1B2434] border-[#263042] hover:border-[#38BDF8]/60 text-[#CBD5E1] hover:text-white';

  const inputStyle = isLightSurface
    ? 'bg-slate-50 border-slate-200 text-[#0F172A] placeholder:text-slate-400 focus:border-[#2563EB] focus:bg-white'
    : 'bg-[#12161F] border-[#263042] text-[#F3F4F6] placeholder:text-[#64748B] focus:border-[#38BDF8]';

  return (
    <div
      className={`w-[calc(100vw-1.5rem)] sm:w-[24.5rem] rounded-2xl border overflow-hidden flex flex-col transition-all duration-300 origin-bottom ${surfaceShell} ${
        isOpen
          ? 'opacity-100 scale-100 translate-y-0 pointer-events-auto visible'
          : 'opacity-0 scale-95 translate-y-3 pointer-events-none invisible'
      }`}
      role="dialog"
      aria-label="APEX AI Assistant Chat"
      aria-hidden={!isOpen}
    >
      {/* Header */}
      <div className={`px-4 py-3.5 flex items-center justify-between gap-3 ${headerShell}`}>
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="relative w-8 h-8 rounded-full bg-gradient-to-tr from-[#2563EB]/20 via-[#06B6D4]/20 to-[#8B5CF6]/25 border border-[#38BDF8]/40 flex items-center justify-center shrink-0">
            <Sparkles className="w-4 h-4 text-[#38BDF8] apex-sparkle" />
            <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-[#10B981] ring-2 ring-current/10" />
          </div>
          <div className="min-w-0">
            <div className="text-xs font-bold tracking-tight flex items-center gap-1.5">
              <span>APEX AI Assistant</span>
            </div>
            <div className="text-[10px] font-medium text-[#10B981] flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-[#10B981] animate-pulse" />
              <span>Online • Instant Solutions Guide</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            onClick={onMinimize}
            aria-label="Minimize APEX Assistant"
            title="Minimize"
            className={`w-7 h-7 rounded-lg flex items-center justify-center transition-colors cursor-pointer ${
              isLightSurface
                ? 'text-slate-500 hover:bg-slate-200/70 hover:text-slate-800'
                : 'text-[#94A3B8] hover:bg-white/10 hover:text-white'
            }`}
          >
            <Minus className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close APEX Assistant"
            title="Close"
            className={`w-7 h-7 rounded-lg flex items-center justify-center transition-colors cursor-pointer ${
              isLightSurface
                ? 'text-slate-500 hover:bg-slate-200/70 hover:text-slate-800'
                : 'text-[#94A3B8] hover:bg-white/10 hover:text-white'
            }`}
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Conversation Thread */}
      <div className="p-4 space-y-3.5 max-h-[55vh] sm:max-h-[24rem] overflow-y-auto text-xs scroll-smooth">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex flex-col apex-msg-enter ${
              msg.role === 'user' ? 'items-end' : 'items-start'
            }`}
          >
            <div
              className={`max-w-[88%] px-3.5 py-2.5 rounded-2xl leading-relaxed whitespace-pre-line ${
                msg.role === 'user'
                  ? `${userBubble} rounded-br-sm`
                  : `${assistantBubble} rounded-bl-sm`
              }`}
            >
              {msg.content}
            </div>

            {msg.actions && msg.actions.length > 0 && (
              <div className="mt-2 flex flex-wrap gap-1.5">
                {msg.actions.map((act, idx) => (
                  <button
                    key={`${msg.id}-act-${idx}`}
                    type="button"
                    onClick={() => handleActionClick(act)}
                    className={`px-2.5 py-1.5 rounded-lg border text-[11px] font-semibold inline-flex items-center gap-1.5 transition-all cursor-pointer ${
                      act.type === 'open-demo'
                        ? isLightSurface
                          ? 'bg-emerald-50 border-emerald-300 text-emerald-700 hover:bg-emerald-100'
                          : 'bg-[#10B981]/15 border-[#10B981]/45 text-[#34D399] hover:bg-[#10B981]/25'
                        : chipStyle
                    }`}
                  >
                    {act.type === 'open-demo' ? (
                      <PhoneCall className="w-3 h-3 shrink-0" />
                    ) : act.type === 'scroll-pricing' && !isUnlocked ? (
                      <Lock className="w-3 h-3 shrink-0" />
                    ) : (
                      <ArrowUpRight className="w-3 h-3 shrink-0" />
                    )}
                    <span>{act.label}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        ))}

        {/* Typing Indicator */}
        {isTyping && (
          <div className="flex items-start apex-msg-enter">
            <div className={`px-3.5 py-2.5 rounded-2xl rounded-bl-sm ${assistantBubble} inline-flex items-center gap-1`}>
              <span className="w-1.5 h-1.5 rounded-full bg-[#38BDF8] apex-dot-1" />
              <span className="w-1.5 h-1.5 rounded-full bg-[#3B82F6] apex-dot-2" />
              <span className="w-1.5 h-1.5 rounded-full bg-[#8B5CF6] apex-dot-3" />
            </div>
          </div>
        )}

        {/* Real Team Contact Form inside Chat */}
        {showTeamForm && (
          <form
            onSubmit={handleTeamLeadSubmit}
            className={`p-3.5 rounded-xl border space-y-2.5 apex-msg-enter ${
              isLightSurface
                ? 'bg-slate-50 border-slate-200'
                : 'bg-[#131822] border-[#252E40]'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#10B981]" />
                <span>Connect With Our Team</span>
              </span>
              <button
                type="button"
                onClick={() => setShowTeamForm(false)}
                className="text-[10px] opacity-70 hover:opacity-100 cursor-pointer"
              >
                Hide
              </button>
            </div>

            {leadError && (
              <div className="text-[11px] text-rose-500 flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                <span>{leadError}</span>
              </div>
            )}

            <input
              type="text"
              required
              minLength={2}
              value={leadName}
              onChange={(e) => setLeadName(e.target.value)}
              placeholder="Your Name *"
              className={`w-full px-2.5 py-1.5 rounded-lg border text-xs outline-none ${inputStyle}`}
            />
            <input
              type="email"
              required
              value={leadEmail}
              onChange={(e) => setLeadEmail(e.target.value)}
              placeholder="Valid Email ID *"
              className={`w-full px-2.5 py-1.5 rounded-lg border text-xs outline-none ${inputStyle}`}
            />
            <input
              type="text"
              value={leadCompany}
              onChange={(e) => setLeadCompany(e.target.value)}
              placeholder="Company Name (Optional)"
              className={`w-full px-2.5 py-1.5 rounded-lg border text-xs outline-none ${inputStyle}`}
            />
            <input
              type="text"
              value={leadNotes}
              onChange={(e) => setLeadNotes(e.target.value)}
              placeholder="What would you like to automate?"
              className={`w-full px-2.5 py-1.5 rounded-lg border text-xs outline-none ${inputStyle}`}
            />
            <button
              type="submit"
              disabled={isSendingLead}
              className="w-full py-2 rounded-lg bg-[#10B981] hover:bg-[#059669] text-[#0D0F12] font-bold text-xs transition-colors cursor-pointer disabled:opacity-60"
            >
              {isSendingLead ? 'Sending...' : 'Send to Engineering Team'}
            </button>
          </form>
        )}

        {/* Quick Reply Chips */}
        <div className="pt-1">
          <div className="text-[10px] font-mono uppercase tracking-wider opacity-60 mb-1.5">
            Suggested Questions
          </div>
          <div className="flex flex-wrap gap-1.5">
            {QUICK_REPLIES.map((chip) => (
              <button
                key={chip}
                type="button"
                onClick={() => sendMessage(chip)}
                className={`px-2.5 py-1.5 rounded-full border text-[11px] font-medium transition-all cursor-pointer ${chipStyle}`}
              >
                {chip}
              </button>
            ))}
          </div>
        </div>

        <div ref={messagesEndRef} />
      </div>

      {/* Input Bar */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          sendMessage(input);
        }}
        className={`p-3 border-t flex items-center gap-2 ${
          isLightSurface ? 'border-slate-200/80 bg-white' : 'border-[#232B3B] bg-[#0C1017]'
        }`}
      >
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault();
              sendMessage(input);
            }
          }}
          placeholder="Ask APEX about AI receptionist, booking, or plans..."
          className={`flex-1 min-h-[40px] px-3 py-2 rounded-xl border text-xs outline-none transition-colors ${inputStyle}`}
        />
        <button
          type="submit"
          disabled={!input.trim() || isTyping}
          aria-label="Send message to APEX"
          className="w-10 h-10 rounded-xl bg-gradient-to-r from-[#2563EB] via-[#06B6D4] to-[#8B5CF6] text-white flex items-center justify-center shadow-sm hover:brightness-110 active:scale-95 transition-all disabled:opacity-45 cursor-pointer shrink-0"
        >
          <Send className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
}

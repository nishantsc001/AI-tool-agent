'use client';

import React, { useState } from 'react';
import { usePathname } from 'next/navigation';
import {
  MessageSquare,
  X,
  Send,
  PhoneCall,
  Mail,
  ShieldCheck,
  CheckCircle2,
  ExternalLink,
  ChevronRight,
  Clock,
  Sparkles,
  Bot
} from 'lucide-react';
import { BRAND_INFO } from '@/data/apexData';

const QUICK_TOPICS = [
  'Request Technical Intake Audit',
  'Autonomous Voice Telephony Inquiry',
  'CRM & Database Orchestration',
  'Custom Web Platform Architecture',
];

export default function EngineeringChatWidget() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [selectedTopic, setSelectedTopic] = useState<string>('');
  const [message, setMessage] = useState('');
  const [emailOrPhone, setEmailOrPhone] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  // Do not occlude full-screen creative studio workflows
  if (pathname?.startsWith('/shorts-studio')) {
    return null;
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailOrPhone.trim()) return;

    setIsSubmitting(true);
    try {
      await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: 'Live Chat Inquiry',
          workEmail: emailOrPhone.includes('@') ? emailOrPhone : 'provided-phone@chat.inquiry',
          phone: !emailOrPhone.includes('@') ? emailOrPhone : undefined,
          bottleneck: selectedTopic || 'Live Chat General Technical Inquiry',
          currentStack: 'Chat Widget Client Dispatch',
          projectNotes: message || `User initiated direct chat for: ${selectedTopic || 'General consultation'}`,
        }),
      });
      setSubmitted(true);
    } catch {
      // Graceful offline fallback
      setSubmitted(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setSubmitted(false);
    setMessage('');
    setSelectedTopic('');
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 font-sans print:hidden">
      {/* Expanded Chat Drawer / Popover */}
      {isOpen && (
        <div className="mb-3 w-[22rem] sm:w-[24rem] max-w-[calc(100vw-2rem)] bg-[#14171D] border border-[#232730] rounded-lg shadow-2xl overflow-hidden flex flex-col transition-all duration-200">
          {/* Header */}
          <div className="bg-[#101318] p-4 border-b border-[#232730] flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="relative w-8 h-8 rounded bg-[#181C24] border border-[#232730] flex items-center justify-center">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/logo-icon.svg"
                  alt="Apex & Core"
                  className="w-5 h-5 object-contain"
                />
                <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-[#10B981] border-2 border-[#101318]" />
              </div>
              <div>
                <div className="text-xs font-bold text-[#F3F4F6] flex items-center gap-1.5">
                  <span>Systems Engineering Desk</span>
                </div>
                <div className="text-[10px] text-[#10B981] flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#10B981] animate-pulse" />
                  <span>Online • Typical response &lt;5 mins</span>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="w-7 h-7 rounded text-[#9CA3AF] hover:text-white hover:bg-[#1C2028] flex items-center justify-center transition-colors cursor-pointer"
              aria-label="Close Chat"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Body */}
          <div className="p-4 space-y-4 max-h-[28rem] overflow-y-auto text-xs">
            {submitted ? (
              <div className="py-6 text-center space-y-3">
                <div className="w-12 h-12 mx-auto rounded-full bg-[#10B981]/15 border border-[#10B981]/30 flex items-center justify-center text-[#10B981]">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <div className="text-sm font-bold text-[#F3F4F6]">
                  Inquiry Dispatched Directly to Engineers
                </div>
                <p className="text-xs text-[#9CA3AF] max-w-xs mx-auto leading-relaxed">
                  Thank you. A systems architect has received your brief and will connect via{' '}
                  <span className="text-[#34D399] font-medium">{emailOrPhone}</span> shortly.
                </p>
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={handleReset}
                    className="text-xs text-[#60A5FA] hover:underline"
                  >
                    Submit another inquiry
                  </button>
                </div>
              </div>
            ) : (
              <>
                {/* Instant Real-Time Channels */}
                <div>
                  <div className="text-[10px] font-semibold text-[#6B7280] uppercase tracking-wider mb-2">
                    Instant Communication Channels
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    {/* WhatsApp */}
                    <a
                      href={`https://wa.me/${BRAND_INFO.whatsapp}?text=Hello%20Apex%20%26%20Core%20Systems,%20I%20would%20like%20to%20discuss%20a%20technical%20project.`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2.5 bg-[#101318] border border-[#232730] hover:border-[#22C55E]/60 rounded flex items-center gap-2 text-left transition-colors group cursor-pointer"
                    >
                      <div className="w-6 h-6 rounded bg-[#22C55E]/10 flex items-center justify-center text-[#22C55E] shrink-0">
                        <MessageSquare className="w-3.5 h-3.5" />
                      </div>
                      <div className="truncate">
                        <div className="text-[11px] font-bold text-[#F3F4F6] group-hover:text-[#22C55E] transition-colors">
                          WhatsApp
                        </div>
                        <div className="text-[9px] text-[#9CA3AF] truncate">
                          {BRAND_INFO.whatsappDisplay || '+91-8825122097'}
                        </div>
                      </div>
                    </a>

                    {/* US Direct Hotline */}
                    <a
                      href={`tel:${BRAND_INFO.phone}`}
                      className="p-2.5 bg-[#101318] border border-[#232730] hover:border-[#3B82F6]/60 rounded flex items-center gap-2 text-left transition-colors group cursor-pointer"
                    >
                      <div className="w-6 h-6 rounded bg-[#3B82F6]/10 flex items-center justify-center text-[#3B82F6] shrink-0">
                        <PhoneCall className="w-3.5 h-3.5" />
                      </div>
                      <div className="truncate">
                        <div className="text-[11px] font-bold text-[#F3F4F6] group-hover:text-[#3B82F6] transition-colors">
                          US Telephone
                        </div>
                        <div className="text-[9px] text-[#9CA3AF] truncate">
                          {BRAND_INFO.phoneDisplay}
                        </div>
                      </div>
                    </a>
                  </div>
                </div>

                {/* Direct Message Dispatch Form */}
                <form onSubmit={handleSubmit} className="space-y-3 pt-2 border-t border-[#1E232E]">
                  <div className="text-[10px] font-semibold text-[#6B7280] uppercase tracking-wider">
                    Or Leave a Direct Engineering Brief
                  </div>

                  {/* Quick Topics */}
                  <div className="flex flex-wrap gap-1.5">
                    {QUICK_TOPICS.map((topic) => (
                      <button
                        key={topic}
                        type="button"
                        onClick={() => setSelectedTopic(topic)}
                        className={`text-[10px] px-2 py-1 rounded transition-colors cursor-pointer border ${
                          selectedTopic === topic
                            ? 'bg-[#1E293B] border-[#3B82F6] text-[#60A5FA]'
                            : 'bg-[#101318] border-[#232730] text-[#9CA3AF] hover:text-white hover:border-[#384152]'
                        }`}
                      >
                        {topic}
                      </button>
                    ))}
                  </div>

                  {/* Message Input */}
                  <div>
                    <textarea
                      rows={2}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder={selectedTopic ? `Details for ${selectedTopic}...` : 'How can our systems team assist your organization?'}
                      className="w-full bg-[#101318] border border-[#232730] focus:border-[#3B82F6] rounded p-2 text-xs text-[#F3F4F6] placeholder-[#6B7280] outline-none resize-none"
                    />
                  </div>

                  {/* Contact Info (Email or Phone) */}
                  <div>
                    <input
                      type="text"
                      required
                      value={emailOrPhone}
                      onChange={(e) => setEmailOrPhone(e.target.value)}
                      placeholder="Your Work Email or Phone Number *"
                      className="w-full bg-[#101318] border border-[#232730] focus:border-[#3B82F6] rounded px-2.5 py-2 text-xs text-[#F3F4F6] placeholder-[#6B7280] outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full btn-institutional-primary text-xs py-2.5 flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <span>Transmitting...</span>
                    ) : (
                      <>
                        <span>Connect With an Architect</span>
                        <Send className="w-3.5 h-3.5" />
                      </>
                    )}
                  </button>
                </form>
              </>
            )}

            {/* Direct Email Link in Footer */}
            <div className="pt-2 border-t border-[#1E232E] flex items-center justify-between text-[10px] text-[#6B7280]">
              <span className="flex items-center gap-1">
                <ShieldCheck className="w-3 h-3 text-[#10B981]" />
                <span>Encrypted &amp; Confidential</span>
              </span>
              <a
                href={`mailto:${BRAND_INFO.email}`}
                className="hover:text-white text-[#9CA3AF] transition-colors"
              >
                {BRAND_INFO.email}
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Floating Chat Trigger Button */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="group relative flex items-center gap-2.5 px-4 py-3 rounded-full bg-[#14171D] hover:bg-[#1A1F27] border border-[#232730] hover:border-[#3B82F6] shadow-xl text-white transition-all cursor-pointer"
        aria-label="Open Live Engineering Chat Desk"
      >
        <div className="relative flex items-center justify-center">
          <MessageSquare className="w-4 h-4 text-[#3B82F6] group-hover:scale-110 transition-transform" />
          <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-[#10B981] animate-ping" />
          <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-[#10B981]" />
        </div>

        <div className="text-left hidden sm:block">
          <div className="text-xs font-semibold text-[#F3F4F6] flex items-center gap-1.5">
            <span>Engineering Desk</span>
          </div>
          <div className="text-[10px] text-[#9CA3AF] leading-none">
            Direct Chat &amp; Intake
          </div>
        </div>

        {/* Unread / Status badge */}
        <span className="text-[10px] font-mono font-medium px-1.5 py-0.5 rounded bg-[#101318] border border-[#232730] text-[#10B981]">
          LIVE
        </span>
      </button>
    </div>
  );
}


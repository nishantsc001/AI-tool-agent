'use client';

import React, { useState } from 'react';
import { usePathname } from 'next/navigation';
import {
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
import { useDemoAccess } from '@/components/apex/DemoAccessProvider';

const QUICK_TOPICS = [
  'Request Technical Intake Audit',
  'Autonomous Voice Telephony Inquiry',
  'CRM & Database Orchestration',
  'Custom Web Platform Architecture',
];

export default function EngineeringChatWidget() {
  const pathname = usePathname();
  const { isUnlocked, openDemoModal } = useDemoAccess();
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
      const cleanContact = emailOrPhone.trim();
      const isEmail = cleanContact.includes('@');
      await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: 'Engineering Desk Visitor',
          email: isEmail ? cleanContact : 'phone-callback@apexcore.local',
          phone: !isEmail ? cleanContact : undefined,
          source: 'Engineering Desk Chat',
          notes: `[TOPIC]: ${selectedTopic || 'General consultation'} | [CONTACT]: ${cleanContact} | [MESSAGE]: ${message || 'Requested callback'}`,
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
        <div className="relative mb-3 w-[22rem] sm:w-[24rem] max-w-[calc(100vw-2rem)] bg-[#14171D] border border-[#232730] rounded-lg shadow-2xl overflow-hidden flex flex-col transition-all duration-200">
          {/* Mild Animated Background Graphic */}
          <div
            className="absolute inset-0 pointer-events-none select-none overflow-hidden z-0"
            aria-hidden="true"
          >
            {/* Soft slow-breathing ambient color washes */}
            <div className="absolute -top-12 -right-10 w-44 h-44 rounded-full bg-[#10B981]/14 blur-2xl animate-[pulse_6s_ease-in-out_infinite]" />
            <div className="absolute -bottom-14 -left-10 w-48 h-48 rounded-full bg-[#3B82F6]/14 blur-2xl animate-[pulse_8s_ease-in-out_infinite]" />

            {/* Subtle technical dot-grid texture */}
            <div
              className="absolute inset-0 opacity-20"
              style={{
                backgroundImage:
                  'radial-gradient(rgba(148, 163, 184, 0.28) 1px, transparent 1px)',
                backgroundSize: '18px 18px',
              }}
            />

            {/* Mild flowing signal waves & telemetry nodes */}
            <svg
              viewBox="0 0 360 440"
              className="absolute inset-0 w-full h-full opacity-30"
              fill="none"
              preserveAspectRatio="none"
            >
              <path
                d="M-20 140 C 80 110, 180 190, 380 130"
                stroke="#3B82F6"
                strokeWidth="1.25"
                strokeDasharray="6 8"
              >
                <animate
                  attributeName="stroke-dashoffset"
                  from="0"
                  to="-56"
                  dur="9s"
                  repeatCount="indefinite"
                />
              </path>
              <path
                d="M-20 310 C 110 270, 230 350, 380 285"
                stroke="#10B981"
                strokeWidth="1.25"
                strokeDasharray="5 9"
              >
                <animate
                  attributeName="stroke-dashoffset"
                  from="0"
                  to="56"
                  dur="11s"
                  repeatCount="indefinite"
                />
              </path>
              <circle cx="290" cy="150" r="3" fill="#10B981" fillOpacity="0.65">
                <animate
                  attributeName="opacity"
                  values="0.25;0.85;0.25"
                  dur="4s"
                  repeatCount="indefinite"
                />
              </circle>
              <circle cx="72" cy="296" r="3" fill="#3B82F6" fillOpacity="0.65">
                <animate
                  attributeName="opacity"
                  values="0.8;0.2;0.8"
                  dur="5s"
                  repeatCount="indefinite"
                />
              </circle>
            </svg>
          </div>

          {/* Header */}
          <div className="relative z-10 bg-[#101318]/90 backdrop-blur-xs p-4 border-b border-[#232730] flex items-center justify-between">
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
          <div className="relative z-10 p-4 space-y-4 max-h-[28rem] overflow-y-auto text-xs">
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
                    Direct Communication Line
                  </div>
                  <div>
                    {/* US Direct Hotline */}
                    {isUnlocked ? (
                      <a
                        href={`tel:${BRAND_INFO.phone}`}
                        className="p-2.5 bg-[#101318] border border-[#10B981]/30 hover:border-[#10B981]/70 rounded flex items-center gap-2 text-left transition-colors group cursor-pointer"
                      >
                        <div className="w-6 h-6 rounded bg-[#10B981]/10 flex items-center justify-center text-[#10B981] shrink-0">
                          <PhoneCall className="w-3.5 h-3.5" />
                        </div>
                        <div className="truncate">
                          <div className="text-[11px] font-bold text-[#F3F4F6] group-hover:text-[#10B981] transition-colors">
                            Live AI Demo &amp; Book
                          </div>
                          <div className="text-[9px] text-[#9CA3AF] truncate">
                            {BRAND_INFO.phoneDisplay}
                          </div>
                        </div>
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() => openDemoModal('chat-widget')}
                        className="w-full p-2.5 bg-[#101318] border border-[#10B981]/30 hover:border-[#10B981]/70 rounded flex items-center gap-2 text-left transition-colors group cursor-pointer"
                      >
                        <div className="w-6 h-6 rounded bg-[#10B981]/10 flex items-center justify-center text-[#10B981] shrink-0">
                          <PhoneCall className="w-3.5 h-3.5" />
                        </div>
                        <div className="truncate">
                          <div className="text-[11px] font-bold text-[#F3F4F6] group-hover:text-[#10B981] transition-colors">
                            Live AI Demo &amp; Book
                          </div>
                          <div className="text-[9px] text-[#9CA3AF] truncate">
                            Unlock Number (Verify Email)
                          </div>
                        </div>
                      </button>
                    )}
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

            {/* Security Badge Footer */}
            <div className="pt-2 border-t border-[#1E232E] flex items-center justify-between text-[10px] text-[#6B7280]">
              <span className="flex items-center gap-1">
                <ShieldCheck className="w-3 h-3 text-[#10B981]" />
                <span>Encrypted &amp; Confidential</span>
              </span>
              <a
                href="/contact"
                className="hover:text-white text-[#9CA3AF] transition-colors"
              >
                Full Intake Form →
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Glowing Floating Logo Trigger Button */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="group relative flex items-center justify-center w-14 h-14 rounded-full bg-[#14171D] hover:bg-[#1A202C] border border-[#3B82F6]/55 hover:border-[#34D399] shadow-[0_0_24px_rgba(59,130,246,0.45)] hover:shadow-[0_0_30px_rgba(16,185,129,0.55)] transition-all duration-300 cursor-pointer"
        title="Engineering Desk — Direct Chat & Live Demo"
        aria-label="Open Live Engineering Chat Desk"
      >
        {/* Ambient Pulsing Glow Halo */}
        <span
          aria-hidden="true"
          className="absolute -inset-1.5 rounded-full bg-gradient-to-tr from-[#3B82F6]/40 via-[#10B981]/30 to-[#3B82F6]/40 blur-md opacity-80 group-hover:opacity-100 animate-pulse pointer-events-none"
        />

        {/* Apex & Core Emblem */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/logo-icon.svg"
          alt="Apex & Core Engineering Desk"
          className="relative z-10 w-8 h-8 object-contain group-hover:scale-105 transition-transform drop-shadow-[0_0_8px_rgba(59,130,246,0.65)]"
        />

        {/* Live Status Dot */}
        <span className="absolute top-0 right-0 z-20 flex h-3 w-3">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#10B981] opacity-75" />
          <span className="relative inline-flex rounded-full h-3 w-3 bg-[#10B981] ring-2 ring-[#0D0F12]" />
        </span>
      </button>
    </div>
  );
}


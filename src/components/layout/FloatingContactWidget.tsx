'use client';

import React, { useState } from 'react';
import { PhoneCall, MessageSquare, X, Bot, Sparkles, Mail, ArrowRight } from 'lucide-react';

interface FloatingContactWidgetProps {
  onOpenVoiceDemo: () => void;
}

export default function FloatingContactWidget({ onOpenVoiceDemo }: FloatingContactWidgetProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      
      {/* Expanded Quick Action Popover */}
      {isOpen && (
        <div className="mb-3 w-80 rounded-2xl glass-panel p-5 border border-white/20 bg-[#0d162a] shadow-2xl animate-in slide-in-from-bottom-3 duration-200 text-xs space-y-3">
          <div className="flex items-center justify-between pb-2 border-b border-white/10">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="font-bold text-white">Synthetix AI Live Support</span>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-slate-400 hover:text-white p-1 rounded-md transition-colors"
              aria-label="Close contact card"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <p className="text-slate-300 leading-relaxed text-[11px]">
            Have questions about our AI Voice Agents, CRM automations, or SEO &amp; Ads engine? Connect with our team or test our agent instantly:
          </p>

          <div className="space-y-2 pt-1">
            {/* Action 1: Test In-Browser Voice Agent */}
            <button
              onClick={() => {
                setIsOpen(false);
                onOpenVoiceDemo();
              }}
              className="w-full p-2.5 rounded-xl bg-gradient-to-r from-sky-500 to-indigo-600 hover:opacity-95 text-white font-semibold flex items-center justify-between transition-all shadow-md"
            >
              <div className="flex items-center gap-2">
                <Bot className="w-4 h-4 text-sky-200" />
                <span>Test AI Voice Agent</span>
              </div>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>

            {/* Action 2: WhatsApp Chat */}
            <a
              href="https://wa.me/918825122097?text=Hi%20Synthetix%20AI%20team,%20I'd%20like%20to%20learn%20more%20about%20your%20AI%20Voice%20Agents%20and%20Growth%20solutions."
              target="_blank"
              rel="noopener noreferrer"
              className="w-full p-2.5 rounded-xl bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-300 border border-emerald-500/30 font-semibold flex items-center justify-between transition-all"
            >
              <div className="flex items-center gap-2 font-mono">
                <MessageSquare className="w-4 h-4 text-emerald-400" />
                <span>WhatsApp: +91 88251 22097</span>
              </div>
              <span className="text-[10px] px-1.5 py-0.5 bg-emerald-500/20 rounded font-sans text-emerald-200">Chat</span>
            </a>

            {/* Action 3: Direct US Phone Line */}
            <a
              href="tel:+16504913377"
              className="w-full p-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-slate-200 border border-white/10 font-medium flex items-center justify-between transition-all"
            >
              <div className="flex items-center gap-2 font-mono">
                <PhoneCall className="w-4 h-4 text-sky-400" />
                <span>US Line: +1 (650) 491-3377</span>
              </div>
              <span className="text-[10px] text-slate-400 font-sans">Call</span>
            </a>

            {/* Action 4: Email */}
            <a
              href="mailto:nishantsc0@proton.me"
              className="w-full p-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 border border-white/10 font-medium flex items-center gap-2 transition-all"
            >
              <Mail className="w-4 h-4 text-purple-400" />
              <span>nishantsc0@proton.me</span>
            </a>
          </div>

          <div className="pt-1 text-[10px] text-slate-400 text-center">
            Location: DLF Phase-3, Gurgaon, Haryana, India
          </div>
        </div>
      )}

      {/* Floating Pill Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2.5 px-4 py-3 rounded-full bg-gradient-to-r from-sky-500 via-indigo-600 to-purple-600 hover:opacity-95 text-white shadow-xl shadow-indigo-600/30 border border-white/20 transition-all active:scale-95 group"
        aria-label="Toggle contact options"
      >
        <span className="relative flex h-3 w-3">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
        </span>
        <PhoneCall className="w-4 h-4 group-hover:rotate-12 transition-transform" />
        <span className="text-xs font-bold tracking-wide">Contact &amp; Live AI</span>
      </button>

    </div>
  );
}

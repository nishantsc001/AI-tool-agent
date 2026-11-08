import React from 'react';
import Link from 'next/link';
import { Bot, PhoneCall, ShieldCheck, Mail, MapPin, MessageSquare, Clock, Globe2 } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#060911] text-slate-400 pt-10 sm:pt-12 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main 5-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 mb-8 sm:mb-10">
          
          {/* Brand & Mission (4 cols on lg) */}
          <div className="lg:col-span-4 space-y-4">
            <Link href="/" className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 via-sky-500 to-emerald-400 p-[1.5px] shadow-lg shadow-indigo-500/20">
                <div className="w-full h-full bg-[#060911] rounded-[10px] flex items-center justify-center">
                  <Bot className="w-5 h-5 text-sky-400" />
                </div>
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-lg text-white tracking-tight">
                  Synthetix <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-indigo-400">AI</span>
                </span>
                <span className="text-[10px] uppercase tracking-wider text-slate-400 font-semibold">
                  Autonomous Growth Operations
                </span>
              </div>
            </Link>

            <p className="text-xs text-slate-400 leading-relaxed pr-2">
              Transforming modern businesses with human-indistinguishable 24/7 AI Voice Calling Agents, high-converting Next.js web architectures, programmatic SEO, and closed-loop Meta &amp; Google Ads optimization.
            </p>

            <div className="flex flex-wrap items-center gap-2 pt-1">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                All Voice &amp; API Systems Operational
              </span>
            </div>

            <div className="pt-2 text-xs text-slate-400 space-y-1">
              <p className="flex items-center gap-1.5 text-slate-300">
                <Clock className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                <span>Response Time: &lt; 45 Seconds Speed-to-Lead</span>
              </p>
            </div>
          </div>

          {/* Direct Contact & Presence (3 cols on lg) */}
          <div className="lg:col-span-3 space-y-3.5">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-4 flex items-center gap-2">
              <PhoneCall className="w-3.5 h-3.5 text-sky-400" />
              Direct Contacts &amp; WhatsApp
            </h4>
            
            <ul className="space-y-3 text-xs">
              {/* Business Email */}
              <li>
                <span className="text-[11px] text-slate-500 uppercase tracking-wider block font-semibold mb-0.5">
                  Business Inquiries &amp; Support:
                </span>
                <a
                  href="mailto:nishantsc0@proton.me"
                  className="text-slate-200 hover:text-sky-400 transition-colors flex items-center gap-2 font-medium"
                >
                  <Mail className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                  <span>nishantsc0@proton.me</span>
                </a>
              </li>

              {/* US Phone */}
              <li>
                <span className="text-[11px] text-slate-500 uppercase tracking-wider block font-semibold mb-0.5">
                  US Direct Telephony Line:
                </span>
                <a
                  href="tel:+18382037844"
                  className="text-slate-200 hover:text-emerald-400 transition-colors flex items-center gap-2 font-mono"
                >
                  <PhoneCall className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>+1 (838) 203-7844</span>
                </a>
              </li>

              {/* India / Global WhatsApp */}
              <li>
                <span className="text-[11px] text-slate-500 uppercase tracking-wider block font-semibold mb-0.5">
                  WhatsApp Direct &amp; Global Line:
                </span>
                <a
                  href="https://wa.me/918825122097?text=Hi%20Synthetix%20AI,%20I'm%20interested%20in%20deploying%20AI%20Voice%20Agents%20and%20Automations."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 transition-all font-mono font-semibold"
                >
                  <MessageSquare className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>+91 88251 22097</span>
                  <span className="text-[10px] px-1.5 py-0.5 bg-emerald-500/20 rounded text-emerald-300 font-sans">Chat</span>
                </a>
              </li>

              {/* Global Locations */}
              <li className="pt-1 text-slate-300">
                <span className="text-[11px] text-slate-500 uppercase tracking-wider block font-semibold mb-1">
                  Global Presence &amp; Delivery:
                </span>
                <div className="flex items-start gap-2 text-[11px] text-slate-300">
                  <MapPin className="w-3.5 h-3.5 text-rose-400 shrink-0 mt-0.5" />
                  <div>
                    <p><strong className="text-white">USA:</strong> New York / San Francisco</p>
                    <p><strong className="text-white">India:</strong> Bengaluru / New Delhi</p>
                  </div>
                </div>
              </li>
            </ul>
          </div>

          {/* Solutions Links (2 cols on lg) */}
          <div className="lg:col-span-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-4">
              AI Solutions
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <a href="#voice-agents" className="hover:text-white transition-colors">
                  AI Voice Calling Agents
                </a>
              </li>
              <li>
                <a href="#voice-agents" className="hover:text-white transition-colors">
                  24/7 AI Receptionist
                </a>
              </li>
              <li>
                <a href="#voice-agents" className="hover:text-white transition-colors">
                  Speed-to-Lead Outbound
                </a>
              </li>
              <li>
                <a href="#websites-growth" className="hover:text-white transition-colors">
                  Next.js Web Engine
                </a>
              </li>
              <li>
                <a href="#websites-growth" className="hover:text-white transition-colors">
                  Programmatic SEO
                </a>
              </li>
              <li>
                <a href="#pricing" className="hover:text-white transition-colors">
                  Pricing Plans
                </a>
              </li>
            </ul>
          </div>

          {/* Integrations & Dashboard (3 cols on lg) */}
          <div className="lg:col-span-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-4">
              Growth &amp; Trust
            </h4>
            <ul className="space-y-2.5 text-xs mb-5">
              <li>
                <a href="#websites-growth" className="hover:text-white transition-colors">
                  Meta Conversions API (CAPI)
                </a>
              </li>
              <li>
                <a href="#websites-growth" className="hover:text-white transition-colors">
                  Google Ads Offline Tracking
                </a>
              </li>
              <li>
                <a href="#crm-workflows" className="hover:text-white transition-colors">
                  Autonomous CRM Pipeline
                </a>
              </li>
              <li>
                <Link
                  href="/dashboard"
                  className="text-emerald-400 hover:text-emerald-300 font-semibold transition-colors flex items-center gap-1.5"
                >
                  <span>Live Operations Dashboard</span>
                  <span>→</span>
                </Link>
              </li>
            </ul>

            <div className="p-3 rounded-xl bg-white/5 border border-white/5 space-y-1.5 text-[11px]">
              <div className="flex items-center gap-1.5 text-slate-300">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>SOC2 Type II &amp; HIPAA Ready</span>
              </div>
              <div className="flex items-center gap-1.5 text-slate-300">
                <Globe2 className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                <span>Global Multi-Region Telephony</span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <p className="text-slate-500">
            © 2026 Synthetix AI Inc. All rights reserved. Direct inquiries:{' '}
            <a href="mailto:nishantsc0@proton.me" className="text-slate-400 hover:text-white underline">
              nishantsc0@proton.me
            </a>
          </p>
          <div className="flex items-center gap-6 text-slate-400">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Security Architecture</a>
          </div>
        </div>

      </div>
    </footer>
  );
}

'use client';

import React from 'react';
import Link from 'next/link';
import { PhoneCall, Sparkles, LayoutDashboard, ArrowRight, ShieldCheck, Zap, TrendingUp, CheckCircle, Volume2 } from 'lucide-react';

interface HeroProps {
  onOpenDemo: () => void;
  onOpenVoiceSimulator: () => void;
}

export default function Hero({ onOpenDemo, onOpenVoiceSimulator }: HeroProps) {
  return (
    <section className="relative pt-24 pb-12 sm:pt-28 sm:pb-14 md:pt-32 md:pb-16 overflow-hidden">
      {/* Background glow effects */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-indigo-600/15 rounded-full blur-[140px] pointer-events-none -z-10" />
      <div className="absolute top-1/3 left-1/4 w-[400px] h-[350px] bg-sky-500/10 rounded-full blur-[120px] pointer-events-none -z-10" />
      <div className="absolute bottom-10 right-1/4 w-[350px] h-[300px] bg-purple-600/10 rounded-full blur-[120px] pointer-events-none -z-10" />

      {/* Grid subtle texture overlay */}
      <div 
        className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none -z-10" 
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Headline and Call-to-actions */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            {/* Top pill badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 text-xs font-medium mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
              </span>
              <span>Next-Gen Autonomous AI Operations</span>
              <span className="text-slate-500">•</span>
              <span className="text-sky-400 font-semibold">Sub-500ms Voice Telephony</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.12] mb-6">
              Turn Inbound Clicks Into{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 via-indigo-400 to-purple-400">
                Closed Deals
              </span>{' '}
              With AI Business Agents
            </h1>

            <p className="text-lg text-slate-300 max-w-2xl mb-8 leading-relaxed">
              Never let another high-intent prospect go cold. Deploy human-realistic{' '}
              <strong className="text-white font-medium">AI Voice Calling Agents</strong>, conversion-tuned websites with{' '}
              <strong className="text-white font-medium">Programmatic SEO & Ads feedback loops</strong>, and an autonomous{' '}
              <strong className="text-white font-medium">CRM workflow engine</strong> that reaches out in under 45 seconds.
            </p>

            {/* Action buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto mb-10">
              <button
                onClick={onOpenVoiceSimulator}
                className="flex items-center justify-center gap-3 px-6 py-3.5 rounded-xl text-sm font-semibold bg-gradient-to-r from-sky-500 via-indigo-600 to-purple-600 hover:opacity-95 text-white shadow-xl shadow-indigo-600/30 hover:shadow-indigo-600/40 transition-all active:scale-[0.98]"
              >
                <PhoneCall className="w-4 h-4 text-sky-200 animate-pulse" />
                <span>Simulate AI Voice Agent Call</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <Link
                href="/dashboard"
                className="flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl text-sm font-semibold bg-white/5 hover:bg-white/10 text-white border border-white/10 hover:border-white/20 transition-all backdrop-blur-sm"
              >
                <LayoutDashboard className="w-4 h-4 text-emerald-400" />
                <span>Explore Live Dashboard</span>
              </Link>
            </div>

            {/* Micro proof badges */}
            <div className="pt-6 border-t border-white/10 w-full grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div>
                <p className="text-2xl font-bold text-white">&lt; 45s</p>
                <p className="text-xs text-slate-400">Speed to Lead</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-emerald-400">+3.8x</p>
                <p className="text-xs text-slate-400">Ads ROAS Boost</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-sky-400">24/7/365</p>
                <p className="text-xs text-slate-400">Zero Missed Inbound</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-indigo-400">99.4%</p>
                <p className="text-xs text-slate-400">Workflow Accuracy</p>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Live AI Orchestration Card */}
          <div className="lg:col-span-5 relative">
            {/* Ambient card glow */}
            <div className="absolute -inset-1 bg-gradient-to-r from-sky-500/30 to-purple-600/30 rounded-2xl blur-xl opacity-70 group-hover:opacity-100 transition duration-1000 -z-10" />

            <div className="glass-panel rounded-2xl p-6 border border-white/15 shadow-2xl relative bg-[#0e1628]/90 overflow-hidden">
              
              {/* Header inside card */}
              <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-emerald-400 animate-ping" />
                  <div>
                    <h2 className="text-sm font-semibold text-white">Live AI Growth Engine</h2>
                    <p className="text-[11px] text-slate-400">Omnichannel Pipeline Active</p>
                  </div>
                </div>
                <span className="text-[10px] font-mono bg-sky-500/10 text-sky-400 px-2.5 py-1 rounded-md border border-sky-500/20">
                  Latency: 420ms
                </span>
              </div>

              {/* Step 1: Inbound Lead Received from Meta / Google Ads */}
              <div className="space-y-3">
                <div className="p-3 rounded-xl bg-white/[0.03] border border-white/5 flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-sky-500/20 flex items-center justify-center shrink-0 mt-0.5">
                    <TrendingUp className="w-4 h-4 text-sky-400" />
                  </div>
                  <div className="flex-1 text-xs">
                    <div className="flex items-center justify-between text-slate-300 font-medium">
                      <span>Google Ads Conversion Captured</span>
                      <span className="text-slate-500 text-[10px]">Just now</span>
                    </div>
                    <p className="text-slate-400 mt-0.5">
                      High-intent lead submitted: <strong className="text-white">Marcus Vance</strong> ($18,500 deal size)
                    </p>
                  </div>
                </div>

                {/* Step 2: Instant Voice Agent Outbound Dial */}
                <div className="p-3.5 rounded-xl bg-indigo-500/10 border border-indigo-500/30 relative">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded-md bg-indigo-600 flex items-center justify-center">
                        <Volume2 className="w-3.5 h-3.5 text-white" />
                      </div>
                      <span className="text-xs font-semibold text-white">AI Voice Agent in Progress</span>
                    </div>
                    <span className="text-[11px] font-mono text-emerald-400 flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                      00:48s
                    </span>
                  </div>

                  {/* Soundwave animation */}
                  <div className="flex items-center justify-center gap-1.5 h-8 my-2 px-4 bg-[#080d19]/60 rounded-lg">
                    <span className="w-1 bg-sky-400 rounded-full animate-wave-1" />
                    <span className="w-1 bg-indigo-400 rounded-full animate-wave-2" />
                    <span className="w-1 bg-purple-400 rounded-full animate-wave-3" />
                    <span className="w-1 bg-sky-400 rounded-full animate-wave-4" />
                    <span className="w-1 bg-emerald-400 rounded-full animate-wave-5" />
                    <span className="w-1 bg-indigo-400 rounded-full animate-wave-2" />
                    <span className="w-1 bg-sky-400 rounded-full animate-wave-1" />
                    <span className="w-1 bg-purple-400 rounded-full animate-wave-3" />
                  </div>

                  <p className="text-[11px] text-slate-300 italic bg-[#080d19]/40 p-2 rounded">
                    &quot;I have an opening with our clinic solutions architect on Tuesday at 2:00 PM. Would that work for you?&quot;
                  </p>
                </div>

                {/* Step 3: Automated CRM & Ads Feedback Loop */}
                <div className="p-3 rounded-xl bg-white/[0.03] border border-white/5 space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-300 font-medium flex items-center gap-1.5">
                      <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />
                      Meeting Locked & Synced
                    </span>
                    <span className="text-emerald-400 font-mono text-[11px]">+Meta CAPI Loop</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="px-2 py-0.5 rounded text-[10px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                      CRM: Stage &quot;Qualified&quot;
                    </span>
                    <span className="px-2 py-0.5 rounded text-[10px] bg-indigo-500/10 text-indigo-300 border border-indigo-500/20">
                      SMS Dispatched
                    </span>
                    <span className="px-2 py-0.5 rounded text-[10px] bg-purple-500/10 text-purple-300 border border-purple-500/20">
                      Google Ads Signal Fed
                    </span>
                  </div>
                </div>
              </div>

              {/* Bottom Quick Test trigger */}
              <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between">
                <span className="text-xs text-slate-400">Try it with custom industry prompts:</span>
                <button
                  onClick={onOpenVoiceSimulator}
                  className="text-xs font-semibold text-sky-400 hover:text-sky-300 flex items-center gap-1"
                >
                  Interactive Simulator <ArrowRight className="w-3 h-3" />
                </button>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

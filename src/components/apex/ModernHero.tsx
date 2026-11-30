'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, ShieldCheck, CheckCircle2, Terminal, Activity, Sparkles, PhoneCall, Cpu, Database } from 'lucide-react';

interface ModernHeroProps {
  onOpenConsultationModal: () => void;
}

export default function ModernHero({ onOpenConsultationModal }: ModernHeroProps) {
  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden bg-[#090D16]">
      {/* Subtle Background Geometric Glow (Linear / Vercel style) */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-gradient-to-tr from-sky-600/10 via-indigo-600/10 to-transparent blur-[120px] rounded-full" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Hero Copy & Actions (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-medium text-slate-300">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span>Technology &amp; Software Engineering Advisory</span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.12]">
              Engineering Intelligent Systems for Modern Businesses.
            </h1>

            <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl font-normal">
              We build AI-powered automation, intelligent business tools and custom software solutions that help businesses simplify operations, improve customer experiences and scale efficiently.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
              <Link
                href="/services"
                className="px-6 py-3 rounded-lg bg-sky-500 hover:bg-sky-400 text-white font-semibold text-sm transition-all shadow-lg shadow-sky-500/20 hover:shadow-sky-500/30 flex items-center justify-center gap-2 group"
              >
                <span>Explore Our Services</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </Link>

              <button
                type="button"
                onClick={onOpenConsultationModal}
                className="px-6 py-3 rounded-lg bg-white/5 hover:bg-white/10 text-slate-200 hover:text-white border border-white/10 font-semibold text-sm transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Book a Consultation</span>
              </button>
            </div>

            {/* Trust Badges */}
            <div className="pt-6 border-t border-white/5 grid grid-cols-2 sm:grid-cols-3 gap-4 text-xs text-slate-400">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>100% Root Code Ownership</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0" />
                <span>Sub-500ms Voice Telemetry</span>
              </div>
              <div className="flex items-center gap-2 col-span-2 sm:col-span-1">
                <CheckCircle2 className="w-4 h-4 text-indigo-400 shrink-0" />
                <span>Zero Vendor Lock-in</span>
              </div>
            </div>
          </div>

          {/* Right Column: Abstract Technology & Software Dashboard Visual (5 cols) */}
          <div className="lg:col-span-5">
            <div className="relative rounded-2xl bg-[#0F1422] border border-white/10 shadow-2xl p-5 overflow-hidden">
              {/* Header Window Bar */}
              <div className="flex items-center justify-between pb-4 border-b border-white/5">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                  <div className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                  <span className="text-[11px] font-mono text-slate-400 ml-2">apex-core.telemetry.live</span>
                </div>
                <div className="flex items-center gap-1.5 px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/20 text-[10px] font-mono text-emerald-400">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  ONLINE
                </div>
              </div>

              {/* Real-time Telemetry Dashboard Snippets */}
              <div className="mt-4 space-y-3 font-mono text-xs">
                {/* Metric Strip 1 */}
                <div className="p-3 rounded-lg bg-white/[0.02] border border-white/5 flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <PhoneCall className="w-4 h-4 text-emerald-400" />
                    <div>
                      <div className="text-[11px] text-slate-400 font-sans">AI Voice Triage Latency</div>
                      <div className="text-white font-semibold font-mono">412ms <span className="text-[10px] text-emerald-400 font-normal">(-96% vs manual)</span></div>
                    </div>
                  </div>
                  <span className="text-[10px] px-2 py-0.5 rounded bg-white/5 text-slate-300">ACTIVE</span>
                </div>

                {/* Metric Strip 2 */}
                <div className="p-3 rounded-lg bg-white/[0.02] border border-white/5 flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <Cpu className="w-4 h-4 text-sky-400" />
                    <div>
                      <div className="text-[11px] text-slate-400 font-sans">Autonomous Workflow Execution</div>
                      <div className="text-white font-semibold font-mono">100% Hands-Free <span className="text-[10px] text-sky-400 font-normal">(24/7/365)</span></div>
                    </div>
                  </div>
                  <span className="text-[10px] px-2 py-0.5 rounded bg-white/5 text-slate-300">ENQUEUED</span>
                </div>

                {/* Metric Strip 3 */}
                <div className="p-3 rounded-lg bg-white/[0.02] border border-white/5 flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <Database className="w-4 h-4 text-indigo-400" />
                    <div>
                      <div className="text-[11px] text-slate-400 font-sans">CRM Bi-Directional Sync</div>
                      <div className="text-white font-semibold font-mono">0 Duplicate Records <span className="text-[10px] text-indigo-400 font-normal">(Verified)</span></div>
                    </div>
                  </div>
                  <span className="text-[10px] px-2 py-0.5 rounded bg-white/5 text-slate-300">SYNCED</span>
                </div>

                {/* Code Terminal Snippet */}
                <div className="p-3 rounded-lg bg-[#070A10] border border-white/5 text-[11px] text-slate-400 leading-relaxed font-mono">
                  <div className="text-slate-500">// Event-driven pipeline confirmation</div>
                  <div><span className="text-sky-400">const</span> session = <span className="text-amber-300">await</span> apex.<span className="text-emerald-400">dispatch</span>&#123;</div>
                  <div className="pl-4">channel: <span className="text-emerald-300">&quot;voice-telephony&quot;</span>,</div>
                  <div className="pl-4">sla: <span className="text-emerald-300">&quot;&lt;500ms&quot;</span>, calendar: <span className="text-emerald-300">&quot;synced&quot;</span></div>
                  <div>&#125;; <span className="text-emerald-400">✓ 200 OK</span></div>
                </div>
              </div>

              {/* Bottom Card Footer */}
              <div className="mt-4 pt-3 border-t border-white/5 flex items-center justify-between text-[11px] text-slate-400 font-sans">
                <span>US Infrastructure Host</span>
                <span className="text-slate-300 font-mono">SOC2 / HIPAA Aligned</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

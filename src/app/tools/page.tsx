'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Navbar from '@/components/apex/Navbar';
import Footer from '@/components/apex/Footer';
import OperationalAuditModal from '@/components/apex/OperationalAuditModal';
import { AI_PRODUCTS } from '@/data/apexData';
import {
  Activity,
  Calculator,
  Phone,
  Bot,
  Sliders,
  Film,
  ArrowRight,
  Sparkles,
  ExternalLink,
  ShieldCheck,
  CheckCircle2,
  DollarSign,
  Clock,
  TrendingUp,
} from 'lucide-react';

export default function ToolsOverviewPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedTopic, setSelectedTopic] = useState<string | undefined>(undefined);

  // Interactive ROI Calculator State for /tools
  const [teamSize, setTeamSize] = useState<number>(5);
  const [hourlyRate, setHourlyRate] = useState<number>(35);
  const [missedCallsMonthly, setMissedCallsMonthly] = useState<number>(45);
  const [averageDealValue, setAverageDealValue] = useState<number>(1800);

  // ROI Calculations
  const hoursSavedMonthly = teamSize * 18; // approx 18 hrs/staff member saved via automation
  const laborCostSavings = hoursSavedMonthly * hourlyRate;
  const recoveredInquiries = Math.round(missedCallsMonthly * 0.42); // 42% recovered inquiries converted
  const recoveredPipelineValue = recoveredInquiries * averageDealValue;
  const totalMonthlyImpact = laborCostSavings + recoveredPipelineValue;

  const handleOpenModal = (topic?: string) => {
    setSelectedTopic(topic);
    setIsModalOpen(true);
  };

  const getProductIcon = (id: string) => {
    switch (id) {
      case 'audit-agent':
        return <Activity className="w-6 h-6 text-emerald-400" />;
      case 'roi-calculator':
        return <Calculator className="w-6 h-6 text-sky-400" />;
      case 'voice-simulator':
        return <Phone className="w-6 h-6 text-purple-400" />;
      case 'lead-triage':
        return <Bot className="w-6 h-6 text-amber-400" />;
      case 'telephony-dashboard':
        return <Sliders className="w-6 h-6 text-blue-400" />;
      case 'shorts-studio':
        return <Film className="w-6 h-6 text-rose-400" />;
      default:
        return <Sparkles className="w-6 h-6 text-sky-400" />;
    }
  };

  return (
    <div className="min-h-screen bg-[#090D16] text-[#F3F4F6] flex flex-col font-sans selection:bg-sky-500 selection:text-white">
      <Navbar onOpenConsultationModal={() => handleOpenModal('Tools Consultation')} />

      <main className="flex-1 pt-32 pb-24">
        {/* Header */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-16">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-emerald-400 mb-4">
              <span>Apex &amp; Core Software Suite</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-white leading-tight">
              Intelligent Tools Designed to Simplify Business.
            </h1>
            <p className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed font-normal">
              Explore our live diagnostics, voice simulators, ROI modeling engines, and operational consoles.
              Every tool is production-tested and engineered to eliminate business friction.
            </p>
          </div>
        </div>

        {/* 6 Real Products Grid */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {AI_PRODUCTS.map((prod) => (
              <div
                key={prod.id}
                className="p-8 rounded-2xl bg-[#0E131F] border border-white/10 hover:border-white/20 transition-all flex flex-col justify-between shadow-xl group"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="p-3 rounded-xl bg-white/5 border border-white/10 group-hover:scale-105 transition-transform">
                      {getProductIcon(prod.id)}
                    </div>
                    <span className="text-[10px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-slate-300">
                      {prod.badge}
                    </span>
                  </div>

                  <div className="text-xs font-mono text-slate-500 mb-1">
                    {prod.category}
                  </div>

                  <h2 className="text-xl font-bold text-white group-hover:text-sky-400 transition-colors">
                    {prod.name}
                  </h2>

                  <p className="mt-3 text-xs sm:text-sm text-slate-400 leading-relaxed">
                    {prod.shortDescription}
                  </p>

                  <div className="mt-5 p-4 rounded-xl bg-white/[0.02] border border-white/5 text-xs text-slate-300">
                    <span className="text-slate-400 font-semibold block text-[10px] uppercase font-mono tracking-wider mb-1">
                      Primary Use Case &amp; Impact:
                    </span>
                    {prod.mainBenefit}
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-white/5 flex items-center justify-between">
                  <span className="text-[11px] font-mono text-slate-500">Live &amp; Functional</span>
                  <Link
                    href={prod.url}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white/5 hover:bg-sky-500 text-xs font-semibold text-white transition-all shadow group-hover:shadow-sky-500/20"
                  >
                    <span>Launch Tool</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Embedded Interactive ROI Calculator (Product #2 Spotlight) */}
        <div id="roi-calculator" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-24">
          <div className="p-8 sm:p-12 rounded-2xl bg-[#0E131F] border border-white/10 shadow-2xl">
            <div className="max-w-3xl mb-10">
              <div className="text-xs font-mono font-semibold uppercase tracking-wider text-emerald-400 mb-2">
                Live Simulator
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-white">
                Interactive Labor &amp; Revenue Recovery Calculator
              </h2>
              <p className="mt-2 text-sm text-slate-400 font-normal">
                Adjust your operational metrics below to model realistic monthly labor savings and captured after-hours revenue.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              {/* Sliders (6 cols) */}
              <div className="lg:col-span-6 space-y-6">
                <div>
                  <div className="flex justify-between text-xs text-slate-300 mb-2 font-mono">
                    <span>Administrative / Front-Desk Team Size:</span>
                    <span className="font-bold text-white">{teamSize} Employees</span>
                  </div>
                  <input
                    type="range"
                    min="1"
                    max="50"
                    value={teamSize}
                    onChange={(e) => setTeamSize(Number(e.target.value))}
                    className="w-full accent-sky-500 h-2 bg-white/10 rounded-lg cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-xs text-slate-300 mb-2 font-mono">
                    <span>Average Hourly Staff Rate:</span>
                    <span className="font-bold text-white">${hourlyRate}/hr</span>
                  </div>
                  <input
                    type="range"
                    min="15"
                    max="100"
                    step="5"
                    value={hourlyRate}
                    onChange={(e) => setHourlyRate(Number(e.target.value))}
                    className="w-full accent-sky-500 h-2 bg-white/10 rounded-lg cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-xs text-slate-300 mb-2 font-mono">
                    <span>Estimated Missed/Voicemail Inquiries Monthly:</span>
                    <span className="font-bold text-white">{missedCallsMonthly} Inquiries</span>
                  </div>
                  <input
                    type="range"
                    min="10"
                    max="300"
                    step="5"
                    value={missedCallsMonthly}
                    onChange={(e) => setMissedCallsMonthly(Number(e.target.value))}
                    className="w-full accent-sky-500 h-2 bg-white/10 rounded-lg cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-xs text-slate-300 mb-2 font-mono">
                    <span>Average Value per Deal / Patient Visit:</span>
                    <span className="font-bold text-white">${averageDealValue}</span>
                  </div>
                  <input
                    type="range"
                    min="200"
                    max="10000"
                    step="100"
                    value={averageDealValue}
                    onChange={(e) => setAverageDealValue(Number(e.target.value))}
                    className="w-full accent-sky-500 h-2 bg-white/10 rounded-lg cursor-pointer"
                  />
                </div>
              </div>

              {/* Calculated Output (6 cols) */}
              <div className="lg:col-span-6 p-6 rounded-xl bg-white/[0.02] border border-white/5 space-y-4">
                <div className="text-xs font-mono uppercase text-slate-400 tracking-wider">
                  Projected Monthly Return
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 rounded-lg bg-black/40 border border-white/5">
                    <div className="text-[11px] text-slate-400">Monthly Hours Saved</div>
                    <div className="text-xl font-bold font-mono text-sky-400 mt-1">
                      {hoursSavedMonthly} hrs
                    </div>
                  </div>

                  <div className="p-4 rounded-lg bg-black/40 border border-white/5">
                    <div className="text-[11px] text-slate-400">Direct Labor Savings</div>
                    <div className="text-xl font-bold font-mono text-emerald-400 mt-1">
                      ${laborCostSavings.toLocaleString()}/mo
                    </div>
                  </div>

                  <div className="p-4 rounded-lg bg-black/40 border border-white/5">
                    <div className="text-[11px] text-slate-400">Recovered Inquiries</div>
                    <div className="text-xl font-bold font-mono text-amber-400 mt-1">
                      ~{recoveredInquiries} Deals
                    </div>
                  </div>

                  <div className="p-4 rounded-lg bg-black/40 border border-white/5">
                    <div className="text-[11px] text-slate-400">Recovered Revenue</div>
                    <div className="text-xl font-bold font-mono text-indigo-400 mt-1">
                      ${recoveredPipelineValue.toLocaleString()}/mo
                    </div>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-gradient-to-r from-emerald-500/10 to-sky-500/10 border border-emerald-500/20 flex items-center justify-between">
                  <div>
                    <div className="text-[11px] text-slate-400">Total Projected Monthly Value</div>
                    <div className="text-2xl font-bold font-mono text-white mt-0.5">
                      ${totalMonthlyImpact.toLocaleString()}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleOpenModal('Custom ROI Architecture Assessment')}
                    className="px-4 py-2 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-white font-semibold text-xs transition-colors cursor-pointer"
                  >
                    Discuss Numbers
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Diagnostic CTA */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 text-center">
          <p className="text-xs text-slate-400 font-mono">
            Want to benchmark your live website &amp; telephony latency?{' '}
            <Link href="/lab/audit" className="text-sky-400 hover:underline font-semibold ml-1">
              Run Free AI Systems Audit &rarr;
            </Link>
          </p>
        </div>
      </main>

      <Footer onOpenConsultationModal={() => handleOpenModal()} />

      <OperationalAuditModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        initialTopic={selectedTopic}
      />
    </div>
  );
}

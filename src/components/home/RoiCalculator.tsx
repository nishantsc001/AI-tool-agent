'use client';

import React, { useState } from 'react';
import { Calculator, DollarSign, TrendingUp, Clock, CheckCircle2, ArrowRight } from 'lucide-react';

interface RoiCalculatorProps {
  onOpenBooking: () => void;
}

export default function RoiCalculator({ onOpenBooking }: RoiCalculatorProps) {
  const [monthlyLeads, setMonthlyLeads] = useState<number>(300);
  const [dealValue, setDealValue] = useState<number>(3500);
  const [currentCloseRate, setCurrentCloseRate] = useState<number>(10);

  // Math models
  // 1. Without AI, roughly 32% of inbound calls/leads are missed or delayed >30 mins (causing high dropoff)
  // 2. Speed-to-lead <45s + instant AI followups lifts conversion by an average of 45%
  const currentDealsPerMonth = Math.round(monthlyLeads * (currentCloseRate / 100));
  const currentRevenuePerMonth = currentDealsPerMonth * dealValue;

  const newCloseRate = currentCloseRate * 1.45; // 45% lift
  const newDealsPerMonth = Math.round(monthlyLeads * (newCloseRate / 100));
  const additionalDeals = Math.max(1, newDealsPerMonth - currentDealsPerMonth);
  const additionalMonthlyRevenue = additionalDeals * dealValue;
  const additionalAnnualRevenue = additionalMonthlyRevenue * 12;

  // Hours saved: human reps spend approx 20 mins per lead on phone calls, voicemail followups, scheduling emails
  const hoursSavedMonthly = Math.round((monthlyLeads * 0.35 * 20) / 60);

  return (
    <section id="roi-calculator" className="py-14 sm:py-16 md:py-20 relative overflow-hidden bg-[#090d16]">
      {/* Background glow */}
      <div className="absolute top-1/2 right-1/4 w-[600px] h-[400px] bg-emerald-500/10 rounded-full blur-[140px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold uppercase tracking-wider mb-3">
            <Calculator className="w-3.5 h-3.5" />
            Interactive ROI Calculator
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-3">
            Calculate Your Revenue Expansion with Synthetix AI
          </h2>
          <p className="text-sm sm:text-base text-slate-300">
            See how much revenue your business leaves on the table due to delayed follow-ups, missed after-hours calls, and manual outreach bottlenecks.
          </p>
        </div>

        {/* Calculator Body */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Controls / Sliders (Left 6 cols) */}
          <div className="lg:col-span-6 glass-panel rounded-2xl p-6 sm:p-8 border border-white/10 bg-[#0e1628]/90 shadow-2xl flex flex-col justify-between space-y-6">
            <h3 className="text-lg font-bold text-white border-b border-white/10 pb-4">
              Your Current Business Metrics
            </h3>

            {/* Slider 1: Monthly Inbound Leads */}
            <div className="space-y-3">
              <div className="flex justify-between items-center text-sm">
                <span className="text-slate-300 font-medium">Monthly Inbound Leads / Inquiries:</span>
                <span className="font-mono font-bold text-lg text-sky-400">{monthlyLeads.toLocaleString()} leads</span>
              </div>
              <input
                type="range"
                min="50"
                max="2500"
                step="25"
                value={monthlyLeads}
                onChange={(e) => setMonthlyLeads(Number(e.target.value))}
                className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-sky-400"
              />
              <div className="flex justify-between text-[11px] text-slate-500 font-mono">
                <span>50 leads</span>
                <span>1,200 leads</span>
                <span>2,500 leads</span>
              </div>
            </div>

            {/* Slider 2: Average Deal / Customer Value */}
            <div className="space-y-3">
              <div className="flex justify-between items-center text-sm">
                <span className="text-slate-300 font-medium">Average Deal / Customer Lifetime Value:</span>
                <span className="font-mono font-bold text-lg text-emerald-400">${dealValue.toLocaleString()}</span>
              </div>
              <input
                type="range"
                min="500"
                max="30000"
                step="250"
                value={dealValue}
                onChange={(e) => setDealValue(Number(e.target.value))}
                className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-emerald-400"
              />
              <div className="flex justify-between text-[11px] text-slate-500 font-mono">
                <span>$500</span>
                <span>$15,000</span>
                <span>$30,000</span>
              </div>
            </div>

            {/* Slider 3: Current Close Rate */}
            <div className="space-y-3">
              <div className="flex justify-between items-center text-sm">
                <span className="text-slate-300 font-medium">Current Close Rate (% of leads):</span>
                <span className="font-mono font-bold text-lg text-indigo-400">{currentCloseRate}%</span>
              </div>
              <input
                type="range"
                min="2"
                max="35"
                step="1"
                value={currentCloseRate}
                onChange={(e) => setCurrentCloseRate(Number(e.target.value))}
                className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-400"
              />
              <div className="flex justify-between text-[11px] text-slate-500 font-mono">
                <span>2%</span>
                <span>18%</span>
                <span>35%</span>
              </div>
            </div>

            <div className="pt-2 text-xs text-slate-400 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Based on verified conversion lifts across 200+ deployed AI agent setups.</span>
            </div>
          </div>

          {/* Results Display (Right 6 cols) */}
          <div className="lg:col-span-6 glass-panel rounded-2xl p-6 sm:p-8 border border-emerald-500/30 bg-gradient-to-br from-[#0e1f2b] to-[#0d1628] shadow-2xl flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-6">
                <span className="text-xs uppercase tracking-wider font-semibold text-emerald-400">
                  Projected AI Upside
                </span>
                <span className="text-xs font-mono bg-emerald-500/20 text-emerald-300 px-3 py-1 rounded-full border border-emerald-500/30">
                  Speed-to-Lead Lift: +45%
                </span>
              </div>

              {/* Big Revenue Card */}
              <div className="text-center py-4 mb-6">
                <p className="text-xs text-slate-300 uppercase tracking-wider mb-2 font-medium">
                  Estimated Additional Annual Revenue
                </p>
                <div className="text-4xl sm:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-sky-400 font-mono">
                  +${additionalAnnualRevenue.toLocaleString()}
                </div>
                <p className="text-xs text-emerald-400/90 mt-2 font-mono">
                  +${additionalMonthlyRevenue.toLocaleString()} every month
                </p>
              </div>

              {/* Breakdown Grid */}
              <div className="grid grid-cols-2 gap-3 mb-6">
                <div className="p-4 rounded-xl bg-black/30 border border-white/5">
                  <span className="text-[11px] text-slate-400 block mb-1">Additional Deals Closed:</span>
                  <div className="text-2xl font-bold text-white font-mono">+{additionalDeals} / mo</div>
                  <span className="text-[10px] text-slate-500">From zero-delay calling</span>
                </div>

                <div className="p-4 rounded-xl bg-black/30 border border-white/5">
                  <span className="text-[11px] text-slate-400 block mb-1">Staff Hours Saved:</span>
                  <div className="text-2xl font-bold text-sky-400 font-mono">{hoursSavedMonthly} hrs / mo</div>
                  <span className="text-[10px] text-slate-500">Inbound qualification &amp; follow-ups</span>
                </div>
              </div>
            </div>

            {/* CTA inside calculator */}
            <div>
              <button
                onClick={onOpenBooking}
                className="w-full flex items-center justify-center gap-2 py-4 rounded-xl text-sm font-bold bg-gradient-to-r from-emerald-500 via-teal-600 to-sky-600 hover:opacity-95 text-white shadow-xl shadow-emerald-500/25 transition-all active:scale-[0.98]"
              >
                <span>Deploy This System for Your Business</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <p className="text-[11px] text-center text-slate-400 mt-2.5">
                Setup deployed within 72 hours. Fully customized to your CRM &amp; calendar.
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

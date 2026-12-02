'use client';

import React, { useState, useMemo } from 'react';
import { ArrowRight, Sliders, CheckCircle2, DollarSign, Clock, Zap, Percent, TrendingUp } from 'lucide-react';

interface FeasibilityDiagnosticProps {
  onSelectConfiguration: (config: {
    challenge: string;
    volume: number;
    hoursSaved: number;
    revenueImpact: number;
    recommendation: string;
    conversionPercent?: number;
    additionalDeals?: number;
  }) => void;
}

const CONVERSION_PRESETS = [
  { label: '+2% Conservative', value: 2.0, tag: 'Standard voice / forms' },
  { label: '+5% Baseline', value: 5.0, tag: 'Speed-to-lead <45s' },
  { label: '+8% Accelerated', value: 8.0, tag: 'Omnichannel triage' },
  { label: '+12% Maximum', value: 12.0, tag: 'Full stack architecture' },
];

export default function FeasibilityDiagnostic({
  onSelectConfiguration,
}: FeasibilityDiagnosticProps) {
  const [selectedChallenge, setSelectedChallenge] = useState<string>('missed-calls');
  const [monthlyVolume, setMonthlyVolume] = useState<number>(350);
  const [dealValue, setDealValue] = useState<number>(2500);
  const [conversionLift, setConversionLift] = useState<number>(5.0);

  const challenges = [
    {
      id: 'missed-calls',
      title: 'Missed Inbound Phone Calls',
      desc: 'Inbound customer calls going to voicemail during busy hours or evenings.',
      hoursFactor: 0.15,
      impactFactor: 0.08,
      recommendation: '24/7 Autonomous Voice Receptionist + Live Calendar Sync',
    },
    {
      id: 'slow-response',
      title: 'Slow Lead Response Times',
      desc: 'Web inquiries waiting hours before a team member calls or texts back.',
      hoursFactor: 0.18,
      impactFactor: 0.12,
      recommendation: 'Sub-45s Automated Speed-to-Lead Call & SMS Dispatch',
    },
    {
      id: 'disconnected-tools',
      title: 'Disconnected Software & CRMs',
      desc: 'Staff spending hours manually copying data between CRMs, spreadsheets, and billing.',
      hoursFactor: 0.22,
      impactFactor: 0.06,
      recommendation: 'Bidirectional Enterprise CRM & Database Pipeline',
    },
    {
      id: 'slow-website',
      title: 'Slow, Outdated Website',
      desc: 'High bounce rate and lost conversions due to poor mobile performance and weak tracking.',
      hoursFactor: 0.08,
      impactFactor: 0.14,
      recommendation: 'High-Performance Headless Web Platform & Server-Side Tracking',
    },
  ];

  const activeChallenge = challenges.find((c) => c.id === selectedChallenge) || challenges[0];

  const calculated = useMemo(() => {
    const hoursSaved = Math.round(monthlyVolume * activeChallenge.hoursFactor);
    // Calculate new closed deals based on user-selected conversion lift percentage
    const additionalDeals = Math.max(1, Math.round(monthlyVolume * (conversionLift / 100)));
    const revenueImpact = additionalDeals * dealValue;
    const annualizedImpact = revenueImpact * 12;

    return {
      hoursSaved,
      additionalDeals,
      revenueImpact,
      annualizedImpact,
      recommendation: activeChallenge.recommendation,
    };
  }, [monthlyVolume, dealValue, conversionLift, activeChallenge]);

  const handleDiscuss = () => {
    onSelectConfiguration({
      challenge: activeChallenge.title,
      volume: monthlyVolume,
      hoursSaved: calculated.hoursSaved,
      revenueImpact: calculated.revenueImpact,
      recommendation: calculated.recommendation,
      conversionPercent: conversionLift,
      additionalDeals: calculated.additionalDeals,
    });
  };

  return (
    <section id="estimator" className="py-12 sm:py-16 md:py-20 border-b border-[#232730] bg-[#0D0F12]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl pb-8 sm:pb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#14171D] border border-[#232730] text-xs font-medium text-[#F59E0B] mb-3">
            <span>Interactive ROI &amp; Impact Estimator</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-[#F3F4F6]">
            Estimate your operational savings and revenue upside.
          </h2>
          <p className="mt-3 text-base text-[#9CA3AF] leading-relaxed">
            Select your organization&apos;s primary workflow friction, monthly volume, and target conversion lift
            to calculate potential staff hours saved and top-line revenue recovered each month.
          </p>
        </div>

        {/* Estimator Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Controls Column (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            {/* Step 1: Challenge Selection */}
            <div>
              <label className="block text-xs font-semibold text-[#9CA3AF] uppercase tracking-wider mb-3">
                1. Select Your Primary Operational Bottleneck
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {challenges.map((c) => {
                  const isSelected = c.id === selectedChallenge;
                  return (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => setSelectedChallenge(c.id)}
                      className={`p-4 border text-left rounded transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-[#181C24] border-[#3B82F6]'
                          : 'bg-[#14171D] border-[#232730] hover:border-[#384152]'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-semibold text-[#F3F4F6]">
                          {c.title}
                        </span>
                        <span
                          className={`w-2 h-2 rounded-full ${
                            isSelected ? 'bg-[#3B82F6]' : 'bg-[#333945]'
                          }`}
                        />
                      </div>
                      <p className="text-xs text-[#9CA3AF] mt-1.5 leading-relaxed">
                        {c.desc}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Inbound Volume Slider */}
            <div className="p-6 bg-[#14171D] border border-[#232730] rounded">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-semibold text-[#9CA3AF] uppercase">
                  2. Monthly Inbound Calls or Inquiries
                </span>
                <span className="text-base font-bold text-[#F3F4F6] px-3 py-1 bg-[#101318] border border-[#232730] rounded">
                  {monthlyVolume.toLocaleString()} inquiries / mo
                </span>
              </div>
              <input
                type="range"
                min="50"
                max="2000"
                step="25"
                value={monthlyVolume}
                onChange={(e) => setMonthlyVolume(Number(e.target.value))}
                className="w-full accent-[#2563EB] cursor-pointer"
              />
              <div className="flex justify-between text-xs text-[#6B7280] mt-2">
                <span>50</span>
                <span>500</span>
                <span>1,000</span>
                <span>2,000+</span>
              </div>
            </div>

            {/* Step 3: Average Transaction / Contract Value Slider */}
            <div className="p-6 bg-[#14171D] border border-[#232730] rounded">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-semibold text-[#9CA3AF] uppercase">
                  3. Average Value of a Client / Transaction
                </span>
                <span className="text-base font-bold text-[#34D399] px-3 py-1 bg-[#101318] border border-[#232730] rounded">
                  ${dealValue.toLocaleString()} USD
                </span>
              </div>
              <input
                type="range"
                min="300"
                max="10000"
                step="100"
                value={dealValue}
                onChange={(e) => setDealValue(Number(e.target.value))}
                className="w-full accent-[#2563EB] cursor-pointer"
              />
              <div className="flex justify-between text-xs text-[#6B7280] mt-2">
                <span>$300</span>
                <span>$2,500</span>
                <span>$5,000</span>
                <span>$10,000+</span>
              </div>
            </div>

            {/* Step 4: Percent Conversion Rate Toggle & Slider */}
            <div className="p-6 bg-[#14171D] border border-[#232730] rounded">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <Percent className="w-4 h-4 text-[#3B82F6]" />
                  <span className="text-xs font-semibold text-[#9CA3AF] uppercase">
                    4. Target Conversion Rate Lift Toggle
                  </span>
                </div>
                <span className="text-base font-bold text-[#60A5FA] px-3 py-1 bg-[#101318] border border-[#232730] rounded">
                  +{conversionLift.toFixed(1)}% Lift
                </span>
              </div>

              {/* Quick Preset Toggles */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-4">
                {CONVERSION_PRESETS.map((preset) => {
                  const isActive = Math.abs(conversionLift - preset.value) < 0.1;
                  return (
                    <button
                      key={preset.value}
                      type="button"
                      onClick={() => setConversionLift(preset.value)}
                      className={`py-2 px-2.5 rounded border text-center transition-all cursor-pointer ${
                        isActive
                          ? 'bg-[#1E293B] border-[#3B82F6] text-white shadow-sm'
                          : 'bg-[#101318] border-[#232730] text-[#9CA3AF] hover:text-white hover:border-[#384152]'
                      }`}
                    >
                      <div className="text-xs font-bold text-[#F3F4F6]">{preset.label.split(' ')[0]}</div>
                      <div className="text-[10px] text-[#6B7280] truncate">{preset.label.split(' ')[1]}</div>
                    </button>
                  );
                })}
              </div>

              {/* Slider for precision adjustment */}
              <input
                type="range"
                min="1.0"
                max="20.0"
                step="0.5"
                value={conversionLift}
                onChange={(e) => setConversionLift(Number(e.target.value))}
                className="w-full accent-[#2563EB] cursor-pointer"
              />
              <div className="flex justify-between text-xs text-[#6B7280] mt-2">
                <span>+1.0% (Minor fix)</span>
                <span>+5.0% (Baseline)</span>
                <span>+10.0% (Voice Triage)</span>
                <span>+20.0% (Full Engine)</span>
              </div>
            </div>
          </div>

          {/* Results Summary Box (5 cols) */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="bg-[#14171D] border border-[#232730] rounded p-6 sm:p-8 flex-1 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between pb-3 border-b border-[#232730]">
                  <span className="text-xs font-semibold text-[#3B82F6] uppercase tracking-wider">
                    Projected Operational Impact
                  </span>
                  <span className="px-2 py-0.5 rounded bg-[#101318] border border-[#232730] text-[10px] text-[#60A5FA] font-medium">
                    +{conversionLift.toFixed(1)}% Conversion Lift
                  </span>
                </div>

                {/* Metric 1: Hours Saved */}
                <div className="mt-6 p-4 bg-[#101318] border border-[#232730] rounded">
                  <div className="text-xs text-[#9CA3AF] flex items-center justify-between">
                    <span>Estimated Staff Hours Saved</span>
                    <Clock className="w-3.5 h-3.5 text-[#9CA3AF]" />
                  </div>
                  <div className="mt-1 flex items-baseline gap-2">
                    <span className="text-3xl font-bold text-[#F3F4F6]">
                      ~{calculated.hoursSaved}
                    </span>
                    <span className="text-xs text-[#9CA3AF]">hours / month</span>
                  </div>
                  <div className="text-[11px] text-[#6B7280] mt-1">
                    Freeing up your administrative or sales team from manual triage.
                  </div>
                </div>

                {/* Metric 2: Additional Deals & Monthly Revenue Impact */}
                <div className="mt-4 p-4 bg-[#101318] border border-[#232730] rounded">
                  <div className="text-xs text-[#9CA3AF] flex items-center justify-between">
                    <span>Estimated Monthly Revenue Lift</span>
                    <DollarSign className="w-3.5 h-3.5 text-[#34D399]" />
                  </div>
                  <div className="mt-1 flex items-baseline gap-2">
                    <span className="text-3xl font-bold text-[#34D399]">
                      +${calculated.revenueImpact.toLocaleString()}
                    </span>
                    <span className="text-xs text-[#9CA3AF]">/ month</span>
                  </div>
                  <div className="text-[11px] text-[#A7F3D0] mt-1 flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#10B981] shrink-0" />
                    <span>~{calculated.additionalDeals} additional closed clients / month at ${dealValue.toLocaleString()}</span>
                  </div>
                </div>

                {/* Metric 3: Annualized Run-Rate Impact */}
                <div className="mt-4 p-4 bg-[#101318] border border-[#232730] rounded">
                  <div className="text-xs text-[#9CA3AF] flex items-center justify-between">
                    <span>Annualized Run-Rate Value</span>
                    <TrendingUp className="w-3.5 h-3.5 text-[#60A5FA]" />
                  </div>
                  <div className="mt-1 flex items-baseline gap-2">
                    <span className="text-2xl font-bold text-[#60A5FA]">
                      +${calculated.annualizedImpact.toLocaleString()}
                    </span>
                    <span className="text-xs text-[#9CA3AF]">/ year</span>
                  </div>
                  <div className="text-[11px] text-[#6B7280] mt-1">
                    Direct top-line expansion without adding incremental payroll.
                  </div>
                </div>

                {/* Recommendation */}
                <div className="mt-4 p-4 bg-[#101318] border border-[#232730] rounded">
                  <div className="text-xs font-semibold text-[#60A5FA] uppercase mb-1">
                    Recommended Engineering Solution:
                  </div>
                  <div className="text-sm font-semibold text-[#F3F4F6]">
                    {calculated.recommendation}
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <div className="mt-8 pt-6 border-t border-[#232730]">
                <button
                  type="button"
                  onClick={handleDiscuss}
                  className="w-full btn-institutional-primary text-sm py-3 cursor-pointer"
                >
                  <span>Discuss This Solution With Our Team</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <div className="text-xs text-[#6B7280] text-center mt-2.5">
                  Direct conversation with an engineer. No high-pressure sales calls.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

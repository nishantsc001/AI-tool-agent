'use client';

import React, { useState } from 'react';
import { Check, Sparkles, Zap, ArrowRight, ShieldCheck, Wrench, RefreshCw, Layers } from 'lucide-react';

interface PricingSectionProps {
  onSelectPlan: (planName: string) => void;
}

export default function PricingSection({ onSelectPlan }: PricingSectionProps) {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'annual'>('annual');

  const plans = [
    {
      id: 'starter',
      name: 'Starter / AI Receptionist',
      badge: 'Inbound Perfection',
      description: 'Ideal for local dental clinics, healthcare practices & firms that need zero missed calls after hours.',
      setupFee: 1490,
      monthlyPrice: 490,
      annualMonthlyPrice: 390,
      setupIncludes: [
        'Custom Business Knowledge Base & FAQ Training',
        'Google / Outlook Calendar Booking Integration',
        'Direct SIP Telephony Provisioning (US/Local Line)',
        'Standard Email & SMS Alert Webhooks Setup'
      ],
      maintenanceIncludes: [
        '500 AI Voice Calling Minutes / month included',
        'Sub-480ms Human-Realistic Neural Voice Engine',
        '24/7 Zero-Downtime Server & Telephony Hosting',
        'Automated Call Transcripts & Sentiment Logging',
        'Ongoing Security & Carrier Compliance Updates',
        'Email & Support Desk Maintenance'
      ],
      popular: false
    },
    {
      id: 'growth',
      name: 'Growth Engine',
      badge: 'Most Popular • 3.8x ROAS',
      description: 'The complete autonomous revenue machine: Outbound speed-to-lead, Next.js site, programmatic SEO & CAPI loop.',
      setupFee: 2990,
      monthlyPrice: 990,
      annualMonthlyPrice: 790,
      setupIncludes: [
        'Everything in Starter Setup +',
        'Sub-45s Outbound Speed-to-Lead Dialing System',
        'High-Converting Next.js Web Engine Architecture',
        'Programmatic SEO Setup (200+ local landing pages)',
        'Closed-Loop Ads Tracking (Meta CAPI + Google OCT)',
        'Omnichannel CRM Pipeline (Voice + WhatsApp + SMS + Email)'
      ],
      maintenanceIncludes: [
        '2,500 AI Voice Calling Minutes / month included',
        'Continuous Meta CAPI & Google OCT Data Sync',
        'Weekly AI Prompt Refinement & Objection Tuning',
        'Full Operations Dashboard & CRM Pipeline Access',
        'Speed-to-Lead Telephony Line Monitoring',
        'Priority SLA Support & Bi-Weekly Strategy Review'
      ],
      popular: true
    },
    {
      id: 'enterprise',
      name: 'Enterprise Autonomous Scale',
      badge: 'Full White-Glove',
      description: 'Custom fine-tuned voice models, bidirectional EHR/Salesforce sync & high-volume concurrent lines.',
      setupFee: 5990,
      monthlyPrice: 1990,
      annualMonthlyPrice: 1590,
      setupIncludes: [
        'Everything in Growth Engine Setup +',
        'Studio-Grade Brand Voice Cloning (Custom Actor/Founder)',
        'Deep Bidirectional EHR / Salesforce / HubSpot API Sync',
        'Custom Multi-Location Telephony Routing & Warm Transfer',
        'HIPAA Business Associate Agreement (BAA) Architecture',
        'Private Cloud Knowledge Retrieval (RAG) Architecture'
      ],
      maintenanceIncludes: [
        '10,000 AI Voice Calling Minutes / month included',
        'Infinite Concurrent Inbound & Outbound Calling',
        'Dedicated Solutions Engineer & Custom LLM Fine-Tuning',
        '99.98% SLA Telephony Uptime Guarantee',
        'Private Slack Channel with Engineering Team',
        'Monthly Executive Growth & Conversion Audits'
      ],
      popular: false
    }
  ];

  return (
    <section id="pricing" className="py-14 sm:py-16 md:py-20 relative overflow-hidden bg-[#090d16]">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-indigo-600/10 rounded-full blur-[150px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 text-xs font-semibold uppercase tracking-wider mb-3">
            <Zap className="w-3.5 h-3.5 text-sky-400" />
            Transparent Investment Architecture
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-3">
            One-Time Setup + Predictable Monthly Maintenance
          </h2>
          <p className="text-sm sm:text-base text-slate-300">
            Every deployment includes an upfront engineering setup fee to build and customize your autonomous AI systems, followed by an ongoing monthly fee covering telephony minutes, infrastructure, and continuous optimization.
          </p>

          {/* Billing Cycle Toggle */}
          <div className="mt-5 flex items-center justify-center gap-3">
            <span className={`text-xs font-semibold ${billingCycle === 'monthly' ? 'text-white' : 'text-slate-400'}`}>
              Monthly Maintenance
            </span>
            <button
              onClick={() => setBillingCycle(billingCycle === 'monthly' ? 'annual' : 'monthly')}
              className="w-14 h-7 rounded-full bg-slate-800 p-1 flex items-center border border-white/10 transition-colors"
              aria-label="Toggle billing cycle"
            >
              <div
                className={`w-5 h-5 rounded-full bg-gradient-to-r from-sky-400 to-indigo-500 transition-transform ${
                  billingCycle === 'annual' ? 'translate-x-7' : 'translate-x-0'
                }`}
              />
            </button>
            <span className={`text-xs font-semibold flex items-center gap-1.5 ${billingCycle === 'annual' ? 'text-white' : 'text-slate-400'}`}>
              <span>Annual Maintenance</span>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                Save 20%
              </span>
            </span>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8 items-stretch mb-8 sm:mb-10">
          {plans.map((plan) => {
            const currentMonthly = billingCycle === 'annual' ? plan.annualMonthlyPrice : plan.monthlyPrice;

            return (
              <div
                key={plan.id}
                className={`relative rounded-3xl p-7 sm:p-8 flex flex-col justify-between transition-all duration-300 ${
                  plan.popular
                    ? 'glass-panel border-2 border-indigo-500 bg-gradient-to-b from-[#111c38] to-[#0d1526] shadow-2xl shadow-indigo-500/20 scale-[1.02] lg:-translate-y-2'
                    : 'glass-panel border border-white/10 bg-[#0d1424]/80 hover:border-white/20'
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-sky-500 via-indigo-600 to-purple-600 text-white text-[11px] font-bold tracking-wide uppercase shadow-lg">
                    {plan.badge}
                  </div>
                )}

                <div>
                  <div className="mb-4">
                    <h3 className="text-xl font-bold text-white mb-1">{plan.name}</h3>
                    <p className="text-xs text-slate-400 leading-relaxed min-h-[36px]">
                      {plan.description}
                    </p>
                  </div>

                  {/* Dual Price Display: Setup Fee + Monthly Recurring */}
                  <div className="mb-6 p-4 rounded-2xl bg-black/40 border border-white/10 space-y-3">
                    {/* Setup Fee */}
                    <div className="flex items-center justify-between pb-2 border-b border-white/10">
                      <div className="flex items-center gap-1.5 text-xs text-sky-400 font-semibold">
                        <Wrench className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                        <span>One-Time Setup Fee:</span>
                      </div>
                      <span className="text-lg font-bold text-white font-mono">
                        ${plan.setupFee.toLocaleString()}
                      </span>
                    </div>

                    {/* Monthly Recurring */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1.5 text-xs text-emerald-400 font-semibold">
                        <RefreshCw className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                        <span>Monthly Maintenance:</span>
                      </div>
                      <div className="text-right">
                        <span className="text-xl font-black text-emerald-400 font-mono">
                          ${currentMonthly.toLocaleString()}
                        </span>
                        <span className="text-[11px] text-slate-400">/mo</span>
                      </div>
                    </div>
                  </div>

                  {/* Section A: What One-Time Setup Includes */}
                  <div className="space-y-2 mb-5">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-sky-400 flex items-center gap-1.5">
                      <Wrench className="w-3 h-3" />
                      One-Time Engineering Setup:
                    </p>
                    <div className="space-y-1.5">
                      {plan.setupIncludes.map((feat, idx) => (
                        <div key={idx} className="flex items-start gap-2 text-xs text-slate-300">
                          <Check className="w-3.5 h-3.5 text-sky-400 shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Section B: What Monthly Maintenance Covers */}
                  <div className="space-y-2 mb-8 pt-4 border-t border-white/10">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-400 flex items-center gap-1.5">
                      <RefreshCw className="w-3 h-3" />
                      Monthly Retainer &amp; Telephony:
                    </p>
                    <div className="space-y-1.5">
                      {plan.maintenanceIncludes.map((feat, idx) => (
                        <div key={idx} className="flex items-start gap-2 text-xs text-slate-300">
                          <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Card CTA */}
                <div>
                  <button
                    onClick={() => onSelectPlan(plan.name)}
                    className={`w-full py-3.5 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 ${
                      plan.popular
                        ? 'bg-gradient-to-r from-sky-500 via-indigo-600 to-purple-600 hover:opacity-95 text-white shadow-xl shadow-indigo-600/30 active:scale-[0.98]'
                        : 'bg-white/10 hover:bg-white/15 text-white border border-white/10 active:scale-[0.98]'
                    }`}
                  >
                    <span>Get Started with {plan.name.split('/')[0]}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>

                  <p className="text-[10px] text-center text-slate-500 mt-2">
                    72-Hour Custom Deployment • Cancel Monthly Anytime
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Value Proposition Explainer: Why Setup + Monthly? */}
        <div className="p-6 sm:p-8 rounded-3xl glass-panel border border-white/10 bg-[#0c1322] grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-sky-400 text-xs font-bold uppercase tracking-wider">
              <Layers className="w-4 h-4" />
              Why the Two-Part Investment Structure?
            </div>
            <h4 className="text-xl font-bold text-white">
              Built for Enterprise Performance, Maintained with Zero Effort on Your End
            </h4>
            <p className="text-xs text-slate-300 leading-relaxed">
              We do not sell cookie-cutter chatbot subscriptions. Our engineering team conducts deep prompt calibration, creates proprietary voice personas, and hooks directly into your calendar, EHR, or CRM.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div className="p-4 rounded-2xl bg-white/5 border border-white/5 space-y-1.5">
              <span className="font-bold text-sky-400 flex items-center gap-1.5">
                <Wrench className="w-3.5 h-3.5" /> Upfront Setup
              </span>
              <p className="text-slate-300 text-[11px] leading-relaxed">
                Covers custom prompt engineering, voice cloning, calendar sync, programmatic SEO, and Meta/Google CAPI loop configuration.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-white/5 border border-white/5 space-y-1.5">
              <span className="font-bold text-emerald-400 flex items-center gap-1.5">
                <RefreshCw className="w-3.5 h-3.5" /> Monthly Maintenance
              </span>
              <p className="text-slate-300 text-[11px] leading-relaxed">
                Covers SIP carrier minutes, sub-480ms speech server hosting, weekly prompt optimization, ad offline sync, and dedicated support.
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

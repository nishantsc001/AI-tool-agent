'use client';

import React, { useState } from 'react';
import { Check, Sparkles, Zap, ArrowRight, ShieldCheck } from 'lucide-react';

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
      description: 'Ideal for local clinics, practices & agencies that need zero missed calls after hours.',
      priceMonthly: 790,
      priceAnnual: 630,
      features: [
        '24/7 Inbound AI Voice Receptionist',
        'Sub-480ms Human-grade Neural Speech',
        'Instant Google / Outlook Calendar Booking',
        'Automated Call Transcripts & Summaries',
        'Standard Email & SMS Notification Triggers',
        '500 AI Voice Minutes / month included',
        'Standard Email Support'
      ],
      popular: false
    },
    {
      id: 'growth',
      name: 'Growth Engine',
      badge: 'Most Popular • 3.8x ROAS',
      description: 'The complete autonomous acquisition machine: Outbound speed-to-lead, Next.js site & CAPI closed loop.',
      priceMonthly: 1890,
      priceAnnual: 1510,
      features: [
        'Everything in Starter +',
        'Sub-45s Outbound Speed-to-Lead Voice Dialer',
        'Custom High-Converting Next.js Website Engine',
        'Programmatic SEO Setup (200+ local buyer landers)',
        'Closed-Loop Ads Tracking (Meta CAPI + Google OCT)',
        'Omnichannel Workflows (Voice + WhatsApp + SMS + Email)',
        '2,500 AI Voice Minutes / month included',
        'Full Hub & CRM Pipeline Dashboard Access',
        'Dedicated 72-Hour Onboarding Architect'
      ],
      popular: true
    },
    {
      id: 'enterprise',
      name: 'Enterprise Autonomous Scale',
      badge: 'Full White-Glove',
      description: 'Custom fine-tuned voice models, custom EHR/Salesforce integrations & high-volume concurrency.',
      priceMonthly: 3990,
      priceAnnual: 3190,
      features: [
        'Everything in Growth Engine +',
        'Infinite Concurrent Inbound & Outbound Calling',
        'Custom Brand Voice Cloning (Studio Quality)',
        'Deep Bidirectional EHR / Salesforce / HubSpot Sync',
        'Private Knowledge Retrieval & Fine-Tuned Agent Prompts',
        '10,000 AI Voice Minutes / month included',
        'Custom Multi-Location Telephony Routing',
        '99.98% SLA Guarantee & Dedicated Private Slack Channel'
      ],
      popular: false
    }
  ];

  return (
    <section id="pricing" className="py-24 relative overflow-hidden bg-[#090d16]">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-indigo-600/10 rounded-full blur-[150px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 text-xs font-semibold uppercase tracking-wider mb-4">
            <Zap className="w-3.5 h-3.5 text-sky-400" />
            Transparent Investment Plans
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-4">
            Predictable Pricing. Exponential Returns.
          </h2>
          <p className="text-base sm:text-lg text-slate-300">
            Choose the level of autonomous growth your business needs. Deployable within 72 hours with zero long-term lock-ins.
          </p>

          {/* Billing Cycle Toggle */}
          <div className="mt-8 flex items-center justify-center gap-3">
            <span className={`text-xs font-semibold ${billingCycle === 'monthly' ? 'text-white' : 'text-slate-400'}`}>
              Monthly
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
              <span>Annual</span>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                Save 20%
              </span>
            </span>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {plans.map((plan) => {
            const price = billingCycle === 'annual' ? plan.priceAnnual : plan.priceMonthly;

            return (
              <div
                key={plan.id}
                className={`relative rounded-3xl p-8 flex flex-col justify-between transition-all duration-300 ${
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

                  {/* Price */}
                  <div className="mb-6 pb-6 border-b border-white/10 flex items-baseline gap-1">
                    <span className="text-4xl sm:text-5xl font-black text-white font-mono">
                      ${price.toLocaleString()}
                    </span>
                    <span className="text-xs text-slate-400">/ month</span>
                  </div>

                  {/* Features List */}
                  <div className="space-y-3 mb-8">
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-300">
                      What&apos;s Included:
                    </p>
                    {plan.features.map((feat, idx) => (
                      <div key={idx} className="flex items-start gap-2.5 text-xs text-slate-300">
                        <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Card CTA */}
                <div>
                  <button
                    onClick={() => onSelectPlan(plan.name)}
                    className={`w-full py-3.5 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 ${
                      plan.popular
                        ? 'bg-gradient-to-r from-sky-500 via-indigo-600 to-purple-600 hover:opacity-95 text-white shadow-xl shadow-indigo-600/30'
                        : 'bg-white/10 hover:bg-white/15 text-white border border-white/10'
                    }`}
                  >
                    <span>Get Started with {plan.name.split('/')[0]}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>

                  <p className="text-[10px] text-center text-slate-500 mt-2">
                    72-Hour Custom Deployment • Cancel Anytime
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Enterprise Bottom Strip */}
        <div className="mt-16 p-6 rounded-2xl glass-panel border border-white/10 bg-[#0c1322] flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-indigo-500/20 text-indigo-400 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white">Need a Custom Multi-Location or Healthcare Solution?</h4>
              <p className="text-xs text-slate-400">We construct bespoke enterprise workflows with HIPAA Business Associate Agreements (BAA).</p>
            </div>
          </div>

          <button
            onClick={() => onSelectPlan('Custom Enterprise BAA')}
            className="px-5 py-2.5 rounded-xl text-xs font-semibold bg-white/5 hover:bg-white/10 text-sky-300 border border-sky-500/20 transition-colors whitespace-nowrap"
          >
            Schedule Architect Call →
          </button>
        </div>

      </div>
    </section>
  );
}

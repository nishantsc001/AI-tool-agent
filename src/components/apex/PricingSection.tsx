'use client';

import React, { useState } from 'react';
import {
  Lock,
  Unlock,
  CheckCircle2,
  ArrowRight,
  AlertCircle,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { PRICING_TIERS, PRICING_ADDONS } from '@/data/apexData';
import { useDemoAccess } from './DemoAccessProvider';
import { trackEvent } from '@/lib/analytics';

interface PricingSectionProps {
  variant?: 'dark' | 'light';
  onSelectPlan?: (planTopic: string) => void;
  sourceTag?: string;
}

/**
 * Gated pricing matrix displaying commercial tiers and add-ons only after
 * the customer provides their Name, valid Email ID, and optional Company Name.
 */
export default function PricingSection({
  variant = 'light',
  onSelectPlan,
  sourceTag,
}: PricingSectionProps) {
  const isLight = variant === 'light';
  const { isUnlocked, unlockedLead, unlockWithLead } = useDemoAccess();

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleUnlockPricing = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setIsSubmitting(true);

    const resolvedSource =
      sourceTag || (isLight ? 'ai-receptionist-pricing-gate' : 'website-pricing-gate');

    const res = await unlockWithLead({
      name: fullName,
      email,
      company,
      source: resolvedSource,
      notes: `Unlocked full website pricing tiers via ${resolvedSource}`,
    });

    if (!res.ok && res.error) {
      setErrorMsg(res.error);
    }
    setIsSubmitting(false);
  };

  const sectionBg = isLight
    ? 'border-b border-slate-200/70'
    : 'bg-[#0D0F12] border-b border-[#232730]';

  const cardSurface = isLight
    ? 'bg-white/92 backdrop-blur-md border-slate-200 shadow-[0_8px_28px_-6px_rgba(15,23,42,0.07)]'
    : 'bg-[#14171D] border-[#232730]';

  const mutedText = isLight ? 'text-[#475569]' : 'text-[#9CA3AF]';
  const headingText = isLight ? 'text-[#0F172A]' : 'text-[#F3F4F6]';
  const inputSurface = isLight
    ? 'bg-slate-50 border-slate-200 text-[#0F172A] placeholder:text-slate-400 focus:border-[#059669] focus:bg-white'
    : 'bg-[#0D0F12] border-[#232730] text-[#F3F4F6] placeholder:text-[#6B7280] focus:border-[#10B981]';

  return (
    <section id="pricing" className={`py-6 sm:py-16 scroll-mt-20 ${sectionBg}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-4 sm:mb-10">
          <div
            className={`inline-flex items-center gap-2 px-3 py-1 rounded-full border text-xs font-medium mb-3 ${
              isLight
                ? 'bg-emerald-50 border-emerald-200 text-emerald-700'
                : 'bg-[#14171D] border-[#232730] text-[#34D399]'
            }`}
          >
            {isUnlocked ? (
              <Unlock className="w-3.5 h-3.5" />
            ) : (
              <Lock className="w-3.5 h-3.5" />
            )}
            <span>
              {isUnlocked
                ? 'Transparent Implementation & Monthly Pricing'
                : 'Commercial Pricing (Verify Details to View)'}
            </span>
          </div>

          <h2 className={`text-2xl sm:text-4xl font-bold tracking-tight ${headingText}`}>
            Clear Plans Built for Real ROI
          </h2>

          <p className={`mt-3 text-sm sm:text-base leading-relaxed ${mutedText}`}>
            {isUnlocked
              ? 'Fixed setup scopes, predictable monthly voice & platform rates, and 100% client code ownership.'
              : 'Enter your name and valid email ID (company name optional) to immediately unlock package pricing and add-on rates.'}
          </p>
        </div>

        {/* Rule Enforcement: Pricing is NOT rendered in DOM until unlocked */}
        {!isUnlocked ? (
          <div className="relative max-w-5xl mx-auto">
            {/* Non-sensitive masked placeholder cards (desktop backdrop only so mobile has zero empty gap) */}
            <div
              className="hidden md:grid md:grid-cols-3 gap-6 md:absolute md:inset-0 md:items-center pointer-events-none select-none blur-sm opacity-45"
              aria-hidden="true"
            >
              {['Starter Plan', 'Growth Suite', 'Enterprise Scope'].map((label, idx) => (
                <div
                  key={label}
                  className={`border rounded-xl p-6 space-y-4 ${cardSurface} ${
                    idx === 1 ? 'ring-1 ring-[#10B981]/30' : ''
                  }`}
                >
                  <div className={`text-xs font-mono uppercase ${mutedText}`}>{label}</div>
                  <div className={`text-3xl font-bold font-mono ${headingText}`}>
                    $••• <span className={`text-xs font-normal ${mutedText}`}>/ mo</span>
                  </div>
                  <div className="space-y-2.5 pt-3">
                    <div className={`h-3 rounded w-11/12 ${isLight ? 'bg-slate-200' : 'bg-[#232730]'}`} />
                    <div className={`h-3 rounded w-9/12 ${isLight ? 'bg-slate-200' : 'bg-[#232730]'}`} />
                    <div className={`h-3 rounded w-10/12 ${isLight ? 'bg-slate-200' : 'bg-[#232730]'}`} />
                    <div className={`h-3 rounded w-8/12 ${isLight ? 'bg-slate-200' : 'bg-[#232730]'}`} />
                  </div>
                </div>
              ))}
            </div>

            {/* Foreground Inline Gate Form */}
            <div className="relative z-10 flex items-center justify-center md:py-6">
              <div
                className={`w-full max-w-lg rounded-2xl border p-5 sm:p-8 shadow-2xl ${
                  isLight
                    ? 'bg-white/96 backdrop-blur-lg border-slate-200'
                    : 'bg-[#0D0F12]/96 backdrop-blur-lg border-[#2B313C]'
                }`}
              >
                <div className="flex items-center gap-3 pb-4 border-b border-current/10">
                  <div
                    className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${
                      isLight
                        ? 'bg-emerald-50 border border-emerald-200 text-emerald-600'
                        : 'bg-[#10B981]/10 border border-[#10B981]/35 text-[#34D399]'
                    }`}
                  >
                    <Lock className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className={`text-base font-bold ${headingText}`}>
                      Unlock Full Pricing &amp; Packages
                    </h3>
                    <p className={`text-xs ${mutedText}`}>
                      Takes 5 seconds • Also unlocks the live 24/7 AI demo line
                    </p>
                  </div>
                </div>

                <form onSubmit={handleUnlockPricing} className="mt-5 space-y-3.5">
                  {errorMsg && (
                    <div
                      className={`p-3 rounded-lg border text-xs flex items-start gap-2 ${
                        isLight
                          ? 'bg-rose-50 border-rose-200 text-rose-700'
                          : 'bg-[#EF4444]/10 border-[#EF4444]/35 text-[#FCA5A5]'
                      }`}
                    >
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                      <span>{errorMsg}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label className={`block text-[11px] font-semibold uppercase mb-1 ${mutedText}`}>
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        minLength={2}
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Alex Morgan"
                        className={`w-full min-h-[42px] px-3 py-2 border text-xs rounded-lg focus:outline-none transition-colors ${inputSurface}`}
                      />
                    </div>

                    <div>
                      <label className={`block text-[11px] font-semibold uppercase mb-1 ${mutedText}`}>
                        Valid Email ID *
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="alex@company.com"
                        className={`w-full min-h-[42px] px-3 py-2 border text-xs rounded-lg focus:outline-none transition-colors ${inputSurface}`}
                      />
                    </div>
                  </div>

                  <div>
                    <label className={`block text-[11px] font-semibold uppercase mb-1 ${mutedText}`}>
                      Company Name <span className="font-normal opacity-75">(Optional)</span>
                    </label>
                    <input
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="Acme Dental Group"
                      className={`w-full min-h-[42px] px-3 py-2 border text-xs rounded-lg focus:outline-none transition-colors ${inputSurface}`}
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className={`w-full min-h-[46px] px-5 py-3 rounded-lg font-bold text-xs sm:text-sm inline-flex items-center justify-center gap-2 transition-colors cursor-pointer disabled:opacity-60 ${
                      isLight
                        ? 'bg-[#059669] hover:bg-[#047857] text-white shadow-sm'
                        : 'bg-[#10B981] hover:bg-[#059669] text-[#0D0F12]'
                    }`}
                  >
                    <Unlock className="w-4 h-4 shrink-0" />
                    <span>{isSubmitting ? 'Verifying...' : 'Reveal Pricing & Packages'}</span>
                  </button>

                  <div className={`flex items-center justify-center gap-1.5 text-[11px] ${mutedText}`}>
                    <ShieldCheck className="w-3.5 h-3.5 text-[#10B981]" />
                    <span>Instant access • Zero obligation</span>
                  </div>
                </form>
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-6 sm:space-y-10">
            {/* Verified Banner */}
            <div
              className={`max-w-3xl mx-auto px-4 py-2.5 rounded-lg border text-xs flex flex-wrap items-center justify-center gap-2 ${
                isLight
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                  : 'bg-[#10B981]/10 border-[#10B981]/35 text-[#34D399]'
              }`}
            >
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>
                Pricing unlocked for <strong>{unlockedLead?.name}</strong> ({unlockedLead?.email})
                {unlockedLead?.company ? ` • ${unlockedLead.company}` : ''}
              </span>
            </div>

            {/* 3 Primary Pricing Tier Cards */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6 items-stretch">
              {PRICING_TIERS.map((tier) => (
                <div
                  key={tier.id}
                  className={`rounded-2xl border p-6 sm:p-7 flex flex-col justify-between transition-all ${
                    tier.highlighted
                      ? isLight
                        ? 'bg-white border-emerald-400 ring-2 ring-emerald-500/20 shadow-[0_14px_38px_-8px_rgba(16,185,129,0.2)]'
                        : 'bg-[#14171D] border-[#10B981] shadow-[0_12px_36px_-10px_rgba(16,185,129,0.18)]'
                      : cardSurface
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <h3 className={`text-lg font-bold ${headingText}`}>{tier.name}</h3>
                      {tier.badge && (
                        <span
                          className={`px-2.5 py-1 rounded-full text-[10px] font-mono font-semibold uppercase tracking-wider shrink-0 ${
                            tier.highlighted
                              ? isLight
                                ? 'bg-emerald-100 text-emerald-800'
                                : 'bg-[#10B981]/15 text-[#34D399]'
                              : isLight
                              ? 'bg-slate-100 text-slate-700'
                              : 'bg-[#1E232E] text-[#D1D5DB]'
                          }`}
                        >
                          {tier.badge}
                        </span>
                      )}
                    </div>

                    <div className="pb-4 border-b border-current/10">
                      <div className="flex items-baseline gap-2">
                        <span className={`text-3xl sm:text-4xl font-extrabold tracking-tight ${headingText}`}>
                          {tier.monthlyPrice}
                        </span>
                        <span className={`text-xs ${mutedText}`}>{tier.billingNote}</span>
                      </div>
                      <div
                        className={`text-xs font-mono mt-1.5 ${
                          isLight ? 'text-blue-700' : 'text-[#60A5FA]'
                        }`}
                      >
                        + {tier.setupFee}
                      </div>
                    </div>

                    <p className={`mt-4 text-xs sm:text-sm leading-relaxed ${mutedText}`}>
                      {tier.description}
                    </p>

                    <ul className="mt-5 space-y-2.5">
                      {tier.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2.5 text-xs">
                          <CheckCircle2
                            className={`w-4 h-4 shrink-0 mt-0.5 ${
                              isLight ? 'text-emerald-600' : 'text-[#10B981]'
                            }`}
                          />
                          <span className={isLight ? 'text-[#334155]' : 'text-[#E5E7EB]'}>
                            {feat}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      trackEvent('pricing_plan_selected', {
                        plan: tier.name,
                        price: tier.monthlyPrice,
                        kind: 'tier',
                      });
                      onSelectPlan?.(`${tier.name} (${tier.monthlyPrice})`);
                    }}
                    className={`mt-6 w-full min-h-[46px] px-4 py-3 rounded-lg text-xs font-bold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer ${
                      tier.highlighted
                        ? isLight
                          ? 'bg-[#059669] hover:bg-[#047857] text-white'
                          : 'bg-[#10B981] hover:bg-[#059669] text-[#0D0F12]'
                        : isLight
                        ? 'bg-slate-900 hover:bg-slate-800 text-white'
                        : 'bg-[#1E232E] hover:bg-[#2563EB] text-[#F3F4F6] border border-[#2B313C]'
                    }`}
                  >
                    <span>{tier.ctaLabel}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>

            {/* Optional Add-Ons Strip */}
            <div
              className={`rounded-2xl border p-6 sm:p-7 ${
                isLight ? 'bg-white/90 border-slate-200 shadow-sm' : 'bg-[#14171D] border-[#232730]'
              }`}
            >
              <div className="flex items-center gap-2 mb-4">
                <Sparkles className={`w-4 h-4 ${isLight ? 'text-blue-600' : 'text-[#60A5FA]'}`} />
                <h3 className={`text-sm font-bold uppercase tracking-wider ${headingText}`}>
                  Modular Add-On Pricing
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {PRICING_ADDONS.map((addon) => (
                  <div
                    key={addon.id}
                    className={`p-4 rounded-xl border flex flex-col justify-between ${
                      isLight ? 'bg-slate-50 border-slate-200' : 'bg-[#101318] border-[#232730]'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className={`text-xs font-bold ${headingText}`}>{addon.name}</span>
                        <span
                          className={`text-sm font-extrabold font-mono ${
                            isLight ? 'text-emerald-700' : 'text-[#34D399]'
                          }`}
                        >
                          {addon.price}
                        </span>
                      </div>
                      <div className={`text-[11px] font-mono mt-0.5 ${mutedText}`}>
                        {addon.billingCycle}
                      </div>
                      <p className={`mt-2 text-xs leading-relaxed ${mutedText}`}>
                        {addon.description}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        trackEvent('pricing_plan_selected', {
                          plan: addon.name,
                          price: addon.price,
                          kind: 'addon',
                        });
                        onSelectPlan?.(`Add-On: ${addon.name} (${addon.price})`);
                      }}
                      className={`mt-3 text-left text-[11px] font-semibold inline-flex items-center gap-1 cursor-pointer ${
                        isLight ? 'text-blue-600 hover:underline' : 'text-[#60A5FA] hover:underline'
                      }`}
                    >
                      <span>Add to Scope</span>
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

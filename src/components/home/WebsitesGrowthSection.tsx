'use client';

import React, { useState } from 'react';
import { Globe, TrendingUp, Search, Share2, ArrowRight, Check, Zap, BarChart3, Database, Sparkles } from 'lucide-react';

export default function WebsitesGrowthSection() {
  const [activeTab, setActiveTab] = useState<'websites' | 'seo' | 'ads-capi'>('ads-capi');

  return (
    <section id="websites-growth" className="py-14 sm:py-16 md:py-20 relative overflow-hidden bg-[#090d16]">
      {/* Background glow */}
      <div className="absolute top-1/3 right-0 w-[500px] h-[400px] bg-indigo-600/10 rounded-full blur-[130px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 text-xs font-semibold uppercase tracking-wider mb-3">
            <Globe className="w-3.5 h-3.5 text-sky-400" />
            Websites &amp; Growth Integrations
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-3">
            Websites Engineered for Conversion + Programmatic SEO &amp; Ads Closed-Loop
          </h2>
          <p className="text-sm sm:text-base text-slate-300">
            A beautiful website is useless if it doesn&apos;t convert. We build lightning-fast web infrastructure that powers programmatic SEO, feeds verified customer value back to Meta and Google Ads, and drives optimum ROAS.
          </p>
        </div>

        {/* Feature Navigation Tabs */}
        <div className="flex justify-center mb-8 px-2">
          <div className="flex flex-wrap items-center justify-center p-1.5 rounded-2xl bg-white/5 border border-white/10 gap-2 max-w-full">
            <button
              onClick={() => setActiveTab('ads-capi')}
              className={`flex items-center justify-center gap-2 px-4 sm:px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all w-full sm:w-auto ${
                activeTab === 'ads-capi'
                  ? 'bg-gradient-to-r from-sky-500 to-indigo-600 text-white shadow-lg shadow-indigo-500/20'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <TrendingUp className="w-4 h-4 shrink-0" />
              <span>Ads Feedback (CAPI &amp; OCT)</span>
            </button>
            <button
              onClick={() => setActiveTab('seo')}
              className={`flex items-center justify-center gap-2 px-4 sm:px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all w-full sm:w-auto ${
                activeTab === 'seo'
                  ? 'bg-gradient-to-r from-sky-500 to-indigo-600 text-white shadow-lg shadow-indigo-500/20'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Search className="w-4 h-4 shrink-0" />
              <span>Programmatic SEO</span>
            </button>
            <button
              onClick={() => setActiveTab('websites')}
              className={`flex items-center justify-center gap-2 px-4 sm:px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all w-full sm:w-auto ${
                activeTab === 'websites'
                  ? 'bg-gradient-to-r from-sky-500 to-indigo-600 text-white shadow-lg shadow-indigo-500/20'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Globe className="w-4 h-4 shrink-0" />
              <span>Next.js Web Engine</span>
            </button>
          </div>
        </div>

        {/* Dynamic Tab Content */}
        {activeTab === 'ads-capi' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-block px-3 py-1 rounded-md bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold">
                Maximum Return on Ad Spend (ROAS)
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-white leading-snug">
                Why Standard Ads Waste 40% of Budget — And How Our Closed-Loop AI Fixes It
              </h3>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                Standard web agencies set up a basic pixel that only tells Google &amp; Meta when someone clicks a button. They optimize for cheap, low-intent clicks.
              </p>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                Our platform tracks the prospect all the way through the AI Voice call and CRM deal closure. When an appointment is qualified or contract signed, we send a server-side offline conversion event (Meta CAPI &amp; Google Ads OCT) with the exact deal value ($18,500+).
              </p>

              <div className="space-y-3 pt-2">
                <div className="flex items-center gap-3 text-sm text-slate-200">
                  <div className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
                    <Check className="w-3.5 h-3.5" />
                  </div>
                  <span>Train Meta &amp; Google AI algorithms on actual revenue, not tire-kicker clicks</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-slate-200">
                  <div className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
                    <Check className="w-3.5 h-3.5" />
                  </div>
                  <span>Reduces Cost Per Qualified Lead (CPQL) by an average of 48% to 64%</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-slate-200">
                  <div className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
                    <Check className="w-3.5 h-3.5" />
                  </div>
                  <span>Bypasses iOS privacy blocks with 100% server-to-server data matching</span>
                </div>
              </div>
            </div>

            {/* Interactive Visual Graphic: The Closed Loop */}
            <div className="lg:col-span-6 glass-panel rounded-2xl p-6 sm:p-8 border border-white/10 bg-[#0e1526]/90 shadow-2xl">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-6 flex items-center justify-between">
                <span>The Autonomous Closed-Loop Architecture</span>
                <span className="text-emerald-400 font-mono text-[11px]">+3.8x Target ROAS</span>
              </h4>

              <div className="space-y-4">
                {/* Loop 1: Ad Click */}
                <div className="p-4 rounded-xl bg-white/5 border border-white/5 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-sky-500/20 text-sky-400 flex items-center justify-center font-bold text-xs">
                      01
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-white">Ad Campaign Click</p>
                      <p className="text-[11px] text-slate-400">Prospect clicks targeted Google / Meta search ad</p>
                    </div>
                  </div>
                  <span className="text-[11px] text-slate-400 font-mono">UTM Auto-Tagged</span>
                </div>

                {/* Arrow down */}
                <div className="flex justify-center -my-2 text-indigo-400">
                  <span className="text-xs">↓</span>
                </div>

                {/* Loop 2: AI Voice Instant Qualification */}
                <div className="p-4 rounded-xl bg-indigo-500/10 border border-indigo-500/30 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-indigo-500 text-white flex items-center justify-center font-bold text-xs">
                      02
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-white">AI Voice Qualification &amp; CRM Sync</p>
                      <p className="text-[11px] text-slate-300">Voice agent calls in 42s, qualifies deal size &amp; books meeting</p>
                    </div>
                  </div>
                  <span className="text-[11px] text-emerald-400 font-semibold font-mono">Deal: $24,000</span>
                </div>

                {/* Arrow down */}
                <div className="flex justify-center -my-2 text-indigo-400">
                  <span className="text-xs">↓</span>
                </div>

                {/* Loop 3: Offline Conversion Server Loop */}
                <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-emerald-600 text-white flex items-center justify-center font-bold text-xs">
                      03
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-emerald-300">CAPI / OCT Feedback Dispatched</p>
                      <p className="text-[11px] text-slate-300">Pushes verified $24k value back to Google/Meta ad auction</p>
                    </div>
                  </div>
                  <span className="text-[11px] text-emerald-400 font-mono">Algorithm Retargets Winners</span>
                </div>
              </div>

              <div className="mt-6 p-3 rounded-lg bg-[#070c17] text-center border border-white/5">
                <span className="text-xs text-slate-400">
                  Result: Your ads stop chasing tire-kickers and bid aggressively on high-ticket decision makers.
                </span>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'seo' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-block px-3 py-1 rounded-md bg-sky-500/10 border border-sky-500/20 text-sky-400 text-xs font-semibold">
                Autonomous Organic Visibility
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-white leading-snug">
                Programmatic SEO: Dominate Hundreds of High-Intent Buyer Keywords
              </h3>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                Rather than manually writing 5 blog posts a month, our programmatic SEO engine systematically maps your target markets across every city, service niche, and comparison query.
              </p>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                Each landing page is generated with unique localized content, structured schema markup, and dynamic conversion widgets that route directly to your AI Voice Agent.
              </p>

              <div className="grid grid-cols-2 gap-4 pt-2">
                <div className="p-4 rounded-xl bg-white/5 border border-white/5">
                  <div className="text-2xl font-bold text-white">500+</div>
                  <div className="text-xs text-slate-400 mt-1">Targeted Landing Pages</div>
                </div>
                <div className="p-4 rounded-xl bg-white/5 border border-white/5">
                  <div className="text-2xl font-bold text-emerald-400">99 / 100</div>
                  <div className="text-xs text-slate-400 mt-1">Core Web Vitals Score</div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 glass-panel rounded-2xl p-6 sm:p-8 border border-white/10 bg-[#0e1526]/90 shadow-2xl">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-4">
                Live Keyword Performance Matrix
              </h4>

              <div className="space-y-3">
                <div className="p-3 rounded-lg bg-[#070c17] border border-white/5 flex items-center justify-between text-xs">
                  <div>
                    <p className="font-semibold text-white">&quot;emergency dental implants Austin&quot;</p>
                    <p className="text-slate-500 text-[11px]">Auto-generated localized lander</p>
                  </div>
                  <span className="font-bold text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded border border-emerald-500/20">
                    Rank #1 (Google)
                  </span>
                </div>

                <div className="p-3 rounded-lg bg-[#070c17] border border-white/5 flex items-center justify-between text-xs">
                  <div>
                    <p className="font-semibold text-white">&quot;commercial hvac repair Dallas&quot;</p>
                    <p className="text-slate-500 text-[11px]">Programmatic city matrix</p>
                  </div>
                  <span className="font-bold text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded border border-emerald-500/20">
                    Rank #2 (Google)
                  </span>
                </div>

                <div className="p-3 rounded-lg bg-[#070c17] border border-white/5 flex items-center justify-between text-xs">
                  <div>
                    <p className="font-semibold text-white">&quot;best luxury real estate agent Miami Beach&quot;</p>
                    <p className="text-slate-500 text-[11px]">Dynamic buyer guide</p>
                  </div>
                  <span className="font-bold text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded border border-emerald-500/20">
                    Rank #1 (Google)
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'websites' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-block px-3 py-1 rounded-md bg-purple-500/10 border border-purple-500/20 text-purple-300 text-xs font-semibold">
                High-Performance Web Architecture
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-white leading-snug">
                Websites Built for Conversion, Speed &amp; Instant Frictionless Capture
              </h3>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                Most business websites load in 3 to 5 seconds, causing 53% of mobile ad visitors to bounce before ever seeing an offer.
              </p>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                Our websites are built on modern Next.js server components with sub-600ms load times, embedded voice agent call widgets, interactive calculators, and seamless multi-channel lead capture.
              </p>
              <div className="space-y-3 pt-2">
                <div className="flex items-center gap-3 text-sm text-slate-200">
                  <Check className="w-4 h-4 text-emerald-400" />
                  <span>Sub-second load times worldwide via Global Edge CDN</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-slate-200">
                  <Check className="w-4 h-4 text-emerald-400" />
                  <span>Dynamic lead qualification modals and instant phone dial triggers</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-slate-200">
                  <Check className="w-4 h-4 text-emerald-400" />
                  <span>Full ADA compliance, GDPR / CCPA cookie consent, and SOC2 readiness</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 glass-panel rounded-2xl p-6 sm:p-8 border border-white/10 bg-[#0e1526]/90 shadow-2xl space-y-4">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
                Speed &amp; Conversion Benchmark
              </h4>
              <div className="space-y-3">
                <div className="p-4 rounded-xl bg-white/5 border border-white/5 flex items-center justify-between">
                  <div>
                    <span className="text-xs text-slate-400">Google Lighthouse Score</span>
                    <p className="text-xl font-bold text-emerald-400">99 / 100 Performance</p>
                  </div>
                  <span className="text-xs bg-emerald-500/20 text-emerald-300 px-2 py-1 rounded">Grade A+</span>
                </div>
                <div className="p-4 rounded-xl bg-white/5 border border-white/5 flex items-center justify-between">
                  <div>
                    <span className="text-xs text-slate-400">First Contentful Paint (FCP)</span>
                    <p className="text-xl font-bold text-white">0.42 seconds</p>
                  </div>
                  <span className="text-xs bg-sky-500/20 text-sky-300 px-2 py-1 rounded">Ultra Fast</span>
                </div>
                <div className="p-4 rounded-xl bg-white/5 border border-white/5 flex items-center justify-between">
                  <div>
                    <span className="text-xs text-slate-400">Form to Call Latency</span>
                    <p className="text-xl font-bold text-indigo-400">&lt; 45 seconds</p>
                  </div>
                  <span className="text-xs bg-indigo-500/20 text-indigo-300 px-2 py-1 rounded">Instant</span>
                </div>
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
}

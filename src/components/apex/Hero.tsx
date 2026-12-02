'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, ShieldCheck, Zap, Database, PhoneCall, Code2, Globe } from 'lucide-react';
import { BRAND_INFO } from '@/data/apexData';
import { useDemoAccess } from '@/components/apex/DemoAccessProvider';

interface HeroProps {
  onOpenConsultationModal: () => void;
  onScrollToServices: () => void;
  onScrollToProcess: () => void;
}

export default function Hero({
  onOpenConsultationModal,
  onScrollToServices,
  onScrollToProcess,
}: HeroProps) {
  const { isUnlocked, openDemoModal } = useDemoAccess();
  return (
    <section className="relative pt-28 sm:pt-32 md:pt-36 pb-12 sm:pb-16 border-b border-[#232730] overflow-hidden bg-[#0D0F12]">
      {/* Enhanced High-Visibility Background Architectural Banner */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=2000&q=85"
          alt="Modern Architectural Engineering Headquarters"
          className="w-full h-full object-cover object-center opacity-45"
        />
        {/* Carefully calibrated gradient overlay for 100% WCAG AAA text legibility */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0D0F12] via-[#0D0F12]/85 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0D0F12] via-transparent to-[#0D0F12]/60" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Headline, Description & CTAs (7 cols) */}
          <div className="lg:col-span-7">
            {/* Tagline Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#14171D]/90 backdrop-blur-md border border-[#232730] text-xs font-medium text-[#9CA3AF] mb-6">
              <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse" />
              <span className="text-[#F3F4F6]">Digital Engineering &amp; Strategic Advisory</span>
            </div>

            {/* Primary Headline */}
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#F3F4F6] leading-[1.12]">
              Durable digital systems engineered for modern business.
            </h1>

            <p className="mt-6 text-base sm:text-lg text-[#D1D5DB] leading-relaxed max-w-2xl font-normal">
              We design, build, and deploy high-performance web platforms, 24/7 autonomous voice
              telephony, and unified CRM data pipelines that eliminate repetitive manual work and
              accelerate company growth.
            </p>

            {/* Action Buttons */}
            <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <button
                type="button"
                onClick={onOpenConsultationModal}
                className="btn-institutional-primary group cursor-pointer text-sm px-6 py-3.5 shadow-lg"
              >
                <span>Schedule a Technical Consultation</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </button>

              <Link
                href="/services"
                className="btn-institutional-secondary group cursor-pointer text-sm px-6 py-3.5 text-center"
              >
                <span>View All Services</span>
                <ArrowRight className="w-4 h-4 text-[#9CA3AF] group-hover:translate-x-0.5 transition-transform" />
              </Link>
            </div>

            {/* Trust highlights */}
            <div className="mt-8 flex flex-wrap items-center gap-6 text-xs text-[#9CA3AF]">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#10B981]" />
                <span>100% Client Code Ownership</span>
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#10B981]" />
                <span>SOC2 &amp; HIPAA Compliant</span>
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#10B981]" />
                <span>Zero Vendor Lock-In</span>
              </span>
            </div>
          </div>

          {/* Right Column: High-Impact Visual Showcase Banner Card (5 cols) */}
          <div className="lg:col-span-5">
            <div className="bg-[#14171D]/90 backdrop-blur-md border border-[#232730] rounded-lg overflow-hidden shadow-2xl">
              <div className="relative h-56 sm:h-64 w-full overflow-hidden bg-[#101318] flex items-center justify-center">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=80"
                  alt="Production Engineering Infrastructure"
                  className="w-full h-full object-cover opacity-40"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#14171D] via-[#14171D]/50 to-transparent" />
                
                {/* Official Corporate Logo Brand Centerpiece */}
                <div className="absolute inset-0 flex items-center justify-center p-6">
                  <div className="px-5 py-3 rounded-lg bg-[#0D0F12]/90 backdrop-blur-md border border-[#232730] shadow-2xl flex items-center">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="/logo.svg"
                      alt="Apex & Core Systems"
                      className="h-9 sm:h-11 w-auto object-contain"
                    />
                  </div>
                </div>

                <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                  <span className="px-2.5 py-1 rounded bg-[#0D0F12]/85 backdrop-blur-md border border-[#232730] text-[11px] font-semibold text-[#10B981] flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#10B981] animate-pulse" />
                    LIVE PRODUCTION PLATFORM
                  </span>
                  <span className="text-xs text-white/90 bg-[#0D0F12]/75 px-2 py-0.5 rounded font-mono">
                    TTFB &lt; 95ms
                  </span>
                </div>
              </div>

              <div className="p-6">
                <div className="flex items-center justify-between text-xs text-[#9CA3AF] pb-3 border-b border-[#232730]">
                  <span>DEPLOYED STACK</span>
                  <span className="text-[#F3F4F6] font-medium">Next.js 16 • Cloudflare Edge • Postgres</span>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-3">
                  <div className="p-3 bg-[#101318] border border-[#232730] rounded">
                    <div className="text-[11px] text-[#9CA3AF]">Voice Latency SLA</div>
                    <div className="text-lg font-bold text-[#34D399] mt-0.5">&lt;480 ms</div>
                  </div>
                  <div className="p-3 bg-[#101318] border border-[#232730] rounded">
                    <div className="text-[11px] text-[#9CA3AF]">Prototype Delivery</div>
                    <div className="text-lg font-bold text-[#F3F4F6] mt-0.5">72 Hours</div>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-[#1E232E] space-y-2.5 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-[#9CA3AF]">Root Repository Handover:</span>
                    <span className="text-[#3B82F6] font-medium">Included on Every Project</span>
                  </div>
                  {isUnlocked ? (
                    <a
                      href={`tel:${BRAND_INFO.phone}`}
                      className="flex items-center justify-between p-2.5 rounded-sm bg-[#10B981]/10 border border-[#10B981]/30 hover:bg-[#10B981]/20 transition-colors group"
                    >
                      <span className="flex items-center gap-2 text-[#10B981] font-semibold">
                        <PhoneCall className="w-3.5 h-3.5 shrink-0" />
                        <span>24/7 AI Receptionist Demo:</span>
                      </span>
                      <span className="text-white font-mono font-bold group-hover:text-[#10B981] transition-colors">
                        {BRAND_INFO.phoneDisplay}
                      </span>
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => openDemoModal('hero-showcase-card')}
                      className="w-full flex items-center justify-between p-2.5 rounded-sm bg-[#10B981]/10 border border-[#10B981]/30 hover:bg-[#10B981]/20 transition-colors group cursor-pointer"
                    >
                      <span className="flex items-center gap-2 text-[#10B981] font-semibold">
                        <PhoneCall className="w-3.5 h-3.5 shrink-0" />
                        <span>24/7 AI Receptionist Demo:</span>
                      </span>
                      <span className="text-white font-mono font-bold group-hover:text-[#10B981] transition-colors">
                        Unlock Number →
                      </span>
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 4 Core Metric Highlights */}
        <div className="mt-10 pt-8 border-t border-[#232730] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-5 bg-[#14171D]/90 border border-[#232730] rounded-sm">
            <div className="text-2xl font-bold text-[#F3F4F6]">72 Hours</div>
            <div className="text-sm font-semibold text-[#D1D5DB] mt-1.5">
              Rapid Staging Prototypes
            </div>
            <p className="text-xs text-[#9CA3AF] mt-2 leading-relaxed">
              Fast, testable prototypes deployed to client sandboxes within days, not quarters.
            </p>
          </div>

          <div className="p-5 bg-[#14171D]/90 border border-[#232730] rounded-sm">
            <div className="text-2xl font-bold text-[#34D399]">&lt;480 ms</div>
            <div className="text-sm font-semibold text-[#D1D5DB] mt-1.5">
              Sub-Second Voice Telephony
            </div>
            <p className="text-xs text-[#9CA3AF] mt-2 leading-relaxed">
              Ultra-responsive conversational phone agents handling triage and booking 24/7.
            </p>
          </div>

          <div className="p-5 bg-[#14171D]/90 border border-[#232730] rounded-sm">
            <div className="text-2xl font-bold text-[#F3F4F6]">100%</div>
            <div className="text-sm font-semibold text-[#D1D5DB] mt-1.5">
              Client Code Ownership
            </div>
            <p className="text-xs text-[#9CA3AF] mt-2 leading-relaxed">
              Full root access to GitHub repositories, cloud infrastructure, and data. Zero lock-in.
            </p>
          </div>

          <div className="p-5 bg-[#14171D]/90 border border-[#232730] rounded-sm">
            <div className="text-2xl font-bold text-[#60A5FA]">Enterprise</div>
            <div className="text-sm font-semibold text-[#D1D5DB] mt-1.5">
              SOC2 &amp; HIPAA Compliant
            </div>
            <p className="text-xs text-[#9CA3AF] mt-2 leading-relaxed">
              Rigorous data isolation, end-to-end encryption, and executed BAA agreements.
            </p>
          </div>
        </div>

        {/* Technology Ecosystem Bar */}
        <div className="mt-8 pt-6 border-t border-[#1E232E] flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="text-xs text-[#6B7280] font-medium tracking-wide uppercase">
            TECHNOLOGY ECOSYSTEM &amp; PLATFORMS
          </div>
          <div className="flex flex-wrap items-center gap-6 sm:gap-8 text-xs font-medium text-[#9CA3AF]">
            <span className="hover:text-white transition-colors">Next.js App Router</span>
            <span className="text-[#333945]">•</span>
            <span className="hover:text-white transition-colors">PostgreSQL</span>
            <span className="text-[#333945]">•</span>
            <span className="hover:text-white transition-colors">Salesforce &amp; HubSpot</span>
            <span className="text-[#333945]">•</span>
            <span className="hover:text-white transition-colors">Twilio Voice</span>
            <span className="text-[#333945]">•</span>
            <span className="hover:text-white transition-colors">Meta CAPI &amp; Google Ads</span>
            <span className="text-[#333945]">•</span>
            <span className="hover:text-white transition-colors">Amazon Web Services</span>
          </div>
        </div>
      </div>
    </section>
  );
}

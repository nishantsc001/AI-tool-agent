'use client';

import React from 'react';
import { PROCESS_STEPS, BRAND_INFO } from '@/data/apexData';
import { ArrowRight, Check, PhoneCall } from 'lucide-react';
import { useDemoAccess } from '@/components/apex/DemoAccessProvider';

interface DiagnosticProtocolProps {
  onOpenConsultationModal: () => void;
}

export default function DiagnosticProtocol({ onOpenConsultationModal }: DiagnosticProtocolProps) {
  const { isUnlocked, openDemoModal } = useDemoAccess();
  return (
    <section id="process" className="py-12 sm:py-16 md:py-20 border-b border-slate-200/80 bg-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Banner Section */}
        <div className="relative rounded-2xl overflow-hidden border border-slate-200/90 shadow-md mb-8 sm:mb-10 bg-white">
          <div className="relative h-52 sm:h-60 w-full overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1400&q=80"
              alt="Engineering Team Collaborating on Architecture"
              className="w-full h-full object-cover object-center opacity-50"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-white/95 via-white/88 to-sky-50/55" />
            <div className="absolute inset-0 p-6 sm:p-10 flex flex-col justify-end max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-xs font-semibold text-[#059669] mb-3 self-start">
                <span>Disciplined Engineering Execution</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#0F172A]">
                Our Engineering Process
              </h2>
              <p className="mt-2 text-sm sm:text-base text-[#475569] leading-relaxed">
                A transparent, step-by-step methodology from initial requirements definition to
                production deployment, testing, and full repository handover.
              </p>
            </div>
          </div>
        </div>

        {/* 4 Process Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {PROCESS_STEPS.map((step) => (
            <div
              key={step.number}
              className="bg-white/90 backdrop-blur-md border border-slate-200/90 p-6 rounded-2xl flex flex-col justify-between hover:border-blue-300 shadow-xs transition-all"
            >
              <div>
                <div className="flex items-center justify-between pb-3 border-b border-slate-200">
                  <span className="text-sm font-bold text-[#2563EB]">
                    STEP {step.number}
                  </span>
                  <span className="text-xs text-[#475569] px-2.5 py-0.5 bg-slate-100 border border-slate-200 rounded-full font-mono">
                    {step.timeframe}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-[#0F172A] mt-4">
                  {step.title}
                </h3>

                <p className="mt-2.5 text-xs text-[#475569] leading-relaxed">
                  {step.description}
                </p>

                <div className="mt-4 pt-3 border-t border-slate-100 space-y-2">
                  <div className="text-[11px] font-semibold text-[#64748B] uppercase tracking-wider">
                    Key Activities:
                  </div>
                  {step.activities.map((act, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs text-[#334155]">
                      <Check className="w-3.5 h-3.5 text-[#059669] shrink-0 mt-0.5" />
                      <span>{act}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 pt-3 border-t border-slate-100">
                <div className="text-[11px] text-[#64748B] uppercase">
                  Primary Deliverable:
                </div>
                <div className="text-xs font-semibold text-[#0F172A] mt-0.5">
                  {step.keyDeliverable}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Handover & Guarantee Callout */}
        <div className="mt-12 p-6 bg-white/90 backdrop-blur-md border border-slate-200 rounded-2xl shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <h4 className="text-base font-bold text-[#0F172A]">
              Complete Code Ownership &amp; Direct Engineer Access
            </h4>
            <p className="text-xs sm:text-sm text-[#475569] mt-1 max-w-2xl">
              You own 100% of the repository, documentation, and cloud infrastructure. Our team
              works as an extension of your company with direct Slack/Teams channels and weekly
              milestone check-ins.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            {isUnlocked ? (
              <a
                href={`tel:${BRAND_INFO.phone}`}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-emerald-50 border border-emerald-300 text-xs font-semibold text-[#059669] hover:bg-emerald-100 transition-colors"
              >
                <PhoneCall className="w-3.5 h-3.5 shrink-0" />
                <span>Test Live AI Line: {BRAND_INFO.phoneDisplay}</span>
              </a>
            ) : (
              <button
                type="button"
                onClick={() => openDemoModal('engineering-process-cta')}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-emerald-50 border border-emerald-300 text-xs font-semibold text-[#059669] hover:bg-emerald-100 transition-colors cursor-pointer"
              >
                <PhoneCall className="w-3.5 h-3.5 shrink-0" />
                <span>Test Live AI Line</span>
              </button>
            )}

            <button
              type="button"
              onClick={onOpenConsultationModal}
              className="btn-institutional-primary text-xs shrink-0 px-5 py-2.5 cursor-pointer"
            >
              <span>Plan Your Project</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

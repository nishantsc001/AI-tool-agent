'use client';

import React from 'react';
import { PROCESS_STEPS, BRAND_INFO } from '@/data/apexData';
import { ArrowRight, CheckCircle2, FileText, Check, PhoneCall } from 'lucide-react';
import { useDemoAccess } from '@/components/apex/DemoAccessProvider';

interface DiagnosticProtocolProps {
  onOpenConsultationModal: () => void;
}

export default function DiagnosticProtocol({ onOpenConsultationModal }: DiagnosticProtocolProps) {
  const { isUnlocked, openDemoModal } = useDemoAccess();
  return (
    <section id="process" className="py-12 sm:py-16 md:py-20 border-b border-[#232730] bg-[#0D0F12]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Banner Section with Real Engineering Collaboration Photo */}
        <div className="relative rounded-lg overflow-hidden border border-[#232730] mb-8 sm:mb-10">
          <div className="relative h-48 sm:h-60 w-full overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1400&q=80"
              alt="Engineering Team Collaborating on Architecture"
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0D0F12] via-[#0D0F12]/80 to-[#0D0F12]/40" />
            <div className="absolute inset-0 p-6 sm:p-10 flex flex-col justify-end max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-[#0D0F12]/80 backdrop-blur-md border border-[#232730] text-xs font-medium text-[#34D399] mb-3 self-start">
                <span>Disciplined Engineering Execution</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#F3F4F6]">
                Our Engineering Process
              </h2>
              <p className="mt-2 text-sm sm:text-base text-[#D1D5DB] leading-relaxed">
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
              className="bg-[#14171D] border border-[#232730] p-6 rounded-sm flex flex-col justify-between hover:border-[#384152] transition-colors"
            >
              <div>
                {/* Step Top Header */}
                <div className="flex items-center justify-between pb-3 border-b border-[#232730]">
                  <span className="text-sm font-bold text-[#3B82F6]">
                    STEP {step.number}
                  </span>
                  <span className="text-xs text-[#9CA3AF] px-2 py-0.5 bg-[#101318] border border-[#232730] rounded">
                    {step.timeframe}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-[#F3F4F6] mt-4">
                  {step.title}
                </h3>

                <p className="mt-2.5 text-xs text-[#9CA3AF] leading-relaxed">
                  {step.description}
                </p>

                {/* Key Activities List */}
                <div className="mt-4 pt-3 border-t border-[#1E232E] space-y-2">
                  <div className="text-[11px] font-semibold text-[#6B7280] uppercase tracking-wider">
                    Key Activities:
                  </div>
                  {step.activities.map((act, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs text-[#D1D5DB]">
                      <Check className="w-3.5 h-3.5 text-[#34D399] shrink-0 mt-0.5" />
                      <span>{act}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Deliverable Badge */}
              <div className="mt-6 pt-3 border-t border-[#1E232E]">
                <div className="text-[11px] text-[#6B7280] uppercase">
                  Primary Deliverable:
                </div>
                <div className="text-xs font-semibold text-[#F3F4F6] mt-0.5">
                  {step.keyDeliverable}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Handover & Guarantee Callout */}
        <div className="mt-12 p-6 bg-[#14171D] border border-[#232730] rounded-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <h4 className="text-base font-bold text-[#F3F4F6]">
              Complete Code Ownership &amp; Direct Engineer Access
            </h4>
            <p className="text-xs sm:text-sm text-[#9CA3AF] mt-1 max-w-2xl">
              You own 100% of the repository, documentation, and cloud infrastructure. Our team
              works as an extension of your company with direct Slack/Teams channels and weekly
              milestone check-ins.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            {isUnlocked ? (
              <a
                href={`tel:${BRAND_INFO.phone}`}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-sm bg-[#10B981]/10 border border-[#10B981]/35 text-xs font-semibold text-[#10B981] hover:bg-[#10B981]/20 hover:text-white transition-colors"
              >
                <PhoneCall className="w-3.5 h-3.5 shrink-0" />
                <span>Test Live AI Line: {BRAND_INFO.phoneDisplay}</span>
              </a>
            ) : (
              <button
                type="button"
                onClick={() => openDemoModal('engineering-process-cta')}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-sm bg-[#10B981]/10 border border-[#10B981]/35 text-xs font-semibold text-[#10B981] hover:bg-[#10B981]/20 hover:text-white transition-colors cursor-pointer"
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

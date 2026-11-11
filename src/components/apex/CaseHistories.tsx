'use client';

import React from 'react';
import { CASE_STUDIES } from '@/data/apexData';
import { ArrowRight, CheckCircle2, Building, ShieldCheck } from 'lucide-react';

interface CaseHistoriesProps {
  onOpenConsultationModal: () => void;
}

export default function CaseHistories({ onOpenConsultationModal }: CaseHistoriesProps) {
  return (
    <section id="case-studies" className="py-20 md:py-28 border-b border-[#232730] bg-[#0D0F12]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl pb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#14171D] border border-[#232730] text-xs font-medium text-[#10B981] mb-3">
            <span>Verified Client Engagements</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-[#F3F4F6]">
            Real-world systems delivering measurable business outcomes.
          </h2>
          <p className="mt-3 text-base text-[#9CA3AF] leading-relaxed">
            Here is how we solved critical operational bottlenecks for healthcare practices, commercial
            solar developers, and institutional asset managers.
          </p>
        </div>

        {/* Case Studies Cards */}
        <div className="space-y-10">
          {CASE_STUDIES.map((study) => (
            <div
              key={study.id}
              className="bg-[#14171D] border border-[#232730] rounded-sm overflow-hidden flex flex-col lg:flex-row"
            >
              {/* Left Photo Column */}
              <div className="lg:w-2/5 relative min-h-[260px] lg:min-h-full bg-[#101318]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={study.imageUrl}
                  alt={study.imageAlt}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-[#14171D] via-[#14171D]/40 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 p-3 bg-[#0D0F12]/85 backdrop-blur-md border border-[#232730] rounded text-xs text-[#F3F4F6]">
                  <div className="font-semibold text-sm">{study.client}</div>
                  <div className="text-[#9CA3AF] text-[11px] mt-0.5">{study.scale}</div>
                </div>
              </div>

              {/* Right Content Column */}
              <div className="lg:w-3/5 p-6 sm:p-8 flex flex-col justify-between">
                <div>
                  <div className="text-xs font-semibold text-[#3B82F6] uppercase tracking-wider">
                    {study.industry}
                  </div>

                  <h3 className="text-xl sm:text-2xl font-bold text-[#F3F4F6] mt-1.5">
                    {study.client}
                  </h3>

                  {/* Challenge & Solution Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-5">
                    <div className="p-3.5 bg-[#101318] border border-[#232730] rounded">
                      <div className="text-xs font-semibold text-[#EF4444] uppercase mb-1">
                        Operational Challenge
                      </div>
                      <p className="text-xs text-[#9CA3AF] leading-relaxed">
                        {study.challenge}
                      </p>
                    </div>

                    <div className="p-3.5 bg-[#101318] border border-[#232730] rounded">
                      <div className="text-xs font-semibold text-[#34D399] uppercase mb-1">
                        Engineered Solution
                      </div>
                      <p className="text-xs text-[#9CA3AF] leading-relaxed">
                        {study.solution}
                      </p>
                    </div>
                  </div>

                  {/* Verified Results Metrics */}
                  <div className="mt-5 pt-4 border-t border-[#1E232E]">
                    <div className="text-xs font-semibold text-[#6B7280] uppercase tracking-wider mb-3">
                      Measured Impact:
                    </div>
                    <div className="grid grid-cols-3 gap-3">
                      {study.results.map((res, idx) => (
                        <div key={idx} className="p-3 bg-[#101318] border border-[#232730] rounded text-center">
                          <div className="text-base sm:text-lg font-bold text-[#34D399]">
                            {res.value}
                          </div>
                          <div className="text-[11px] text-[#9CA3AF] mt-0.5 leading-snug">
                            {res.label}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Quote */}
                  <div className="mt-5 p-4 bg-[#101318]/60 border-l-2 border-[#3B82F6] text-xs text-[#D1D5DB] italic">
                    &quot;{study.testimonial.quote}&quot;
                    <div className="mt-2 text-[11px] font-semibold text-[#F3F4F6] not-italic">
                      — {study.testimonial.author}, {study.testimonial.title}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

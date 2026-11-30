'use client';

import React from 'react';
import { ShieldCheck, Code, Clock, UserCheck, CheckCircle2 } from 'lucide-react';

export default function PartnershipApproachSection() {
  const pillars = [
    {
      title: 'Direct Architect Access',
      description: 'You work directly with the senior software engineers and systems architects building your software, not junior account managers.',
      icon: <UserCheck className="w-5 h-5 text-sky-400" />,
    },
    {
      title: '100% Root Code Ownership',
      description: 'Upon milestone completion, full source code repositories and cloud infrastructure ownership transfer completely to you. Zero royalties.',
      icon: <Code className="w-5 h-5 text-emerald-400" />,
    },
    {
      title: 'Performance-Guaranteed SLAs',
      description: 'We test voice response times, load capacities, and database sync speeds against strict numerical thresholds before cutover.',
      icon: <Clock className="w-5 h-5 text-indigo-400" />,
    },
    {
      title: 'SOC2 & HIPAA Security Hygiene',
      description: 'Enterprise data safety with encrypted transit, minimal persistence, and clean BAA compliance standards for clinical clients.',
      icon: <ShieldCheck className="w-5 h-5 text-amber-400" />,
    },
  ];

  return (
    <section className="py-20 md:py-28 bg-[#0B0F17] border-t border-white/5 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-14">
          <div className="text-xs font-mono font-semibold uppercase tracking-wider text-slate-400 mb-2">
            07 / Trust &amp; Standards
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Our Approach to Client Partnerships
          </h2>
          <p className="mt-3 text-base sm:text-lg text-slate-400">
            Transparent engineering, fixed deliverables, and uncompromising technical integrity.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {pillars.map((pillar) => (
            <div
              key={pillar.title}
              className="p-6 rounded-xl bg-white/[0.02] border border-white/5 hover:border-white/10 transition-colors"
            >
              <div className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center mb-4">
                {pillar.icon}
              </div>
              <h3 className="text-base font-semibold text-white">
                {pillar.title}
              </h3>
              <p className="mt-2 text-xs text-slate-400 leading-relaxed font-normal">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-12 p-6 rounded-xl bg-white/[0.01] border border-white/5 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>30-Day Post-Launch Warranty Included with Every Project</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0" />
            <span>Comprehensive Runbook &amp; Team Training Handover</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-indigo-400 shrink-0" />
            <span>Fixed SOW Milestones &amp; Acceptance Criteria</span>
          </div>
        </div>
      </div>
    </section>
  );
}

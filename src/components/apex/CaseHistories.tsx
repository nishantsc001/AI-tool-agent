'use client';

import React from 'react';
import Link from 'next/link';
import { CASE_STUDIES } from '@/data/apexData';
import { ArrowRight, ArrowUpRight, CheckCircle2, Building, ShieldCheck, Bot, Sparkles, Cpu, Zap, Film } from 'lucide-react';

interface CaseHistoriesProps {
  onOpenConsultationModal: () => void;
}

export default function CaseHistories({ onOpenConsultationModal }: CaseHistoriesProps) {
  return (
    <section id="case-studies" className="py-12 sm:py-16 md:py-20 border-b border-[#232730] bg-[#0D0F12]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl pb-8 sm:pb-10">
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
        <div className="space-y-6 sm:space-y-8">
          {CASE_STUDIES.map((study) => (
            <div
              key={study.id}
              className="bg-[#14171D] border border-[#232730] rounded-sm overflow-hidden flex flex-col lg:flex-row hover:border-[#384152] transition-colors"
            >
              {/* Left Photo Column */}
              <div className="lg:w-2/5 relative min-h-[240px] lg:min-h-full bg-[#101318]">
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
              <div className="lg:w-3/5 p-5 sm:p-7 flex flex-col justify-between">
                <div>
                  <div className="text-xs font-semibold text-[#3B82F6] uppercase tracking-wider">
                    {study.industry}
                  </div>

                  <h3 className="text-xl sm:text-2xl font-bold text-[#F3F4F6] mt-1.5">
                    {study.client}
                  </h3>

                  {/* Challenge & Solution Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mt-4">
                    <div className="p-3 bg-[#101318] border border-[#232730] rounded">
                      <div className="text-xs font-semibold text-[#EF4444] uppercase mb-1">
                        Operational Challenge
                      </div>
                      <p className="text-xs text-[#9CA3AF] leading-relaxed">
                        {study.challenge}
                      </p>
                    </div>

                    <div className="p-3 bg-[#101318] border border-[#232730] rounded">
                      <div className="text-xs font-semibold text-[#34D399] uppercase mb-1">
                        Engineered Solution
                      </div>
                      <p className="text-xs text-[#9CA3AF] leading-relaxed">
                        {study.solution}
                      </p>
                    </div>
                  </div>

                  {/* Verified Results Metrics */}
                  <div className="mt-4 pt-3.5 border-t border-[#1E232E]">
                    <div className="text-xs font-semibold text-[#6B7280] uppercase tracking-wider mb-2.5">
                      Measured Impact:
                    </div>
                    <div className="grid grid-cols-3 gap-2.5">
                      {study.results.map((res, idx) => (
                        <div key={idx} className="p-2.5 bg-[#101318] border border-[#232730] rounded text-center">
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
                  <div className="mt-4 p-3.5 bg-[#101318]/60 border-l-2 border-[#3B82F6] text-xs text-[#D1D5DB] italic">
                    &quot;{study.testimonial.quote}&quot;
                    <div className="mt-1.5 text-[11px] font-semibold text-[#F3F4F6] not-italic">
                      — {study.testimonial.author}, {study.testimonial.title}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Featured Projects & In-House Autonomous Platforms */}
        <div className="mt-12 pt-10 border-t border-[#232730]">
          <div className="max-w-3xl mb-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#14171D] border border-[#232730] text-xs font-medium text-[#38BDF8] mb-2">
              <Sparkles className="w-3.5 h-3.5 text-[#38BDF8]" />
              <span>Special Projects &amp; Autonomous Tools</span>
            </div>
            <h3 className="text-xl sm:text-3xl font-bold tracking-tight text-[#F3F4F6]">
              Proprietary Tools &amp; Production Platforms
            </h3>
            <p className="mt-2 text-xs sm:text-sm text-[#9CA3AF] leading-relaxed">
              Explore specialized autonomous engines designed and deployed in-house to automate
              multi-agent operations, ticket triage, and programmatic vertical media.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Project Card 1: Task Bots OS */}
            <div className="bg-[#14171D] border border-[#232730] hover:border-[#10B981]/50 rounded-sm overflow-hidden flex flex-col justify-between transition-all group">
              <div>
                <div className="relative h-44 sm:h-52 w-full overflow-hidden bg-[#101318]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80"
                    alt="Task Bots OS Orchestration Console"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#14171D] via-[#14171D]/50 to-transparent" />
                  
                  <div className="absolute top-3.5 left-3.5 inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#0D0F12]/85 backdrop-blur-md border border-emerald-500/30 text-xs font-mono font-medium text-[#34D399]">
                    <Bot className="w-3.5 h-3.5 text-[#10B981]" />
                    <span>AUTONOMOUS AGENTS OS</span>
                  </div>

                  <div className="absolute bottom-3 left-3.5 right-3.5 flex items-center justify-between text-xs">
                    <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-mono text-[10px] border border-emerald-500/30">
                      LIVE SYSTEM
                    </span>
                    <span className="text-[#9CA3AF] text-[11px] font-mono">v2.4 Production</span>
                  </div>
                </div>

                <div className="p-5 sm:p-6">
                  <h4 className="text-lg sm:text-xl font-bold text-[#F3F4F6] group-hover:text-[#34D399] transition-colors">
                    Task Bots OS &amp; Ticket Agents Pipeline
                  </h4>
                  <p className="mt-2 text-xs text-[#9CA3AF] leading-relaxed">
                    Multi-agent autonomous execution framework dispatching specialized task bots for
                    real-time ticket triage, proxy LLM payload execution, and zero-touch system sync.
                  </p>

                  <div className="grid grid-cols-3 gap-2 mt-4 pt-3 border-t border-[#1E232E]">
                    <div className="p-2 bg-[#101318] border border-[#232730] rounded text-center">
                      <div className="text-sm font-bold text-[#34D399]">99.4%</div>
                      <div className="text-[10px] text-[#9CA3AF] mt-0.5">Triage Accuracy</div>
                    </div>
                    <div className="p-2 bg-[#101318] border border-[#232730] rounded text-center">
                      <div className="text-sm font-bold text-[#F3F4F6]">&lt;1.2s</div>
                      <div className="text-[10px] text-[#9CA3AF] mt-0.5">Execution Latency</div>
                    </div>
                    <div className="p-2 bg-[#101318] border border-[#232730] rounded text-center">
                      <div className="text-sm font-bold text-[#60A5FA]">24/7</div>
                      <div className="text-[10px] text-[#9CA3AF] mt-0.5">Autonomous Triage</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-5 sm:p-6 pt-0">
                <Link
                  href="/task-agents"
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-[2px] bg-[#10B981]/15 hover:bg-[#10B981] text-emerald-300 hover:text-[#0D0F12] border border-emerald-500/30 hover:border-[#10B981] text-xs font-semibold transition-all duration-200"
                >
                  <span>Launch Task Bots OS</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            {/* Project Card 2: AI Shorts Studio */}
            <div className="bg-[#14171D] border border-[#232730] hover:border-[#38BDF8]/50 rounded-sm overflow-hidden flex flex-col justify-between transition-all group">
              <div>
                <div className="relative h-44 sm:h-52 w-full overflow-hidden bg-[#101318]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=800&q=80"
                    alt="AI Shorts Studio Video Pipeline"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#14171D] via-[#14171D]/50 to-transparent" />
                  
                  <div className="absolute top-3.5 left-3.5 inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#0D0F12]/85 backdrop-blur-md border border-blue-500/30 text-xs font-mono font-medium text-[#38BDF8]">
                    <Film className="w-3.5 h-3.5 text-[#38BDF8]" />
                    <span>PROGRAMMATIC VIDEO ENGINE</span>
                  </div>

                  <div className="absolute bottom-3 left-3.5 right-3.5 flex items-center justify-between text-xs">
                    <span className="px-2 py-0.5 rounded bg-blue-500/20 text-blue-300 font-mono text-[10px] border border-blue-500/30">
                      STUDIO ENGINE
                    </span>
                    <span className="text-[#9CA3AF] text-[11px] font-mono">v3.1 Engine</span>
                  </div>
                </div>

                <div className="p-5 sm:p-6">
                  <h4 className="text-lg sm:text-xl font-bold text-[#F3F4F6] group-hover:text-[#38BDF8] transition-colors">
                    AI Shorts Studio &amp; Video Pipeline
                  </h4>
                  <p className="mt-2 text-xs text-[#9CA3AF] leading-relaxed">
                    Automated short-form video generation engine. Imports YouTube clips, generates viral
                    hooks, slices transcripts, and composites 9:16 vertical video with kinetic subtitles.
                  </p>

                  <div className="grid grid-cols-3 gap-2 mt-4 pt-3 border-t border-[#1E232E]">
                    <div className="p-2 bg-[#101318] border border-[#232730] rounded text-center">
                      <div className="text-sm font-bold text-[#38BDF8]">10x</div>
                      <div className="text-[10px] text-[#9CA3AF] mt-0.5">Faster Output</div>
                    </div>
                    <div className="p-2 bg-[#101318] border border-[#232730] rounded text-center">
                      <div className="text-sm font-bold text-[#F3F4F6]">&lt;45s</div>
                      <div className="text-[10px] text-[#9CA3AF] mt-0.5">Generation Time</div>
                    </div>
                    <div className="p-2 bg-[#101318] border border-[#232730] rounded text-center">
                      <div className="text-sm font-bold text-[#A78BFA]">9:16</div>
                      <div className="text-[10px] text-[#9CA3AF] mt-0.5">Kinetic Subtitles</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-5 sm:p-6 pt-0">
                <Link
                  href="/shorts-studio"
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-[2px] bg-[#0284C7]/15 hover:bg-[#0284C7] text-cyan-300 hover:text-white border border-[#38BDF8]/30 hover:border-[#38BDF8] text-xs font-semibold transition-all duration-200"
                >
                  <span>Launch AI Shorts Studio</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

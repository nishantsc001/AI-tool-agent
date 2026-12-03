'use client';

import React from 'react';
import Link from 'next/link';
import { CASE_STUDIES } from '@/data/apexData';
import {
  ArrowRight,
  CheckCircle2,
  Sparkles,
  Zap,
  Phone,
  FileText,
  Headphones,
  LineChart,
  Globe,
  ExternalLink,
  Sliders,
  Activity,
} from 'lucide-react';

interface CaseHistoriesProps {
  onOpenConsultationModal: () => void;
}

export default function CaseHistories({ onOpenConsultationModal }: CaseHistoriesProps) {
  return (
    <section id="case-studies" className="py-12 sm:py-16 md:py-20 border-b border-slate-200/80 bg-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl pb-8 sm:pb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-xs font-semibold text-[#059669] mb-3">
            <span>Verified Client Engagements</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-[#0F172A]">
            Real-world systems delivering measurable business outcomes.
          </h2>
          <p className="mt-3 text-base text-[#475569] leading-relaxed">
            Here is how we solved critical operational bottlenecks for healthcare practices, commercial
            solar developers, and institutional asset managers.
          </p>
        </div>

        {/* Case Studies Cards */}
        <div className="space-y-6 sm:space-y-8">
          {CASE_STUDIES.map((study) => (
            <div
              key={study.id}
              className="bg-white/90 backdrop-blur-md border border-slate-200/90 rounded-2xl overflow-hidden flex flex-col lg:flex-row hover:border-blue-300 shadow-[0_8px_28px_-6px_rgba(15,23,42,0.06)] transition-all"
            >
              {/* Left Photo Column */}
              <div className="lg:w-2/5 relative min-h-[240px] lg:min-h-full bg-slate-100">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={study.imageUrl}
                  alt={study.imageAlt}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-white/95 via-white/30 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 p-3.5 bg-white/92 backdrop-blur-md border border-slate-200 rounded-xl text-xs text-[#0F172A] shadow-sm">
                  <div className="font-bold text-sm">{study.client}</div>
                  <div className="text-[#475569] text-[11px] mt-0.5">{study.scale}</div>
                </div>
              </div>

              {/* Right Content Column */}
              <div className="lg:w-3/5 p-5 sm:p-7 flex flex-col justify-between">
                <div>
                  <div className="text-xs font-semibold text-[#2563EB] uppercase tracking-wider">
                    {study.industry}
                  </div>

                  <h3 className="text-xl sm:text-2xl font-bold text-[#0F172A] mt-1.5">
                    {study.client}
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mt-4">
                    <div className="p-3.5 bg-rose-50/70 border border-rose-200 rounded-xl">
                      <div className="text-xs font-bold text-rose-700 uppercase mb-1">
                        Operational Challenge
                      </div>
                      <p className="text-xs text-[#475569] leading-relaxed">
                        {study.challenge}
                      </p>
                    </div>

                    <div className="p-3.5 bg-emerald-50/70 border border-emerald-200 rounded-xl">
                      <div className="text-xs font-bold text-[#059669] uppercase mb-1">
                        Engineered Solution
                      </div>
                      <p className="text-xs text-[#475569] leading-relaxed">
                        {study.solution}
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 pt-3.5 border-t border-slate-200">
                    <div className="text-xs font-semibold text-[#64748B] uppercase tracking-wider mb-2.5">
                      Measured Impact:
                    </div>
                    <div className="grid grid-cols-3 gap-2.5">
                      {study.results.map((res, idx) => (
                        <div key={idx} className="p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-center">
                          <div className="text-base sm:text-lg font-bold text-[#059669]">
                            {res.value}
                          </div>
                          <div className="text-[11px] text-[#475569] mt-0.5 leading-snug">
                            {res.label}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-4 p-3.5 bg-blue-50/60 border-l-2 border-[#2563EB] rounded-r-lg text-xs text-[#334155] italic">
                    &quot;{study.testimonial.quote}&quot;
                    <div className="mt-1.5 text-[11px] font-semibold text-[#0F172A] not-italic">
                      — {study.testimonial.author}, {study.testimonial.title}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* AI Lab Solutions Section */}
        <div id="ai-lab-solutions" className="mt-16 pt-12 border-t border-slate-200">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-50 border border-sky-200 text-xs font-mono font-semibold text-[#0284C7] mb-3">
                <Sparkles className="w-3.5 h-3.5 text-[#0284C7]" />
                <span>APEX AI SOLUTIONS LAB · 6 AUTONOMOUS ENGINES</span>
              </div>
              <h3 className="text-2xl sm:text-4xl font-bold tracking-tight text-[#0F172A]">
                AI Lab Solutions &amp; Autonomous Engines
              </h3>
              <p className="mt-2 text-sm text-[#475569] leading-relaxed">
                Working, autonomous AI software solving actual business bottlenecks. Explore our 6 flagship
                production engines engineered for enterprise reliability, zero data leakage, and high conversion.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/lab"
                className="btn-institutional-primary text-xs px-4 py-2.5 font-bold flex items-center gap-2"
              >
                <span>Explore Full Lab</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                href="/lab/audit"
                className="btn-institutional-secondary text-xs px-4 py-2.5 font-mono flex items-center gap-2 border-emerald-300 text-[#059669]"
              >
                <Activity className="w-3.5 h-3.5 text-[#059669]" />
                <span>Launch Live Audit Agent</span>
              </Link>
            </div>
          </div>

          {/* 6 AI Solutions Lab Engines Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Engine 1 */}
            <div className="bg-white/90 backdrop-blur-md border border-emerald-300 hover:border-emerald-400 rounded-2xl p-6 flex flex-col justify-between transition-all group shadow-sm">
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div className="p-2.5 rounded-lg bg-emerald-50 border border-emerald-200 text-[#059669]">
                    <Globe className="w-5 h-5" />
                  </div>
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase bg-emerald-100 text-emerald-800">
                    Live Production MVP
                  </span>
                </div>

                <div className="text-[11px] font-mono text-[#64748B] uppercase tracking-wider mb-1">Engine 01 · Diagnostic Ops</div>
                <h4 className="text-lg font-bold text-[#0F172A] group-hover:text-[#059669] transition-colors">
                  AI Business Audit Agent
                </h4>
                <p className="mt-2 text-xs text-[#475569] leading-relaxed">
                  Real-time public web scanner discovering conversion leakages, SEO issues, security risks, and automation opportunities.
                </p>

                <div className="mt-4 pt-3 border-t border-slate-100 space-y-2 text-xs">
                  <div className="text-[11px] font-mono text-[#64748B] font-semibold uppercase">Key Tools &amp; Features:</div>
                  <div className="flex items-start gap-1.5 text-[#334155]">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#059669] shrink-0 mt-0.5" />
                    <span>Real-time public DOM &amp; header crawler with SSRF defense</span>
                  </div>
                  <div className="flex items-start gap-1.5 text-[#334155]">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#059669] shrink-0 mt-0.5" />
                    <span>100-point transparent 5-pillar scoring algorithm</span>
                  </div>
                  <div className="flex items-start gap-1.5 text-[#334155]">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#059669] shrink-0 mt-0.5" />
                    <span>Verified DOM findings separated from AI hypotheses</span>
                  </div>
                  <div className="flex items-start gap-1.5 text-[#334155]">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#059669] shrink-0 mt-0.5" />
                    <span>Downloadable PDF diagnostic report &amp; 14-day roadmap</span>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center gap-2">
                <Link
                  href="/lab/audit"
                  className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-[#059669] text-white text-xs font-bold hover:bg-[#047857] transition-colors"
                >
                  <span>Launch Live Scanner</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <Link
                  href="/lab/audit/report/demo-dental"
                  className="px-3 py-2 rounded-lg bg-slate-100 border border-slate-200 hover:bg-slate-200 text-xs font-mono text-[#334155] transition-colors"
                >
                  Demo
                </Link>
              </div>
            </div>

            {/* Engine 2 */}
            <div className="bg-white/90 backdrop-blur-md border border-slate-200 hover:border-blue-300 rounded-2xl p-6 flex flex-col justify-between transition-all group shadow-xs">
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div className="p-2.5 rounded-lg bg-blue-50 border border-blue-200 text-[#2563EB]">
                    <Phone className="w-5 h-5" />
                  </div>
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase bg-blue-100 text-blue-800">
                    &lt;500ms Telephony
                  </span>
                </div>

                <div className="text-[11px] font-mono text-[#64748B] uppercase tracking-wider mb-1">Engine 02 · Voice Telecom</div>
                <h4 className="text-lg font-bold text-[#0F172A] group-hover:text-[#2563EB] transition-colors">
                  AI Receptionist &amp; Voice Agent
                </h4>
                <p className="mt-2 text-xs text-[#475569] leading-relaxed">
                  Autonomous conversational voice agent answering patient calls, scheduling calendar appointments, and escalating emergencies.
                </p>

                <div className="mt-4 pt-3 border-t border-slate-100 space-y-2 text-xs">
                  <div className="text-[11px] font-mono text-[#64748B] font-semibold uppercase">Key Tools &amp; Features:</div>
                  <div className="flex items-start gap-1.5 text-[#334155]">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#2563EB] shrink-0 mt-0.5" />
                    <span>Sub-500ms voice latency with dual-channel interruptibility</span>
                  </div>
                  <div className="flex items-start gap-1.5 text-[#334155]">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#2563EB] shrink-0 mt-0.5" />
                    <span>After-hours patient intake and bilingual dialogue</span>
                  </div>
                  <div className="flex items-start gap-1.5 text-[#334155]">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#2563EB] shrink-0 mt-0.5" />
                    <span>Direct calendar sync (Google Cal, Cal.com, EHR/EMR)</span>
                  </div>
                  <div className="flex items-start gap-1.5 text-[#334155]">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#2563EB] shrink-0 mt-0.5" />
                    <span>Warm live-transfer emergency triage protocols</span>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100">
                <Link
                  href="/ai-receptionist"
                  className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-blue-50 hover:bg-blue-100 border border-blue-200 text-xs font-semibold text-[#2563EB] transition-colors"
                >
                  <span>Explore Voice Receptionist</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            {/* Engine 3 */}
            <div className="bg-white/90 backdrop-blur-md border border-slate-200 hover:border-violet-300 rounded-2xl p-6 flex flex-col justify-between transition-all group shadow-xs">
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div className="p-2.5 rounded-lg bg-violet-50 border border-violet-200 text-[#7C3AED]">
                    <Zap className="w-5 h-5" />
                  </div>
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase bg-violet-100 text-violet-800">
                    &lt;30s Speed-to-Lead
                  </span>
                </div>

                <div className="text-[11px] font-mono text-[#64748B] uppercase tracking-wider mb-1">Engine 03 · Pipeline Growth</div>
                <h4 className="text-lg font-bold text-[#0F172A] group-hover:text-[#7C3AED] transition-colors">
                  AI Lead Conversion Engine
                </h4>
                <p className="mt-2 text-xs text-[#475569] leading-relaxed">
                  Automated speed-to-lead engine engaging inbound prospects via WhatsApp and SMS within 30 seconds of ad form submission.
                </p>

                <div className="mt-4 pt-3 border-t border-slate-100 space-y-2 text-xs">
                  <div className="text-[11px] font-mono text-[#64748B] font-semibold uppercase">Key Tools &amp; Features:</div>
                  <div className="flex items-start gap-1.5 text-[#334155]">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#7C3AED] shrink-0 mt-0.5" />
                    <span>Sub-30-second multi-channel touchpoint dispatch</span>
                  </div>
                  <div className="flex items-start gap-1.5 text-[#334155]">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#7C3AED] shrink-0 mt-0.5" />
                    <span>WhatsApp Business API, SMS, and email outreach</span>
                  </div>
                  <div className="flex items-start gap-1.5 text-[#334155]">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#7C3AED] shrink-0 mt-0.5" />
                    <span>Automated qualification, BANT scoring &amp; booking</span>
                  </div>
                  <div className="flex items-start gap-1.5 text-[#334155]">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#7C3AED] shrink-0 mt-0.5" />
                    <span>Two-way synchronization to HubSpot &amp; Salesforce</span>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100">
                <Link
                  href="/lab"
                  className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-violet-50 hover:bg-violet-100 border border-violet-200 text-xs font-semibold text-[#7C3AED] transition-colors"
                >
                  <span>Explore Conversion Engine</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            {/* Engine 4 */}
            <div className="bg-white/90 backdrop-blur-md border border-slate-200 hover:border-amber-300 rounded-2xl p-6 flex flex-col justify-between transition-all group shadow-xs">
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div className="p-2.5 rounded-lg bg-amber-50 border border-amber-200 text-[#D97706]">
                    <FileText className="w-5 h-5" />
                  </div>
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase bg-amber-100 text-amber-800">
                    Multimodal OCR
                  </span>
                </div>

                <div className="text-[11px] font-mono text-[#64748B] uppercase tracking-wider mb-1">Engine 04 · Data Ingestion</div>
                <h4 className="text-lg font-bold text-[#0F172A] group-hover:text-[#D97706] transition-colors">
                  AI Document Processing Agent
                </h4>
                <p className="mt-2 text-xs text-[#475569] leading-relaxed">
                  Enterprise document intelligence extracting structured schemas from complex commercial solar specs, invoices, and contracts.
                </p>

                <div className="mt-4 pt-3 border-t border-slate-100 space-y-2 text-xs">
                  <div className="text-[11px] font-mono text-[#64748B] font-semibold uppercase">Key Tools &amp; Features:</div>
                  <div className="flex items-start gap-1.5 text-[#334155]">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#D97706] shrink-0 mt-0.5" />
                    <span>Multimodal computer-vision document parsing</span>
                  </div>
                  <div className="flex items-start gap-1.5 text-[#334155]">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#D97706] shrink-0 mt-0.5" />
                    <span>Strict schema validation with Zod and confidence scores</span>
                  </div>
                  <div className="flex items-start gap-1.5 text-[#334155]">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#D97706] shrink-0 mt-0.5" />
                    <span>Regulatory compliance checking &amp; duplicate detection</span>
                  </div>
                  <div className="flex items-start gap-1.5 text-[#334155]">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#D97706] shrink-0 mt-0.5" />
                    <span>Human-in-the-loop review queue for low-confidence fields</span>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100">
                <Link
                  href="/lab"
                  className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-amber-50 hover:bg-amber-100 border border-amber-200 text-xs font-semibold text-[#D97706] transition-colors"
                >
                  <span>Explore Document Agent</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            {/* Engine 5 */}
            <div className="bg-white/90 backdrop-blur-md border border-slate-200 hover:border-indigo-300 rounded-2xl p-6 flex flex-col justify-between transition-all group shadow-xs">
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div className="p-2.5 rounded-lg bg-indigo-50 border border-indigo-200 text-indigo-600">
                    <Headphones className="w-5 h-5" />
                  </div>
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase bg-indigo-100 text-indigo-800">
                    Zero-Hallucination
                  </span>
                </div>

                <div className="text-[11px] font-mono text-[#64748B] uppercase tracking-wider mb-1">Engine 05 · Support OS</div>
                <h4 className="text-lg font-bold text-[#0F172A] group-hover:text-indigo-600 transition-colors">
                  AI Customer Support OS
                </h4>
                <p className="mt-2 text-xs text-[#475569] leading-relaxed">
                  Knowledge-grounded support infrastructure resolving tier-1 and tier-2 tickets autonomously with citation verification.
                </p>

                <div className="mt-4 pt-3 border-t border-slate-100 space-y-2 text-xs">
                  <div className="text-[11px] font-mono text-[#64748B] font-semibold uppercase">Key Tools &amp; Features:</div>
                  <div className="flex items-start gap-1.5 text-[#334155]">
                    <CheckCircle2 className="w-3.5 h-3.5 text-indigo-600 shrink-0 mt-0.5" />
                    <span>Tier-1 &amp; Tier-2 autonomous triage and resolution</span>
                  </div>
                  <div className="flex items-start gap-1.5 text-[#334155]">
                    <CheckCircle2 className="w-3.5 h-3.5 text-indigo-600 shrink-0 mt-0.5" />
                    <span>Semantic RAG search over private company knowledge</span>
                  </div>
                  <div className="flex items-start gap-1.5 text-[#334155]">
                    <CheckCircle2 className="w-3.5 h-3.5 text-indigo-600 shrink-0 mt-0.5" />
                    <span>Zero-hallucination guardrails with explicit citations</span>
                  </div>
                  <div className="flex items-start gap-1.5 text-[#334155]">
                    <CheckCircle2 className="w-3.5 h-3.5 text-indigo-600 shrink-0 mt-0.5" />
                    <span>Automated ticket escalation to human tier when needed</span>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100">
                <Link
                  href="/lab"
                  className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-indigo-50 hover:bg-indigo-100 border border-indigo-200 text-xs font-semibold text-indigo-600 transition-colors"
                >
                  <span>Explore Support OS</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            {/* Engine 6 */}
            <div className="bg-white/90 backdrop-blur-md border border-slate-200 hover:border-cyan-300 rounded-2xl p-6 flex flex-col justify-between transition-all group shadow-xs">
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div className="p-2.5 rounded-lg bg-cyan-50 border border-cyan-200 text-cyan-700">
                    <LineChart className="w-5 h-5" />
                  </div>
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase bg-cyan-100 text-cyan-800">
                    Meta CAPI &amp; Ads
                  </span>
                </div>

                <div className="text-[11px] font-mono text-[#64748B] uppercase tracking-wider mb-1">Engine 06 · Revenue Intelligence</div>
                <h4 className="text-lg font-bold text-[#0F172A] group-hover:text-cyan-700 transition-colors">
                  AI Revenue Intelligence Agent
                </h4>
                <p className="mt-2 text-xs text-[#475569] leading-relaxed">
                  First-party server-side attribution engine linking paid advertising spend to bottom-line CRM closed deals.
                </p>

                <div className="mt-4 pt-3 border-t border-slate-100 space-y-2 text-xs">
                  <div className="text-[11px] font-mono text-[#64748B] font-semibold uppercase">Key Tools &amp; Features:</div>
                  <div className="flex items-start gap-1.5 text-[#334155]">
                    <CheckCircle2 className="w-3.5 h-3.5 text-cyan-600 shrink-0 mt-0.5" />
                    <span>Direct server-side Meta CAPI &amp; Google Ads Conversion API</span>
                  </div>
                  <div className="flex items-start gap-1.5 text-[#334155]">
                    <CheckCircle2 className="w-3.5 h-3.5 text-cyan-600 shrink-0 mt-0.5" />
                    <span>First-party click-to-lead-to-revenue tracking</span>
                  </div>
                  <div className="flex items-start gap-1.5 text-[#334155]">
                    <CheckCircle2 className="w-3.5 h-3.5 text-cyan-600 shrink-0 mt-0.5" />
                    <span>Offline CRM revenue matching &amp; churn predictive models</span>
                  </div>
                  <div className="flex items-start gap-1.5 text-[#334155]">
                    <CheckCircle2 className="w-3.5 h-3.5 text-cyan-600 shrink-0 mt-0.5" />
                    <span>Real-time ROAS leakage and underperforming ad alerts</span>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100">
                <Link
                  href="/lab"
                  className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-cyan-50 hover:bg-cyan-100 border border-cyan-200 text-xs font-semibold text-cyan-700 transition-colors"
                >
                  <span>Explore Revenue Agent</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>

          {/* Bottom Lab Access Strip */}
          <div className="mt-8 p-6 bg-white/90 backdrop-blur-md border border-slate-200 rounded-2xl shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-lg bg-sky-50 border border-sky-200 text-[#0284C7]">
                <Sliders className="w-5 h-5" />
              </div>
              <div>
                <h5 className="text-sm font-bold text-[#0F172A]">Need a Dedicated Autonomous Solution for Your Business?</h5>
                <p className="text-xs text-[#475569]">Deploy any of our 6 lab engines on your private cloud with custom integrations and SLAs.</p>
              </div>
            </div>

            <div className="flex items-center gap-3 w-full sm:w-auto">
              <Link
                href="/lab"
                className="btn-institutional-secondary text-xs px-3.5 py-2 font-mono flex items-center justify-center gap-1.5 w-full sm:w-auto"
              >
                <span>View Full Lab Specs</span>
                <ExternalLink className="w-3 h-3" />
              </Link>
              <button
                type="button"
                onClick={onOpenConsultationModal}
                className="btn-institutional-primary text-xs px-4 py-2 font-bold flex items-center justify-center gap-1.5 whitespace-nowrap w-full sm:w-auto cursor-pointer"
              >
                <span>Book Blueprint Call</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

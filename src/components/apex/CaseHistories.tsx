'use client';

import React from 'react';
import Link from 'next/link';
import { CASE_STUDIES } from '@/data/apexData';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Building,
  ShieldCheck,
  Bot,
  Sparkles,
  Cpu,
  Zap,
  Film,
  Phone,
  FileText,
  Headphones,
  LineChart,
  Globe,
  ExternalLink,
  Sliders,
  Activity
} from 'lucide-react';

interface CaseHistoriesProps {
  onOpenConsultationModal: () => void;
}

export default function CaseHistories({ onOpenConsultationModal }: CaseHistoriesProps) {
  return (
    <section id="case-studies" className="py-12 sm:py-16 md:py-20 border-b border-[#344056] bg-[#161D2A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl pb-8 sm:pb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#20293A] border border-[#344056] text-xs font-medium text-[#10B981] mb-3">
            <span>Verified Client Engagements</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-[#F3F4F6]">
            Real-world systems delivering measurable business outcomes.
          </h2>
          <p className="mt-3 text-base text-[#C2CCD9] leading-relaxed">
            Here is how we solved critical operational bottlenecks for healthcare practices, commercial
            solar developers, and institutional asset managers.
          </p>
        </div>

        {/* Case Studies Cards */}
        <div className="space-y-6 sm:space-y-8">
          {CASE_STUDIES.map((study) => (
            <div
              key={study.id}
              className="bg-[#20293A] border border-[#344056] rounded-sm overflow-hidden flex flex-col lg:flex-row hover:border-[#384152] transition-colors"
            >
              {/* Left Photo Column */}
              <div className="lg:w-2/5 relative min-h-[240px] lg:min-h-full bg-[#1A2231]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={study.imageUrl}
                  alt={study.imageAlt}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-[#20293A] via-[#20293A]/40 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 p-3 bg-[#161D2A]/85 backdrop-blur-md border border-[#344056] rounded text-xs text-[#F3F4F6]">
                  <div className="font-semibold text-sm">{study.client}</div>
                  <div className="text-[#C2CCD9] text-[11px] mt-0.5">{study.scale}</div>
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
                    <div className="p-3 bg-[#1A2231] border border-[#344056] rounded">
                      <div className="text-xs font-semibold text-[#EF4444] uppercase mb-1">
                        Operational Challenge
                      </div>
                      <p className="text-xs text-[#C2CCD9] leading-relaxed">
                        {study.challenge}
                      </p>
                    </div>

                    <div className="p-3 bg-[#1A2231] border border-[#344056] rounded">
                      <div className="text-xs font-semibold text-[#34D399] uppercase mb-1">
                        Engineered Solution
                      </div>
                      <p className="text-xs text-[#C2CCD9] leading-relaxed">
                        {study.solution}
                      </p>
                    </div>
                  </div>

                  {/* Verified Results Metrics */}
                  <div className="mt-4 pt-3.5 border-t border-[#2D384D]">
                    <div className="text-xs font-semibold text-[#94A3B8] uppercase tracking-wider mb-2.5">
                      Measured Impact:
                    </div>
                    <div className="grid grid-cols-3 gap-2.5">
                      {study.results.map((res, idx) => (
                        <div key={idx} className="p-2.5 bg-[#1A2231] border border-[#344056] rounded text-center">
                          <div className="text-base sm:text-lg font-bold text-[#34D399]">
                            {res.value}
                          </div>
                          <div className="text-[11px] text-[#C2CCD9] mt-0.5 leading-snug">
                            {res.label}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Quote */}
                  <div className="mt-4 p-3.5 bg-[#1A2231]/60 border-l-2 border-[#3B82F6] text-xs text-[#D1D5DB] italic">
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

        {/* AI Lab Solutions Section */}
        <div id="ai-lab-solutions" className="mt-16 pt-12 border-t border-[#344056]">
          {/* Section Header */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#20293A] border border-cyan-500/30 text-xs font-mono font-medium text-[#38BDF8] mb-3">
                <Sparkles className="w-3.5 h-3.5 text-[#38BDF8]" />
                <span>APEX AI SOLUTIONS LAB · 6 AUTONOMOUS ENGINES</span>
              </div>
              <h3 className="text-2xl sm:text-4xl font-bold tracking-tight text-[#F3F4F6]">
                AI Lab Solutions &amp; Autonomous Engines
              </h3>
              <p className="mt-2 text-sm text-[#C2CCD9] leading-relaxed">
                Working, autonomous AI software solving actual business bottlenecks. Explore our 6 flagship
                production engines engineered for enterprise reliability, zero data leakage, and high conversion.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/lab"
                className="btn-institutional-primary text-xs px-4 py-2.5 font-bold flex items-center gap-2 shadow-md"
              >
                <span>Explore Full Lab</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                href="/lab/audit"
                className="btn-institutional-secondary text-xs px-4 py-2.5 font-mono flex items-center gap-2 border-emerald-500/40 text-emerald-400 hover:text-white"
              >
                <Activity className="w-3.5 h-3.5 text-emerald-400" />
                <span>Launch Live Audit Agent</span>
              </Link>
            </div>
          </div>

          {/* 6 AI Solutions Lab Engines Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Engine 1: Apex Intelligence - AI Business Audit Agent */}
            <div className="bg-[#20293A] border border-emerald-500/30 hover:border-emerald-500/60 rounded-lg p-6 flex flex-col justify-between transition-all group shadow-lg">
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div className="p-2.5 rounded-md bg-emerald-500/10 border border-emerald-500/25 text-emerald-400">
                    <Globe className="w-5 h-5" />
                  </div>
                  <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                    Live Production MVP
                  </span>
                </div>

                <div className="text-[11px] font-mono text-[#94A3B8] uppercase tracking-wider mb-1">Engine 01 · Diagnostic Ops</div>
                <h4 className="text-lg font-bold text-white group-hover:text-emerald-400 transition-colors">
                  AI Business Audit Agent
                </h4>
                <p className="mt-2 text-xs text-[#C2CCD9] leading-relaxed">
                  Real-time public web scanner discovering conversion leakages, SEO issues, security risks, and automation opportunities.
                </p>

                <div className="mt-4 pt-3 border-t border-[#2D384D] space-y-2 text-xs">
                  <div className="text-[11px] font-mono text-[#94A3B8] font-semibold uppercase">Key Tools &amp; Features:</div>
                  <div className="flex items-start gap-1.5 text-[#D1D5DB]">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                    <span>Real-time public DOM &amp; header crawler with SSRF defense</span>
                  </div>
                  <div className="flex items-start gap-1.5 text-[#D1D5DB]">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                    <span>100-point transparent 5-pillar scoring algorithm</span>
                  </div>
                  <div className="flex items-start gap-1.5 text-[#D1D5DB]">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                    <span>Verified DOM findings separated from AI hypotheses</span>
                  </div>
                  <div className="flex items-start gap-1.5 text-[#D1D5DB]">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                    <span>Downloadable PDF diagnostic report &amp; 14-day roadmap</span>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-[#2D384D] flex items-center gap-2">
                <Link
                  href="/lab/audit"
                  className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded bg-emerald-500 text-black text-xs font-bold hover:bg-emerald-400 transition-colors"
                >
                  <span>Launch Live Scanner</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <Link
                  href="/lab/audit/report/demo-dental"
                  className="px-3 py-2 rounded bg-[#1A2231] border border-[#344056] hover:border-white/30 text-xs font-mono text-[#C2CCD9] hover:text-white transition-colors"
                >
                  Demo
                </Link>
              </div>
            </div>

            {/* Engine 2: Apex Voice Telecom - AI Receptionist */}
            <div className="bg-[#20293A] border border-[#344056] hover:border-blue-500/40 rounded-lg p-6 flex flex-col justify-between transition-all group">
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div className="p-2.5 rounded-md bg-blue-500/10 border border-blue-500/25 text-blue-400">
                    <Phone className="w-5 h-5" />
                  </div>
                  <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase bg-blue-500/15 text-blue-400 border border-blue-500/30">
                    &lt;500ms Telephony
                  </span>
                </div>

                <div className="text-[11px] font-mono text-[#94A3B8] uppercase tracking-wider mb-1">Engine 02 · Voice Telecom</div>
                <h4 className="text-lg font-bold text-white group-hover:text-blue-400 transition-colors">
                  AI Receptionist &amp; Voice Agent
                </h4>
                <p className="mt-2 text-xs text-[#C2CCD9] leading-relaxed">
                  Autonomous conversational voice agent answering patient calls, scheduling calendar appointments, and escalating emergencies.
                </p>

                <div className="mt-4 pt-3 border-t border-[#2D384D] space-y-2 text-xs">
                  <div className="text-[11px] font-mono text-[#94A3B8] font-semibold uppercase">Key Tools &amp; Features:</div>
                  <div className="flex items-start gap-1.5 text-[#D1D5DB]">
                    <CheckCircle2 className="w-3.5 h-3.5 text-blue-400 shrink-0 mt-0.5" />
                    <span>Sub-500ms voice latency with dual-channel interruptibility</span>
                  </div>
                  <div className="flex items-start gap-1.5 text-[#D1D5DB]">
                    <CheckCircle2 className="w-3.5 h-3.5 text-blue-400 shrink-0 mt-0.5" />
                    <span>After-hours patient intake and bilingual dialogue</span>
                  </div>
                  <div className="flex items-start gap-1.5 text-[#D1D5DB]">
                    <CheckCircle2 className="w-3.5 h-3.5 text-blue-400 shrink-0 mt-0.5" />
                    <span>Direct calendar sync (Google Cal, Cal.com, EHR/EMR)</span>
                  </div>
                  <div className="flex items-start gap-1.5 text-[#D1D5DB]">
                    <CheckCircle2 className="w-3.5 h-3.5 text-blue-400 shrink-0 mt-0.5" />
                    <span>Warm live-transfer emergency triage protocols</span>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-[#2D384D]">
                <Link
                  href="/lab"
                  className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded bg-[#1A2231] hover:bg-[#1A1F29] border border-[#344056] text-xs font-semibold text-blue-400 hover:text-white transition-colors"
                >
                  <span>Explore Voice Blueprint</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            {/* Engine 3: Apex ConvertOS - Lead Conversion */}
            <div className="bg-[#20293A] border border-[#344056] hover:border-purple-500/40 rounded-lg p-6 flex flex-col justify-between transition-all group">
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div className="p-2.5 rounded-md bg-purple-500/10 border border-purple-500/25 text-purple-400">
                    <Zap className="w-5 h-5" />
                  </div>
                  <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase bg-purple-500/15 text-purple-400 border border-purple-500/30">
                    &lt;30s Speed-to-Lead
                  </span>
                </div>

                <div className="text-[11px] font-mono text-[#94A3B8] uppercase tracking-wider mb-1">Engine 03 · Pipeline Growth</div>
                <h4 className="text-lg font-bold text-white group-hover:text-purple-400 transition-colors">
                  AI Lead Conversion Engine
                </h4>
                <p className="mt-2 text-xs text-[#C2CCD9] leading-relaxed">
                  Automated speed-to-lead engine engaging inbound prospects via WhatsApp and SMS within 30 seconds of ad form submission.
                </p>

                <div className="mt-4 pt-3 border-t border-[#2D384D] space-y-2 text-xs">
                  <div className="text-[11px] font-mono text-[#94A3B8] font-semibold uppercase">Key Tools &amp; Features:</div>
                  <div className="flex items-start gap-1.5 text-[#D1D5DB]">
                    <CheckCircle2 className="w-3.5 h-3.5 text-purple-400 shrink-0 mt-0.5" />
                    <span>Sub-30-second multi-channel touchpoint dispatch</span>
                  </div>
                  <div className="flex items-start gap-1.5 text-[#D1D5DB]">
                    <CheckCircle2 className="w-3.5 h-3.5 text-purple-400 shrink-0 mt-0.5" />
                    <span>WhatsApp Business API, SMS, and email outreach</span>
                  </div>
                  <div className="flex items-start gap-1.5 text-[#D1D5DB]">
                    <CheckCircle2 className="w-3.5 h-3.5 text-purple-400 shrink-0 mt-0.5" />
                    <span>Automated qualification, BANT scoring &amp; booking</span>
                  </div>
                  <div className="flex items-start gap-1.5 text-[#D1D5DB]">
                    <CheckCircle2 className="w-3.5 h-3.5 text-purple-400 shrink-0 mt-0.5" />
                    <span>Two-way synchronization to HubSpot &amp; Salesforce</span>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-[#2D384D]">
                <Link
                  href="/lab"
                  className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded bg-[#1A2231] hover:bg-[#1A1F29] border border-[#344056] text-xs font-semibold text-purple-400 hover:text-white transition-colors"
                >
                  <span>Explore Conversion Engine</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            {/* Engine 4: Apex DocuMatrix - Document Processing */}
            <div className="bg-[#20293A] border border-[#344056] hover:border-amber-500/40 rounded-lg p-6 flex flex-col justify-between transition-all group">
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div className="p-2.5 rounded-md bg-amber-500/10 border border-amber-500/25 text-amber-400">
                    <FileText className="w-5 h-5" />
                  </div>
                  <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase bg-amber-500/15 text-amber-400 border border-amber-500/30">
                    Multimodal OCR
                  </span>
                </div>

                <div className="text-[11px] font-mono text-[#94A3B8] uppercase tracking-wider mb-1">Engine 04 · Data Ingestion</div>
                <h4 className="text-lg font-bold text-white group-hover:text-amber-400 transition-colors">
                  AI Document Processing Agent
                </h4>
                <p className="mt-2 text-xs text-[#C2CCD9] leading-relaxed">
                  Enterprise document intelligence extracting structured schemas from complex commercial solar specs, invoices, and contracts.
                </p>

                <div className="mt-4 pt-3 border-t border-[#2D384D] space-y-2 text-xs">
                  <div className="text-[11px] font-mono text-[#94A3B8] font-semibold uppercase">Key Tools &amp; Features:</div>
                  <div className="flex items-start gap-1.5 text-[#D1D5DB]">
                    <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                    <span>Multimodal computer-vision document parsing</span>
                  </div>
                  <div className="flex items-start gap-1.5 text-[#D1D5DB]">
                    <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                    <span>Strict schema validation with Zod and confidence scores</span>
                  </div>
                  <div className="flex items-start gap-1.5 text-[#D1D5DB]">
                    <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                    <span>Regulatory compliance checking &amp; duplicate detection</span>
                  </div>
                  <div className="flex items-start gap-1.5 text-[#D1D5DB]">
                    <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                    <span>Human-in-the-loop review queue for low-confidence fields</span>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-[#2D384D]">
                <Link
                  href="/lab"
                  className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded bg-[#1A2231] hover:bg-[#1A1F29] border border-[#344056] text-xs font-semibold text-amber-400 hover:text-white transition-colors"
                >
                  <span>Explore Document Agent</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            {/* Engine 5: Apex SupportMesh - Customer Support OS */}
            <div className="bg-[#20293A] border border-[#344056] hover:border-indigo-500/40 rounded-lg p-6 flex flex-col justify-between transition-all group">
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div className="p-2.5 rounded-md bg-indigo-500/10 border border-indigo-500/25 text-indigo-400">
                    <Headphones className="w-5 h-5" />
                  </div>
                  <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase bg-indigo-500/15 text-indigo-400 border border-indigo-500/30">
                    Zero-Hallucination
                  </span>
                </div>

                <div className="text-[11px] font-mono text-[#94A3B8] uppercase tracking-wider mb-1">Engine 05 · Support OS</div>
                <h4 className="text-lg font-bold text-white group-hover:text-indigo-400 transition-colors">
                  AI Customer Support OS
                </h4>
                <p className="mt-2 text-xs text-[#C2CCD9] leading-relaxed">
                  Knowledge-grounded support infrastructure resolving tier-1 and tier-2 tickets autonomously with citation verification.
                </p>

                <div className="mt-4 pt-3 border-t border-[#2D384D] space-y-2 text-xs">
                  <div className="text-[11px] font-mono text-[#94A3B8] font-semibold uppercase">Key Tools &amp; Features:</div>
                  <div className="flex items-start gap-1.5 text-[#D1D5DB]">
                    <CheckCircle2 className="w-3.5 h-3.5 text-indigo-400 shrink-0 mt-0.5" />
                    <span>Tier-1 &amp; Tier-2 autonomous triage and resolution</span>
                  </div>
                  <div className="flex items-start gap-1.5 text-[#D1D5DB]">
                    <CheckCircle2 className="w-3.5 h-3.5 text-indigo-400 shrink-0 mt-0.5" />
                    <span>Semantic RAG search over private company knowledge</span>
                  </div>
                  <div className="flex items-start gap-1.5 text-[#D1D5DB]">
                    <CheckCircle2 className="w-3.5 h-3.5 text-indigo-400 shrink-0 mt-0.5" />
                    <span>Zero-hallucination guardrails with explicit citations</span>
                  </div>
                  <div className="flex items-start gap-1.5 text-[#D1D5DB]">
                    <CheckCircle2 className="w-3.5 h-3.5 text-indigo-400 shrink-0 mt-0.5" />
                    <span>Automated ticket escalation to human tier when needed</span>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-[#2D384D]">
                <Link
                  href="/lab"
                  className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded bg-[#1A2231] hover:bg-[#1A1F29] border border-[#344056] text-xs font-semibold text-indigo-400 hover:text-white transition-colors"
                >
                  <span>Explore Support OS</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            {/* Engine 6: Apex RevOptic - Revenue Intelligence */}
            <div className="bg-[#20293A] border border-[#344056] hover:border-cyan-500/40 rounded-lg p-6 flex flex-col justify-between transition-all group">
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div className="p-2.5 rounded-md bg-cyan-500/10 border border-cyan-500/25 text-cyan-400">
                    <LineChart className="w-5 h-5" />
                  </div>
                  <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase bg-cyan-500/15 text-cyan-400 border border-cyan-500/30">
                    Meta CAPI &amp; Ads
                  </span>
                </div>

                <div className="text-[11px] font-mono text-[#94A3B8] uppercase tracking-wider mb-1">Engine 06 · Revenue Intelligence</div>
                <h4 className="text-lg font-bold text-white group-hover:text-cyan-400 transition-colors">
                  AI Revenue Intelligence Agent
                </h4>
                <p className="mt-2 text-xs text-[#C2CCD9] leading-relaxed">
                  First-party server-side attribution engine linking paid advertising spend to bottom-line CRM closed deals.
                </p>

                <div className="mt-4 pt-3 border-t border-[#2D384D] space-y-2 text-xs">
                  <div className="text-[11px] font-mono text-[#94A3B8] font-semibold uppercase">Key Tools &amp; Features:</div>
                  <div className="flex items-start gap-1.5 text-[#D1D5DB]">
                    <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
                    <span>Direct server-side Meta CAPI &amp; Google Ads Conversion API</span>
                  </div>
                  <div className="flex items-start gap-1.5 text-[#D1D5DB]">
                    <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
                    <span>First-party click-to-lead-to-revenue tracking</span>
                  </div>
                  <div className="flex items-start gap-1.5 text-[#D1D5DB]">
                    <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
                    <span>Offline CRM revenue matching &amp; churn predictive models</span>
                  </div>
                  <div className="flex items-start gap-1.5 text-[#D1D5DB]">
                    <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
                    <span>Real-time ROAS leakage and underperforming ad alerts</span>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-[#2D384D]">
                <Link
                  href="/lab"
                  className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded bg-[#1A2231] hover:bg-[#1A1F29] border border-[#344056] text-xs font-semibold text-cyan-400 hover:text-white transition-colors"
                >
                  <span>Explore Revenue Agent</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>

          {/* Bottom Lab Access Strip */}
          <div className="mt-8 p-6 bg-[#20293A] border border-[#344056] rounded-lg flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded bg-cyan-500/10 border border-cyan-500/20 text-[#38BDF8]">
                <Sliders className="w-5 h-5" />
              </div>
              <div>
                <h5 className="text-sm font-bold text-white">Need a Dedicated Autonomous Solution for Your Business?</h5>
                <p className="text-xs text-[#C2CCD9]">Deploy any of our 6 lab engines on your private cloud with custom integrations and SLAs.</p>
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
                className="btn-institutional-primary text-xs px-4 py-2 font-bold flex items-center justify-center gap-1.5 whitespace-nowrap w-full sm:w-auto shadow-md"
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

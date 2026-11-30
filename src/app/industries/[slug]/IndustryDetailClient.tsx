'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Navbar from '@/components/apex/Navbar';
import Footer from '@/components/apex/Footer';
import OperationalAuditModal from '@/components/apex/OperationalAuditModal';
import { INDUSTRIES_LIST, BRAND_INFO } from '@/data/apexData';
import {
  ArrowRight,
  ChevronRight,
  AlertCircle,
  CheckCircle2,
  Workflow,
  Wrench,
  Stethoscope,
  Sun,
  Building2,
  ShieldCheck,
} from 'lucide-react';

interface IndustryDetailClientProps {
  slug: string;
}

export default function IndustryDetailClient({ slug }: IndustryDetailClientProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const industry =
    INDUSTRIES_LIST.find((i) => i.slug === slug) || INDUSTRIES_LIST[0];

  const getIcon = () => {
    switch (industry.id) {
      case 'healthcare-dental':
        return <Stethoscope className="w-8 h-8 text-emerald-400" />;
      case 'solar-home-services':
        return <Sun className="w-8 h-8 text-amber-400" />;
      case 'growing-enterprises':
        return <Building2 className="w-8 h-8 text-sky-400" />;
      default:
        return <Building2 className="w-8 h-8 text-sky-400" />;
    }
  };

  return (
    <div className="min-h-screen bg-[#090D16] text-[#F3F4F6] flex flex-col font-sans selection:bg-sky-500 selection:text-white">
      <Navbar onOpenConsultationModal={() => setIsModalOpen(true)} />

      <main className="flex-1 pt-32 pb-24">
        {/* Breadcrumb & Hero */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-16 border-b border-white/5">
          <div className="flex items-center gap-2 text-xs text-slate-400 mb-6 font-mono">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-600" />
            <Link href="/industries" className="hover:text-white transition-colors">Industries</Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-600" />
            <span className="text-white">{industry.title}</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-amber-400">
                <span>Industry Blueprint</span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-white leading-tight">
                {industry.title}
              </h1>

              <div className="text-sm sm:text-base font-mono text-sky-400">
                {industry.tagline}
              </div>

              <p className="text-base sm:text-lg text-slate-300 leading-relaxed font-normal max-w-3xl">
                {industry.shortDescription}
              </p>

              <div className="pt-4 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(true)}
                  className="px-6 py-3 rounded-lg bg-sky-500 hover:bg-sky-400 text-white font-semibold text-xs transition-all shadow-lg shadow-sky-500/20 flex items-center gap-2 cursor-pointer"
                >
                  <span>Request {industry.title} Assessment</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <Link
                  href="/contact"
                  className="px-6 py-3 rounded-lg bg-white/5 hover:bg-white/10 text-slate-200 border border-white/10 font-semibold text-xs transition-colors"
                >
                  Direct Inquiry
                </Link>
              </div>
            </div>

            <div className="lg:col-span-4 flex justify-center lg:justify-end">
              <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-2xl bg-white/[0.02] border border-white/10 flex items-center justify-center p-6 shadow-2xl">
                {getIcon()}
              </div>
            </div>
          </div>
        </div>

        {/* Challenges & Solutions */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Common Operational Challenges */}
            <div className="p-8 rounded-2xl bg-rose-500/[0.03] border border-rose-500/10">
              <div className="flex items-center gap-2.5 text-xs font-mono font-semibold uppercase tracking-wider text-rose-400 mb-4">
                <AlertCircle className="w-4 h-4" />
                <span>Sector Operational Challenges</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-white mb-6">
                Bottlenecks Costing Revenue &amp; Time
              </h2>
              <ul className="space-y-4">
                {industry.challenges.map((c) => (
                  <li key={c} className="flex items-start gap-3 text-xs sm:text-sm text-slate-300">
                    <span className="w-1.5 h-1.5 rounded-full bg-rose-400 mt-2 shrink-0" />
                    <span className="leading-relaxed">{c}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Relevant Apex & Core Solutions */}
            <div className="p-8 rounded-2xl bg-emerald-500/[0.03] border border-emerald-500/10">
              <div className="flex items-center gap-2.5 text-xs font-mono font-semibold uppercase tracking-wider text-emerald-400 mb-4">
                <CheckCircle2 className="w-4 h-4" />
                <span>Engineered Solutions</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-white mb-6">
                Apex &amp; Core Systems Capabilities
              </h2>
              <ul className="space-y-4">
                {industry.solutions.map((s) => (
                  <li key={s} className="flex items-start gap-3 text-xs sm:text-sm text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
                    <span className="leading-relaxed">{s}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Example Workflow */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-t border-white/5">
          <div className="p-8 sm:p-10 rounded-2xl bg-[#0E131F] border border-white/10">
            <div className="flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-wider text-sky-400 mb-2">
              <Workflow className="w-4 h-4" />
              <span>Example Operational Workflow</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-white mb-8">
              {industry.exampleWorkflow.title}
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {industry.exampleWorkflow.steps.map((step, idx) => (
                <div key={idx} className="p-5 rounded-xl bg-white/[0.02] border border-white/5">
                  <div className="text-lg font-bold font-mono text-sky-400 mb-2">
                    Step 0{idx + 1}
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed font-normal">
                    {step}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Relevant Tools */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-t border-white/5">
          <div className="max-w-3xl mb-8">
            <div className="flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-wider text-amber-400 mb-2">
              <Wrench className="w-4 h-4" />
              <span>Recommended Tooling Suite</span>
            </div>
            <h2 className="text-2xl font-bold text-white">
              Working Tools for {industry.title}
            </h2>
          </div>

          <div className="flex flex-wrap gap-3">
            {industry.relevantTools.map((tool) => (
              <span
                key={tool}
                className="px-4 py-2 rounded-lg bg-white/5 border border-white/10 text-xs font-medium text-slate-200"
              >
                {tool}
              </span>
            ))}
          </div>
        </div>

        {/* Assessment CTA */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
          <div className="p-8 sm:p-12 rounded-2xl bg-gradient-to-r from-sky-950/40 via-[#0E131F] to-[#0E131F] border border-sky-500/30 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="max-w-2xl">
              <h3 className="text-2xl font-bold text-white">
                Request an Assessment for Your Business
              </h3>
              <p className="mt-2 text-xs sm:text-sm text-slate-300 leading-relaxed font-normal">
                Let our engineering desk benchmark your response latency and operational software silos.
                No generic sales pitches—strictly practical systems advisory.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setIsModalOpen(true)}
              className="px-6 py-3 rounded-lg bg-sky-500 hover:bg-sky-400 text-white font-semibold text-xs transition-all shadow-lg shadow-sky-500/20 shrink-0 cursor-pointer"
            >
              Request Assessment
            </button>
          </div>
        </div>
      </main>

      <Footer onOpenConsultationModal={() => setIsModalOpen(true)} />

      <OperationalAuditModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        initialTopic={`${industry.title} Systems Assessment`}
      />
    </div>
  );
}

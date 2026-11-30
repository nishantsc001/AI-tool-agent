'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Navbar from '@/components/apex/Navbar';
import Footer from '@/components/apex/Footer';
import OperationalAuditModal from '@/components/apex/OperationalAuditModal';
import { INDUSTRIES_LIST } from '@/data/apexData';
import { ArrowRight, ChevronRight, Stethoscope, Sun, Building2, Briefcase, CheckCircle2 } from 'lucide-react';

export default function IndustriesOverviewPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedTopic, setSelectedTopic] = useState<string | undefined>(undefined);

  const handleOpenModal = (topic?: string) => {
    setSelectedTopic(topic);
    setIsModalOpen(true);
  };

  const getIndustryIcon = (id: string) => {
    switch (id) {
      case 'healthcare-dental':
        return <Stethoscope className="w-6 h-6 text-emerald-400" />;
      case 'solar-home-services':
        return <Sun className="w-6 h-6 text-amber-400" />;
      case 'growing-enterprises':
        return <Building2 className="w-6 h-6 text-sky-400" />;
      default:
        return <Briefcase className="w-6 h-6 text-purple-400" />;
    }
  };

  return (
    <div className="min-h-screen bg-[#090D16] text-[#F3F4F6] flex flex-col font-sans selection:bg-sky-500 selection:text-white">
      <Navbar onOpenConsultationModal={() => handleOpenModal('Industry Assessment Consultation')} />

      <main className="flex-1 pt-32 pb-24">
        {/* Header */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-16">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-amber-400 mb-4">
              <span>Domain Solutions &amp; Sector Blueprints</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-white leading-tight">
              Technology Solutions Tailored to Your Industry.
            </h1>
            <p className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed font-normal">
              Every sector experiences distinct operational bottlenecks. We build specialized AI voice systems,
              lead acceleration pipelines, and custom software architectures designed for your industry&apos;s exact realities.
            </p>
          </div>
        </div>

        {/* Industry Cards Grid */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {INDUSTRIES_LIST.map((ind, index) => (
            <div
              key={ind.id}
              className="p-8 sm:p-10 rounded-2xl bg-[#0E131F] border border-white/10 hover:border-white/20 transition-all shadow-xl"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                {/* Left Description (5 cols) */}
                <div className="lg:col-span-5 space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="p-3 rounded-xl bg-white/5 border border-white/10 shrink-0">
                      {getIndustryIcon(ind.id)}
                    </div>
                    <span className="text-xs font-mono text-slate-500 uppercase tracking-wider">
                      Sector 0{index + 1}
                    </span>
                  </div>

                  <h2 className="text-2xl sm:text-3xl font-bold text-white">
                    {ind.title}
                  </h2>
                  <div className="text-xs font-mono text-amber-400">
                    {ind.tagline}
                  </div>
                  <p className="text-sm text-slate-300 leading-relaxed font-normal">
                    {ind.shortDescription}
                  </p>

                  <div className="pt-4 flex items-center gap-3">
                    <Link
                      href={`/industries/${ind.slug}`}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-black font-semibold text-xs transition-all shadow-md shadow-amber-500/20 group"
                    >
                      <span>Explore Industry Blueprint</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </div>

                {/* Right Challenges & Solutions (7 cols) */}
                <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6 bg-white/[0.02] border border-white/5 rounded-xl p-6">
                  <div>
                    <div className="text-xs font-mono uppercase tracking-wider text-rose-400 mb-3 font-semibold">
                      Primary Challenges:
                    </div>
                    <ul className="space-y-2.5 text-xs text-slate-300">
                      {ind.challenges.map((c) => (
                        <li key={c} className="flex items-start gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-rose-400 mt-1.5 shrink-0" />
                          <span className="leading-relaxed">{c}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <div className="text-xs font-mono uppercase tracking-wider text-emerald-400 mb-3 font-semibold">
                      Apex &amp; Core Solutions:
                    </div>
                    <ul className="space-y-2.5 text-xs text-slate-300">
                      {ind.solutions.map((s) => (
                        <li key={s} className="flex items-start gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 mt-0.5 shrink-0" />
                          <span className="leading-relaxed">{s}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Assessment CTA */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-20">
          <div className="p-8 sm:p-12 rounded-2xl bg-[#0E131F] border border-white/10 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="max-w-2xl">
              <h3 className="text-2xl font-bold text-white">
                Request an Industry Systems Assessment
              </h3>
              <p className="mt-2 text-xs sm:text-sm text-slate-300 leading-relaxed font-normal">
                Let our engineering team benchmark your current response times, software silos, and operational friction points with no sales pressure.
              </p>
            </div>

            <button
              type="button"
              onClick={() => handleOpenModal('Industry Systems Assessment')}
              className="px-6 py-3 rounded-lg bg-sky-500 hover:bg-sky-400 text-white font-semibold text-xs transition-all shadow-lg shadow-sky-500/20 shrink-0 cursor-pointer"
            >
              Request Assessment
            </button>
          </div>
        </div>
      </main>

      <Footer onOpenConsultationModal={() => handleOpenModal()} />

      <OperationalAuditModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        initialTopic={selectedTopic}
      />
    </div>
  );
}

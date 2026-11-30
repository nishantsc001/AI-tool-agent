'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Navbar from '@/components/apex/Navbar';
import Footer from '@/components/apex/Footer';
import OperationalAuditModal from '@/components/apex/OperationalAuditModal';
import { BRAND_INFO, PROCESS_STEPS } from '@/data/apexData';
import {
  ArrowRight,
  ShieldCheck,
  Code2,
  Cpu,
  Layers,
  Terminal,
  CheckCircle2,
  Network,
  Lock,
} from 'lucide-react';

export default function AboutPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const engineeringPrinciples = [
    {
      title: 'Durable Architecture Over Hype',
      description: 'We do not sell novelty AI wrappers. We build resilient software platforms, low-latency telephony pipelines, and robust data synchronization systems built to last years.',
      icon: <Layers className="w-5 h-5 text-sky-400" />,
    },
    {
      title: 'Complete Root Ownership',
      description: 'We believe businesses must own their digital assets. We transfer 100% root code repository ownership, cloud accounts, and data pipelines upon project completion. Zero vendor lock-in.',
      icon: <Code2 className="w-5 h-5 text-emerald-400" />,
    },
    {
      title: 'Direct Senior Engineering',
      description: 'You collaborate directly with experienced systems architects and software developers who write the code, ensuring zero communication loss and rapid turnaround.',
      icon: <Terminal className="w-5 h-5 text-indigo-400" />,
    },
    {
      title: 'Enterprise Security Hygiene',
      description: 'All pipelines comply with strict SOC2 Type II hygiene and HIPAA alignment, enforcing encrypted transit, minimal persistence, and zero monetization of client data.',
      icon: <Lock className="w-5 h-5 text-amber-400" />,
    },
  ];

  return (
    <div className="min-h-screen bg-[#090D16] text-[#F3F4F6] flex flex-col font-sans selection:bg-sky-500 selection:text-white">
      <Navbar onOpenConsultationModal={() => setIsModalOpen(true)} />

      <main className="flex-1 pt-32 pb-24">
        {/* Header */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-16">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-sky-400 mb-4">
              <span>About Apex &amp; Core</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-white leading-tight">
              A Technology &amp; Systems Engineering Partner.
            </h1>
            <p className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed font-normal">
              Apex &amp; Core is a technology and software engineering consultancy. We design and build modern web platforms,
              autonomous voice telephony agents, and integrated data workflows that eliminate operational friction and accelerate growth.
            </p>
          </div>
        </div>

        {/* Mission & Purpose */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-t border-white/5">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-4">
              <div className="text-xs font-mono font-semibold uppercase tracking-wider text-emerald-400">
                Our Mission
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-white leading-tight">
                Empowering businesses through intelligent, durable software systems.
              </h2>
              <p className="text-sm text-slate-300 leading-relaxed font-normal">
                Modern companies face an overwhelming proliferation of fragmented SaaS tools, manual administrative bottlenecks,
                and dropped customer inquiries. Our mission is to engineer unified, intelligent systems that automate routine work,
                connect disparate software, and enable teams to focus on high-value human decisions.
              </p>
            </div>

            <div className="lg:col-span-6 p-8 rounded-2xl bg-[#0E131F] border border-white/10 space-y-4">
              <div className="text-xs font-mono text-slate-400 uppercase tracking-wider font-semibold">
                What Sets Our Engineering Apart:
              </div>
              <ul className="space-y-3 text-xs sm:text-sm text-slate-300">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
                  <span>Sub-500ms conversational voice response benchmarking</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-sky-400 mt-0.5 shrink-0" />
                  <span>100% client code ownership with clean, modular TypeScript</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-indigo-400 mt-0.5 shrink-0" />
                  <span>Bidirectional CRM and database synchronization with zero data loss</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-amber-400 mt-0.5 shrink-0" />
                  <span>Dedicated 30-day post-launch warranty and engineering runbooks</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Engineering Philosophy */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-t border-white/5">
          <div className="max-w-3xl mb-12">
            <div className="text-xs font-mono font-semibold uppercase tracking-wider text-sky-400 mb-2">
              Engineering Philosophy
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white">
              The Principles That Guide How We Build
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {engineeringPrinciples.map((item) => (
              <div
                key={item.title}
                className="p-6 rounded-xl bg-white/[0.02] border border-white/5 hover:border-white/10 transition-colors"
              >
                <div className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center mb-4">
                  {item.icon}
                </div>
                <h3 className="text-base font-semibold text-white mb-2">
                  {item.title}
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed font-normal">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Structured 4-Step Process */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-t border-white/5">
          <div className="max-w-3xl mb-12">
            <div className="text-xs font-mono font-semibold uppercase tracking-wider text-indigo-400 mb-2">
              Our Methodology
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white">
              How We Deliver Predictable Results
            </h2>
            <p className="mt-2 text-sm text-slate-400 font-normal">
              Structured four-week agile delivery with clear acceptance criteria and weekly staging builds.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PROCESS_STEPS.map((step) => (
              <div
                key={step.number}
                className="p-6 rounded-xl bg-white/[0.02] border border-white/5 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-2xl font-bold font-mono text-sky-400">{step.number}</span>
                    <span className="text-[10px] font-mono text-slate-500 uppercase">{step.timeframe}</span>
                  </div>
                  <h3 className="text-base font-semibold text-white mb-2">{step.title}</h3>
                  <p className="text-xs text-slate-400 leading-relaxed font-normal mb-4">{step.description}</p>
                </div>
                <div className="pt-3 border-t border-white/5 text-[11px] text-slate-400 font-mono">
                  <span className="text-slate-500 block text-[10px] uppercase font-sans">Deliverable:</span>
                  {step.keyDeliverable}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
          <div className="p-8 sm:p-12 rounded-2xl bg-gradient-to-r from-sky-950/40 via-[#0E131F] to-[#0E131F] border border-sky-500/30 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="max-w-2xl">
              <h3 className="text-2xl font-bold text-white">
                Interested in working together?
              </h3>
              <p className="mt-2 text-xs sm:text-sm text-slate-300 leading-relaxed font-normal">
                Let&apos;s discuss your technical requirements and operational goals. Speak directly with a systems architect.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => setIsModalOpen(true)}
                className="px-6 py-3 rounded-lg bg-sky-500 hover:bg-sky-400 text-white font-semibold text-xs transition-all shadow-lg shadow-sky-500/20 cursor-pointer"
              >
                Book a Consultation
              </button>
              <Link
                href="/contact"
                className="px-6 py-3 rounded-lg bg-white/5 hover:bg-white/10 text-slate-200 border border-white/10 font-semibold text-xs transition-colors"
              >
                Contact Form
              </Link>
            </div>
          </div>
        </div>
      </main>

      <Footer onOpenConsultationModal={() => setIsModalOpen(true)} />

      <OperationalAuditModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        initialTopic="Engineering Advisory Call"
      />
    </div>
  );
}

'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Navbar from '@/components/apex/Navbar';
import Footer from '@/components/apex/Footer';
import OperationalAuditModal from '@/components/apex/OperationalAuditModal';
import { CORE_SERVICES, BRAND_INFO } from '@/data/apexData';
import {
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  HelpCircle,
  ChevronRight,
  ShieldCheck,
  Code2,
  Clock,
  PhoneCall,
  Cpu,
  Database,
  Layers,
  Sparkles,
} from 'lucide-react';

interface ServiceDetailClientProps {
  slug: string;
}

export default function ServiceDetailClient({ slug }: ServiceDetailClientProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Map legacy slugs to modern core service items
  const normalizedSlug = (() => {
    switch (slug) {
      case 'voice-telephony':
        return 'ai-voice-agents';
      case 'attribution-engineering':
        return 'business-automation';
      case 'crm-database':
        return 'crm-integrations';
      case 'web-platforms':
        return 'custom-software-development';
      default:
        return slug;
    }
  })();

  const service =
    CORE_SERVICES.find((s) => s.slug === normalizedSlug) || CORE_SERVICES[0];

  const getIcon = () => {
    switch (service.id) {
      case 'ai-voice-agents':
        return <PhoneCall className="w-8 h-8 text-emerald-400" />;
      case 'business-automation':
        return <Cpu className="w-8 h-8 text-sky-400" />;
      case 'crm-integrations':
        return <Database className="w-8 h-8 text-indigo-400" />;
      case 'custom-software-development':
        return <Code2 className="w-8 h-8 text-amber-400" />;
      default:
        return <Sparkles className="w-8 h-8 text-sky-400" />;
    }
  };

  return (
    <div className="min-h-screen bg-[#090D16] text-[#F3F4F6] flex flex-col font-sans selection:bg-sky-500 selection:text-white">
      <Navbar onOpenConsultationModal={() => setIsModalOpen(true)} />

      <main className="flex-1 pt-32 pb-24">
        {/* 1. Breadcrumb & Hero Headline with CTA */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-16 border-b border-white/5">
          <div className="flex items-center gap-2 text-xs text-slate-400 mb-6 font-mono">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-600" />
            <Link href="/services" className="hover:text-white transition-colors">Services</Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-600" />
            <span className="text-white">{service.title}</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-sky-400">
                <span>{service.category}</span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-white leading-tight">
                {service.title}
              </h1>

              {/* 2. Brief Introduction */}
              <p className="text-base sm:text-lg text-slate-300 leading-relaxed font-normal max-w-3xl">
                {service.fullDescription}
              </p>

              <div className="pt-4 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(true)}
                  className="px-6 py-3 rounded-lg bg-sky-500 hover:bg-sky-400 text-white font-semibold text-xs transition-all shadow-lg shadow-sky-500/20 flex items-center gap-2 cursor-pointer"
                >
                  <span>Book Architecture Consultation</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <Link
                  href="/contact"
                  className="px-6 py-3 rounded-lg bg-white/5 hover:bg-white/10 text-slate-200 border border-white/10 font-semibold text-xs transition-colors"
                >
                  Send Direct Enquiry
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

        {/* 3. Business Problems We Solve & 4. Solutions & Capabilities */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Problems We Solve */}
            <div className="p-8 rounded-2xl bg-rose-500/[0.03] border border-rose-500/10">
              <div className="flex items-center gap-2.5 text-xs font-mono font-semibold uppercase tracking-wider text-rose-400 mb-4">
                <AlertCircle className="w-4 h-4" />
                <span>Operational Problems We Solve</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-white mb-6">
                Where Traditional Workflows Break Down
              </h2>
              <ul className="space-y-4">
                {service.problemsSolved.map((problem) => (
                  <li key={problem} className="flex items-start gap-3 text-xs sm:text-sm text-slate-300">
                    <span className="w-1.5 h-1.5 rounded-full bg-rose-400 mt-2 shrink-0" />
                    <span className="leading-relaxed">{problem}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Our Solutions and Capabilities */}
            <div className="p-8 rounded-2xl bg-emerald-500/[0.03] border border-emerald-500/10">
              <div className="flex items-center gap-2.5 text-xs font-mono font-semibold uppercase tracking-wider text-emerald-400 mb-4">
                <CheckCircle2 className="w-4 h-4" />
                <span>Our Solutions &amp; Capabilities</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-white mb-6">
                Engineered for Durability &amp; Scale
              </h2>
              <ul className="space-y-4">
                {service.capabilities.map((cap) => (
                  <li key={cap} className="flex items-start gap-3 text-xs sm:text-sm text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
                    <span className="leading-relaxed">{cap}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* 5. How It Works */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-t border-white/5">
          <div className="max-w-3xl mb-12">
            <div className="text-xs font-mono font-semibold uppercase tracking-wider text-sky-400 mb-2">
              Implementation Roadmap
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white">
              How It Works: From Scope to Cutover
            </h2>
            <p className="mt-2 text-sm text-slate-400 font-normal">
              Structured four-stage engineering lifecycle with complete transparency and staging milestones.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {service.howItWorks.map((step) => (
              <div
                key={step.step}
                className="p-6 rounded-xl bg-white/[0.02] border border-white/5 relative"
              >
                <div className="text-2xl font-bold font-mono text-sky-400 mb-3">
                  {step.step}
                </div>
                <h3 className="text-base font-semibold text-white mb-2">
                  {step.title}
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed font-normal">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* 6. Technology & Integration Capabilities */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-t border-white/5">
          <div className="p-8 rounded-2xl bg-[#0E131F] border border-white/10">
            <div className="text-xs font-mono font-semibold uppercase tracking-wider text-indigo-400 mb-2">
              Technology Stack &amp; Protocols
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-white mb-4">
              Supported Infrastructure &amp; Tooling
            </h2>
            <div className="flex flex-wrap gap-2.5">
              {service.techStack.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-xs font-mono text-slate-200"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* 7. Relevant Demonstration or Case Study */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-t border-white/5">
          <div className="p-8 rounded-2xl bg-white/[0.02] border border-white/5">
            <div className="text-xs font-mono uppercase tracking-wider text-slate-500 mb-2">
              Demonstration Project Benchmark
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-white mb-3">
              Verified Operational Impact
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed max-w-3xl font-normal">
              {service.caseStudyHighlight}
            </p>
          </div>
        </div>

        {/* 8. Frequently Asked Questions */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-t border-white/5">
          <div className="max-w-3xl mb-12">
            <div className="text-xs font-mono font-semibold uppercase tracking-wider text-slate-400 mb-2">
              Common Technical Questions
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-4 max-w-4xl">
            {service.faqs.map((faq) => (
              <div
                key={faq.question}
                className="p-6 rounded-xl bg-white/[0.02] border border-white/5"
              >
                <h3 className="text-base font-semibold text-white mb-2 flex items-center gap-2">
                  <HelpCircle className="w-4 h-4 text-sky-400 shrink-0" />
                  <span>{faq.question}</span>
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal pl-6">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* 9. Contact / Consultation CTA */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
          <div className="p-8 sm:p-12 rounded-2xl bg-gradient-to-r from-sky-950/40 via-[#0E131F] to-[#0E131F] border border-sky-500/30 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="max-w-2xl">
              <h3 className="text-2xl font-bold text-white">
                Ready to scope your {service.title} system?
              </h3>
              <p className="mt-2 text-xs sm:text-sm text-slate-300 leading-relaxed font-normal">
                Speak directly with a systems architect. We review your requirements and outline a concrete
                technical implementation plan with fixed milestones.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => setIsModalOpen(true)}
                className="px-6 py-3 rounded-lg bg-sky-500 hover:bg-sky-400 text-white font-semibold text-xs transition-all shadow-lg shadow-sky-500/20 cursor-pointer"
              >
                Book Architecture Consultation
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
        initialTopic={`${service.title} Architecture Consultation`}
      />
    </div>
  );
}

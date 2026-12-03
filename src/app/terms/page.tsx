'use client';

import React, { useState } from 'react';
import Navbar from '@/components/apex/Navbar';
import Footer from '@/components/apex/Footer';
import OperationalAuditModal from '@/components/apex/OperationalAuditModal';
import { BRAND_INFO } from '@/data/apexData';
import { FileText, CheckCircle2, Lock } from 'lucide-react';

export default function TermsPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-transparent text-[#0F172A] flex flex-col font-sans selection:bg-[#2563EB] selection:text-white">
      <Navbar onOpenConsultationModal={() => setIsModalOpen(true)} />

      <main className="flex-1 pt-28 md:pt-36 pb-20">
        <div className="relative py-12 md:py-16 border-b border-slate-200/80">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="p-7 rounded-2xl bg-white/88 backdrop-blur-md border border-slate-200 shadow-sm">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-xs font-semibold text-[#2563EB] mb-4">
                <FileText className="w-3.5 h-3.5" />
                <span>Institutional Master Services Agreement (MSA)</span>
              </div>
              <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0F172A]">
                Terms of Engagement &amp; Service Standards
              </h1>
              <p className="mt-3 text-sm sm:text-base text-[#475569] leading-relaxed">
                Last updated: January 2026. These terms govern all technical advisory, custom platform
                engineering, voice telephony deployment, and system integration contracts executed by{' '}
                {BRAND_INFO.name}.
              </p>
            </div>
          </div>
        </div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="space-y-8 text-sm text-[#334155] leading-relaxed">
            <div className="p-6 bg-white/90 backdrop-blur-md border border-slate-200 rounded-2xl shadow-xs">
              <h2 className="text-lg font-bold text-[#0F172A] flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-[#059669]" />
                <span>1. Intellectual Property &amp; 100% Client Code Ownership</span>
              </h2>
              <p className="mt-2.5 text-[#475569]">
                Upon full payment of agreed milestone deliverables, all custom source code, documentation,
                database schemas, scripts, and configuration files developed specifically for the client
                are transferred with 100% unrestricted intellectual property ownership to the client.
              </p>
              <ul className="mt-3 space-y-1.5 list-disc list-inside text-xs text-[#334155]">
                <li>Complete root access transferred to client-owned GitHub, GitLab, or cloud accounts.</li>
                <li>Zero proprietary runtime locks, recurring seat penalties, or hostage software dependencies.</li>
                <li>Client retains full rights to modify, re-deploy, or re-license all deliverable code.</li>
              </ul>
            </div>

            <div className="p-6 bg-white/90 backdrop-blur-md border border-slate-200 rounded-2xl shadow-xs">
              <h2 className="text-lg font-bold text-[#0F172A]">
                2. Scope Boundaries &amp; Milestone Acceptance Testing
              </h2>
              <p className="mt-2.5 text-[#475569]">
                Every engineering sprint is governed by an explicit Statement of Work (SOW). Work is
                delivered into staging environments where the client team participates in acceptance testing
                before production cutover.
              </p>
              <p className="mt-2 text-xs text-[#475569]">
                Any requested changes outside the defined boundary RFC are scoped as a secondary sprint
                with mutual written sign-off, ensuring timeline and budget determinism.
              </p>
            </div>

            <div className="p-6 bg-white/90 backdrop-blur-md border border-slate-200 rounded-2xl shadow-xs">
              <h2 className="text-lg font-bold text-[#0F172A]">
                3. Service Level Agreements &amp; Telephony Performance
              </h2>
              <p className="mt-2.5 text-[#475569]">
                For deployed autonomous voice telephony pipelines and web platform infrastructure:
              </p>
              <ul className="mt-3 space-y-1.5 list-disc list-inside text-xs text-[#334155]">
                <li><strong>Voice Pipeline Latency:</strong> Engineered for median sub-480ms speech synthesis response.</li>
                <li><strong>Edge Platform Availability:</strong> Target 99.95% uptime baseline across global edge nodes.</li>
                <li><strong>Human Escalation Fallback:</strong> Automatic warm-transfer to designated client telephone trunks in the event of telecom jitter or caller escalation.</li>
              </ul>
            </div>

            <div className="p-6 bg-white/90 backdrop-blur-md border border-slate-200 rounded-2xl shadow-xs">
              <h2 className="text-lg font-bold text-[#0F172A] flex items-center gap-2">
                <Lock className="w-4 h-4 text-[#2563EB]" />
                <span>4. Confidentiality, Non-Disclosure &amp; HIPAA BAA</span>
              </h2>
              <p className="mt-2.5 text-[#475569]">
                We maintain strict institutional confidentiality over all proprietary business logic,
                customer data, and strategic roadmaps. For healthcare and clinical engagements, a formal
                Business Associate Agreement (BAA) is executed prior to any EHR or patient data touchpoint.
              </p>
            </div>

            <div className="p-6 bg-white/90 backdrop-blur-md border border-slate-200 rounded-2xl shadow-xs">
              <h2 className="text-lg font-bold text-[#0F172A]">
                5. 30-Day Post-Deployment Engineering Warranty
              </h2>
              <p className="mt-2.5 text-[#475569]">
                Every production deployment includes a dedicated 30-day warranty period during which our
                senior engineers remediate any software defects or workflow errors reported within the
                accepted scope at zero additional cost.
              </p>
            </div>
          </div>

          <div className="mt-10 p-6 bg-white/92 backdrop-blur-md border border-slate-200 rounded-2xl shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <div className="font-bold text-sm text-[#0F172A]">Have questions regarding legal terms?</div>
              <div className="text-xs text-[#475569]">Our legal and systems council is available to review standard MSAs.</div>
            </div>
            <a href="/contact" className="btn-institutional-primary text-xs px-4 py-2">
              Contact Legal Council
            </a>
          </div>
        </div>
      </main>

      <Footer onOpenConsultationModal={() => setIsModalOpen(true)} />

      <OperationalAuditModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  );
}

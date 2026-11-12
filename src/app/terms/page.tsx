'use client';

import React, { useState } from 'react';
import Navbar from '@/components/apex/Navbar';
import Footer from '@/components/apex/Footer';
import OperationalAuditModal from '@/components/apex/OperationalAuditModal';
import { BRAND_INFO } from '@/data/apexData';
import { ShieldCheck, FileText, CheckCircle2, Lock, ArrowRight } from 'lucide-react';

export default function TermsPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#0D0F12] text-[#F3F4F6] flex flex-col font-sans selection:bg-[#2563EB] selection:text-white">
      <Navbar onOpenConsultationModal={() => setIsModalOpen(true)} />

      <main className="flex-1 pt-36 md:pt-44 pb-20">
        {/* Header */}
        <div className="relative py-14 md:py-20 border-b border-[#232730] bg-[#101318]">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-[#14171D] border border-[#232730] text-xs font-medium text-[#3B82F6] mb-4">
              <FileText className="w-3.5 h-3.5" />
              <span>Institutional Master Services Agreement (MSA)</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#F3F4F6]">
              Terms of Engagement &amp; Service Standards
            </h1>
            <p className="mt-3 text-sm sm:text-base text-[#9CA3AF] leading-relaxed">
              Last updated: January 2026. These terms govern all technical advisory, custom platform
              engineering, voice telephony deployment, and system integration contracts executed by
              {BRAND_INFO.name}.
            </p>
          </div>
        </div>

        {/* Content Body */}
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <div className="prose prose-invert max-w-none space-y-10 text-sm text-[#D1D5DB] leading-relaxed">
            {/* Section 1: IP & Root Ownership */}
            <div className="p-6 bg-[#14171D] border border-[#232730] rounded-sm">
              <h2 className="text-lg font-bold text-[#F3F4F6] flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-[#10B981]" />
                <span>1. Intellectual Property &amp; 100% Client Code Ownership</span>
              </h2>
              <p className="mt-2.5 text-[#9CA3AF]">
                Upon full payment of agreed milestone deliverables, all custom source code, documentation,
                database schemas, scripts, and configuration files developed specifically for the client
                are transferred with 100% unrestricted intellectual property ownership to the client.
              </p>
              <ul className="mt-3 space-y-1.5 list-disc list-inside text-xs text-[#D1D5DB]">
                <li>Complete root access transferred to client-owned GitHub, GitLab, or cloud accounts.</li>
                <li>Zero proprietary runtime locks, recurring seat penalties, or hostage software dependencies.</li>
                <li>Client retains full rights to modify, re-deploy, or re-license all deliverable code.</li>
              </ul>
            </div>

            {/* Section 2: Fixed Scope & Milestone Acceptance */}
            <div className="p-6 bg-[#14171D] border border-[#232730] rounded-sm">
              <h2 className="text-lg font-bold text-[#F3F4F6]">
                2. Scope Boundaries &amp; Milestone Acceptance Testing
              </h2>
              <p className="mt-2.5 text-[#9CA3AF]">
                Every engineering sprint is governed by an explicit Statement of Work (SOW). Work is
                delivered into staging environments where the client team participates in acceptance testing
                before production cutover.
              </p>
              <p className="mt-2 text-xs text-[#9CA3AF]">
                Any requested changes outside the defined boundary RFC are scoped as a secondary sprint
                with mutual written sign-off, ensuring timeline and budget determinism.
              </p>
            </div>

            {/* Section 3: Telephony & SLA Commitments */}
            <div className="p-6 bg-[#14171D] border border-[#232730] rounded-sm">
              <h2 className="text-lg font-bold text-[#F3F4F6]">
                3. Service Level Agreements &amp; Telephony Performance
              </h2>
              <p className="mt-2.5 text-[#9CA3AF]">
                For deployed autonomous voice telephony pipelines and web platform infrastructure:
              </p>
              <ul className="mt-3 space-y-1.5 list-disc list-inside text-xs text-[#D1D5DB]">
                <li><strong>Voice Pipeline Latency:</strong> Engineered for median sub-480ms speech synthesis response.</li>
                <li><strong>Edge Platform Availability:</strong> Target 99.95% uptime baseline across global edge nodes.</li>
                <li><strong>Human Escalation Fallback:</strong> Automatic warm-transfer to designated client telephone trunks in the event of telecom jitter or caller escalation.</li>
              </ul>
            </div>

            {/* Section 4: Confidentiality & BAA */}
            <div className="p-6 bg-[#14171D] border border-[#232730] rounded-sm">
              <h2 className="text-lg font-bold text-[#F3F4F6] flex items-center gap-2">
                <Lock className="w-4 h-4 text-[#3B82F6]" />
                <span>4. Confidentiality, Non-Disclosure &amp; HIPAA BAA</span>
              </h2>
              <p className="mt-2.5 text-[#9CA3AF]">
                We maintain strict institutional confidentiality over all proprietary business logic,
                customer data, and strategic roadmaps. For healthcare and clinical engagements, a formal
                Business Associate Agreement (BAA) is executed prior to any EHR or patient data touchpoint.
              </p>
            </div>

            {/* Section 5: Warranty */}
            <div className="p-6 bg-[#14171D] border border-[#232730] rounded-sm">
              <h2 className="text-lg font-bold text-[#F3F4F6]">
                5. 30-Day Post-Deployment Engineering Warranty
              </h2>
              <p className="mt-2.5 text-[#9CA3AF]">
                Every production deployment includes a dedicated 30-day warranty period during which our
                senior engineers remediate any software defects or workflow errors reported within the
                accepted scope at zero additional cost.
              </p>
            </div>
          </div>

          <div className="mt-12 p-6 bg-[#14171D] border border-[#232730] rounded flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <div className="font-bold text-sm text-[#F3F4F6]">Have questions regarding legal terms?</div>
              <div className="text-xs text-[#9CA3AF]">Our legal and systems council is available to review standard MSAs.</div>
            </div>
            <a
              href={`mailto:${BRAND_INFO.email}?subject=Legal%20and%20Terms%20Inquiry`}
              className="btn-institutional-primary text-xs px-4 py-2"
            >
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

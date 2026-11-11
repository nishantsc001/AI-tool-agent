'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Navbar from '@/components/apex/Navbar';
import Footer from '@/components/apex/Footer';
import OperationalAuditModal from '@/components/apex/OperationalAuditModal';
import { BRAND_INFO } from '@/data/apexData';
import { FileCheck, ShieldCheck, CheckCircle2, GitCommit, Download, ArrowRight, Lock } from 'lucide-react';

export default function ContractPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#0D0F12] text-[#F3F4F6] flex flex-col font-sans selection:bg-[#2563EB] selection:text-white">
      <Navbar onOpenConsultationModal={() => setIsModalOpen(true)} />

      <main className="flex-1 pt-28 md:pt-36 pb-20">
        {/* Header */}
        <div className="relative py-14 md:py-20 border-b border-[#232730] bg-[#101318]">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-[#14171D] border border-[#232730] text-xs font-medium text-[#60A5FA] mb-4">
              <FileCheck className="w-3.5 h-3.5" />
              <span>Standard Engineering Agreement &amp; SOW Framework</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#F3F4F6]">
              Client Engineering Contract &amp; SOW Standard
            </h1>
            <p className="mt-3 text-sm sm:text-base text-[#9CA3AF] leading-relaxed">
              We operate under transparent, fixed-scope engineering contracts. Every engagement
              defines explicit milestones, test acceptance criteria, and guaranteed root code transfer.
            </p>
          </div>
        </div>

        {/* Content Body */}
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <div className="space-y-10 text-sm text-[#D1D5DB]">
            {/* Core Contract Guarantee: 100% Root Repository Handover */}
            <div className="p-6 sm:p-8 bg-[#14171D] border-2 border-[#3B82F6]/60 rounded-sm">
              <div className="flex items-center gap-3 pb-4 border-b border-[#232730]">
                <div className="w-10 h-10 rounded bg-[#101522] border border-[#3B82F6] flex items-center justify-center text-[#3B82F6]">
                  <GitCommit className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-[#F3F4F6]">
                    Mandatory Root Code Ownership Clause (Article 4.1)
                  </h2>
                  <p className="text-xs text-[#34D399] font-medium">Standard on 100% of Apex &amp; Core Contracts</p>
                </div>
              </div>
              <p className="mt-4 text-[#D1D5DB] leading-relaxed">
                &quot;Upon completion of milestone acceptance, Consultant irrevocably assigns and
                transfers to Client all right, title, and interest in and to all custom software,
                repository commits, deployment pipelines, configuration scripts, and documentation
                created under this Statement of Work. Consultant shall retain zero proprietary runtime
                claims or captive licensing restrictions.&quot;
              </p>
            </div>

            {/* Contract Structure Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-6 bg-[#14171D] border border-[#232730] rounded-sm">
                <h3 className="text-base font-bold text-[#F3F4F6] flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#10B981]" />
                  <span>Phase 1: Scope &amp; Architecture RFC</span>
                </h3>
                <p className="mt-2 text-xs text-[#9CA3AF] leading-relaxed">
                  Before any build contract is finalized, both parties sign an explicit RFC defining
                  data entity schemas, API endpoints, telephony routing rules, and acceptance metrics.
                </p>
              </div>

              <div className="p-6 bg-[#14171D] border border-[#232730] rounded-sm">
                <h3 className="text-base font-bold text-[#F3F4F6] flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#10B981]" />
                  <span>Phase 2: Milestone Payment Schedule</span>
                </h3>
                <p className="mt-2 text-xs text-[#9CA3AF] leading-relaxed">
                  Payments are tied strictly to verified milestones (e.g., 50% upon project kickoff and
                  architecture sign-off, 50% upon staging verification and root repository transfer).
                </p>
              </div>

              <div className="p-6 bg-[#14171D] border border-[#232730] rounded-sm">
                <h3 className="text-base font-bold text-[#F3F4F6] flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#10B981]" />
                  <span>Phase 3: Acceptance Testing Period</span>
                </h3>
                <p className="mt-2 text-xs text-[#9CA3AF] leading-relaxed">
                  Clients receive a 10-business-day testing window in a production-identical staging
                  sandbox to verify latency bounds, call quality, and data sync integrity before sign-off.
                </p>
              </div>

              <div className="p-6 bg-[#14171D] border border-[#232730] rounded-sm">
                <h3 className="text-base font-bold text-[#F3F4F6] flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#10B981]" />
                  <span>Phase 4: 30-Day Warranty &amp; Handover</span>
                </h3>
                <p className="mt-2 text-xs text-[#9CA3AF] leading-relaxed">
                  Includes full root access handover, staff operational runbook documentation, and 30 days
                  of dedicated post-launch bug fixing and monitoring at no extra charge.
                </p>
              </div>
            </div>

            {/* Standard BAA Addendum */}
            <div className="p-6 bg-[#14171D] border border-[#232730] rounded-sm">
              <h3 className="text-base font-bold text-[#F3F4F6] flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#3B82F6]" />
                <span>Healthcare BAA &amp; Security Addendum</span>
              </h3>
              <p className="mt-2 text-xs text-[#9CA3AF] leading-relaxed">
                For dental groups, medical clinics, and healthcare practices, our standard contract
                incorporates the U.S. Department of Health and Human Services (HHS) Business Associate
                Agreement template with explicit provisions for Protected Health Information (PHI)
                safeguards.
              </p>
            </div>

            {/* CTA Box */}
            <div className="p-8 bg-[#14171D] border border-[#232730] rounded-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
              <div>
                <h4 className="text-lg font-bold text-[#F3F4F6]">
                  Ready to draft a Statement of Work for your project?
                </h4>
                <p className="text-xs text-[#9CA3AF] mt-1 max-w-lg">
                  Speak with our lead systems engineer to establish your timeline, budget, and
                  technical specifications.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setIsModalOpen(true)}
                className="btn-institutional-primary text-xs px-5 py-3 shrink-0"
              >
                <span>Schedule SOW Discussion</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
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

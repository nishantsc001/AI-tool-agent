'use client';

import React, { useState } from 'react';
import Navbar from '@/components/apex/Navbar';
import Footer from '@/components/apex/Footer';
import OperationalAuditModal from '@/components/apex/OperationalAuditModal';
import { FileCheck, ShieldCheck, CheckCircle2, GitCommit, ArrowRight } from 'lucide-react';

export default function ContractPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-transparent text-[#0F172A] flex flex-col font-sans selection:bg-[#2563EB] selection:text-white">
      <Navbar onOpenConsultationModal={() => setIsModalOpen(true)} />

      <main className="flex-1 pt-28 md:pt-36 pb-20">
        <div className="relative py-12 md:py-16 border-b border-slate-200/80">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="p-7 rounded-2xl bg-white/88 backdrop-blur-md border border-slate-200 shadow-sm">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-xs font-semibold text-[#2563EB] mb-4">
                <FileCheck className="w-3.5 h-3.5" />
                <span>Standard Engineering Agreement &amp; SOW Framework</span>
              </div>
              <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0F172A]">
                Client Engineering Contract &amp; SOW Standard
              </h1>
              <p className="mt-3 text-sm sm:text-base text-[#475569] leading-relaxed">
                We operate under transparent, fixed-scope engineering contracts. Every engagement
                defines explicit milestones, test acceptance criteria, and guaranteed root code transfer.
              </p>
            </div>
          </div>
        </div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="space-y-8 text-sm text-[#334155]">
            <div className="p-6 sm:p-8 bg-white/92 backdrop-blur-md border-2 border-blue-300 rounded-2xl shadow-sm">
              <div className="flex items-center gap-3 pb-4 border-b border-slate-200">
                <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-200 flex items-center justify-center text-[#2563EB]">
                  <GitCommit className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-[#0F172A]">
                    Mandatory Root Code Ownership Clause (Article 4.1)
                  </h2>
                  <p className="text-xs text-[#059669] font-semibold">Standard on 100% of Apex &amp; Core Contracts</p>
                </div>
              </div>
              <p className="mt-4 text-[#475569] leading-relaxed">
                &quot;Upon completion of milestone acceptance, Consultant irrevocably assigns and
                transfers to Client all right, title, and interest in and to all custom software,
                repository commits, deployment pipelines, configuration scripts, and documentation
                created under this Statement of Work. Consultant shall retain zero proprietary runtime
                claims or captive licensing restrictions.&quot;
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-6 bg-white/90 backdrop-blur-md border border-slate-200 rounded-2xl shadow-xs">
                <h3 className="text-base font-bold text-[#0F172A] flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#059669]" />
                  <span>Phase 1: Scope &amp; Architecture RFC</span>
                </h3>
                <p className="mt-2 text-xs text-[#475569] leading-relaxed">
                  Before any build contract is finalized, both parties sign an explicit RFC defining
                  data entity schemas, API endpoints, telephony routing rules, and acceptance metrics.
                </p>
              </div>

              <div className="p-6 bg-white/90 backdrop-blur-md border border-slate-200 rounded-2xl shadow-xs">
                <h3 className="text-base font-bold text-[#0F172A] flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#059669]" />
                  <span>Phase 2: Milestone Payment Schedule</span>
                </h3>
                <p className="mt-2 text-xs text-[#475569] leading-relaxed">
                  Payments are tied strictly to verified milestones (e.g., 50% upon project kickoff and
                  architecture sign-off, 50% upon staging verification and root repository transfer).
                </p>
              </div>

              <div className="p-6 bg-white/90 backdrop-blur-md border border-slate-200 rounded-2xl shadow-xs">
                <h3 className="text-base font-bold text-[#0F172A] flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#059669]" />
                  <span>Phase 3: Acceptance Testing Period</span>
                </h3>
                <p className="mt-2 text-xs text-[#475569] leading-relaxed">
                  Clients receive a 10-business-day testing window in a production-identical staging
                  sandbox to verify latency bounds, call quality, and data sync integrity before sign-off.
                </p>
              </div>

              <div className="p-6 bg-white/90 backdrop-blur-md border border-slate-200 rounded-2xl shadow-xs">
                <h3 className="text-base font-bold text-[#0F172A] flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#059669]" />
                  <span>Phase 4: 30-Day Warranty &amp; Handover</span>
                </h3>
                <p className="mt-2 text-xs text-[#475569] leading-relaxed">
                  Includes full root access handover, staff operational runbook documentation, and 30 days
                  of dedicated post-launch bug fixing and monitoring at no extra charge.
                </p>
              </div>
            </div>

            <div className="p-6 bg-white/90 backdrop-blur-md border border-slate-200 rounded-2xl shadow-xs">
              <h3 className="text-base font-bold text-[#0F172A] flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#2563EB]" />
                <span>Healthcare BAA &amp; Security Addendum</span>
              </h3>
              <p className="mt-2 text-xs text-[#475569] leading-relaxed">
                For dental groups, medical clinics, and healthcare practices, our standard contract
                incorporates the U.S. Department of Health and Human Services (HHS) Business Associate
                Agreement template with explicit provisions for Protected Health Information (PHI)
                safeguards.
              </p>
            </div>

            <div className="p-8 bg-white/92 backdrop-blur-md border border-slate-200 rounded-2xl shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
              <div>
                <h4 className="text-lg font-bold text-[#0F172A]">
                  Ready to draft a Statement of Work for your project?
                </h4>
                <p className="text-xs text-[#475569] mt-1 max-w-lg">
                  Speak with our lead systems engineer to establish your timeline, budget, and
                  technical specifications.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setIsModalOpen(true)}
                className="btn-institutional-primary text-xs px-5 py-3 shrink-0 cursor-pointer"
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

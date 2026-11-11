'use client';

import React, { useState } from 'react';
import Navbar from '@/components/apex/Navbar';
import Footer from '@/components/apex/Footer';
import OperationalAuditModal from '@/components/apex/OperationalAuditModal';
import { BRAND_INFO } from '@/data/apexData';
import { ShieldCheck, Lock, CheckCircle2, FileText, ArrowRight } from 'lucide-react';

export default function PrivacyPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#0D0F12] text-[#F3F4F6] flex flex-col font-sans selection:bg-[#2563EB] selection:text-white">
      <Navbar onOpenConsultationModal={() => setIsModalOpen(true)} />

      <main className="flex-1 pt-28 md:pt-36 pb-20">
        {/* Header */}
        <div className="relative py-14 md:py-20 border-b border-[#232730] bg-[#101318]">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-[#14171D] border border-[#232730] text-xs font-medium text-[#10B981] mb-4">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Enterprise Data Governance &amp; Security Dossier</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#F3F4F6]">
              Privacy Policy &amp; Data Governance
            </h1>
            <p className="mt-3 text-sm sm:text-base text-[#9CA3AF] leading-relaxed">
              Last updated: January 2026. This policy outlines how {BRAND_INFO.name} handles,
              isolates, and protects client data, clinical PHI, and telecommunications telemetry.
            </p>
          </div>
        </div>

        {/* Content Body */}
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <div className="prose prose-invert max-w-none space-y-10 text-sm text-[#D1D5DB] leading-relaxed">
            {/* Principle 1 */}
            <div className="p-6 bg-[#14171D] border border-[#232730] rounded-sm">
              <h2 className="text-lg font-bold text-[#F3F4F6] flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-[#10B981]" />
                <span>1. Zero Data Monetization &amp; Absolute Client Ownership</span>
              </h2>
              <p className="mt-2.5 text-[#9CA3AF]">
                {BRAND_INFO.name} does not sell, rent, monetize, or train generalized third-party
                models on client proprietary data or customer recordings. All database records,
                transcripts, and lead entries belong exclusively to the client.
              </p>
            </div>

            {/* Principle 2: HIPAA BAA */}
            <div className="p-6 bg-[#14171D] border border-[#232730] rounded-sm">
              <h2 className="text-lg font-bold text-[#F3F4F6]">
                2. HIPAA Compliance &amp; Business Associate Agreements (BAA)
              </h2>
              <p className="mt-2.5 text-[#9CA3AF]">
                For healthcare practices, dental clinics, and surgical centers, we execute formal
                HIPAA Business Associate Agreements prior to system deployment.
              </p>
              <ul className="mt-3 space-y-1.5 list-disc list-inside text-xs text-[#D1D5DB]">
                <li>All Protected Health Information (PHI) is isolated in HIPAA-compliant cloud partitions.</li>
                <li>Transcripts and voice audio packets are encrypted with AES-256 at rest and TLS 1.3 in transit.</li>
                <li>Automated audit logging records every database query and mutation for full HIPAA compliance verification.</li>
              </ul>
            </div>

            {/* Principle 3: SOC2 & Encryption */}
            <div className="p-6 bg-[#14171D] border border-[#232730] rounded-sm">
              <h2 className="text-lg font-bold text-[#F3F4F6] flex items-center gap-2">
                <Lock className="w-4 h-4 text-[#3B82F6]" />
                <span>3. SOC2 Type II Security Controls &amp; Data Isolation</span>
              </h2>
              <p className="mt-2.5 text-[#9CA3AF]">
                Our cloud infrastructure is architected under SOC2 Type II principles:
              </p>
              <ul className="mt-3 space-y-1.5 list-disc list-inside text-xs text-[#D1D5DB]">
                <li>Role-Based Access Control (RBAC) enforced via multi-factor authentication.</li>
                <li>Zero-trust API boundaries with HMAC cryptographic signature validation.</li>
                <li>Regular automated vulnerability scanning and continuous integration security audits.</li>
              </ul>
            </div>

            {/* Principle 4: Attribution & Hashing */}
            <div className="p-6 bg-[#14171D] border border-[#232730] rounded-sm">
              <h2 className="text-lg font-bold text-[#F3F4F6]">
                4. Server-Side Tracking &amp; Cryptographic SHA-256 Hashing
              </h2>
              <p className="mt-2.5 text-[#9CA3AF]">
                When deploying server-side Meta Conversions API (CAPI) or Google Ads Offline Conversion
                Tracking (OCT), all personally identifiable information (emails and phone numbers) is
                one-way hashed using cryptographic SHA-256 prior to transmission, ensuring privacy-safe
                ad optimization.
              </p>
            </div>

            {/* Principle 5: GDPR & Right to Erasure */}
            <div className="p-6 bg-[#14171D] border border-[#232730] rounded-sm">
              <h2 className="text-lg font-bold text-[#F3F4F6]">
                5. GDPR &amp; CCPA Rights / Data Erasure
              </h2>
              <p className="mt-2.5 text-[#9CA3AF]">
                Clients have the right to request full export or permanent cryptographic deletion of
                all staging logs, test records, and operational telemetry upon project completion.
              </p>
            </div>
          </div>

          <div className="mt-12 p-6 bg-[#14171D] border border-[#232730] rounded flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <div className="font-bold text-sm text-[#F3F4F6]">Need a signed BAA or Security Whitepaper?</div>
              <div className="text-xs text-[#9CA3AF]">Our security team dispatches compliance packages under mutual NDA.</div>
            </div>
            <a
              href={`mailto:${BRAND_INFO.email}?subject=Security%20and%20BAA%20Request`}
              className="btn-institutional-primary text-xs px-4 py-2"
            >
              Request Security Dossier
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

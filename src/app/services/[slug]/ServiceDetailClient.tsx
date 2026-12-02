'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Navbar from '@/components/apex/Navbar';
import Footer from '@/components/apex/Footer';
import OperationalAuditModal from '@/components/apex/OperationalAuditModal';
import { SERVICES, BRAND_INFO } from '@/data/apexData';
import { useDemoAccess } from '@/components/apex/DemoAccessProvider';
import { ArrowRight, CheckCircle2, ShieldCheck, ArrowLeft, Check, Code2, Server, Clock, ChevronRight, PhoneCall } from 'lucide-react';

interface ServiceDetailClientProps {
  slug: string;
}

export default function ServiceDetailClient({ slug }: ServiceDetailClientProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { isUnlocked, openDemoModal } = useDemoAccess();

  const service = SERVICES.find((s) => s.id === slug) || SERVICES[0];

  return (
    <div className="min-h-screen bg-[#0D0F12] text-[#F3F4F6] flex flex-col font-sans selection:bg-[#2563EB] selection:text-white">
      <Navbar onOpenConsultationModal={() => setIsModalOpen(true)} />

      <main className="flex-1 pt-36 md:pt-44 pb-20">
        {/* Breadcrumb & Hero */}
        <div className="relative py-16 md:py-20 border-b border-[#232730] overflow-hidden bg-[#0D0F12]">
          <div className="absolute inset-0 z-0 pointer-events-none">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={service.imageUrl}
              alt={service.imageAlt}
              className="w-full h-full object-cover opacity-35"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0D0F12] via-[#0D0F12]/85 to-transparent" />
          </div>

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Breadcrumb */}
            <div className="flex items-center gap-2 text-xs text-[#9CA3AF] mb-6">
              <Link href="/" className="hover:text-white transition-colors">Home</Link>
              <ChevronRight className="w-3.5 h-3.5 text-[#6B7280]" />
              <Link href="/services" className="hover:text-white transition-colors">Services</Link>
              <ChevronRight className="w-3.5 h-3.5 text-[#6B7280]" />
              <span className="text-[#F3F4F6]">{service.title}</span>
            </div>

            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-[#14171D] border border-[#232730] text-xs font-medium text-[#3B82F6] mb-4">
                <span>{service.category}</span>
              </div>
              <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#F3F4F6]">
                {service.title}
              </h1>
              <p className="mt-4 text-base sm:text-lg text-[#D1D5DB] leading-relaxed">
                {service.description}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(true)}
                  className="btn-institutional-primary text-sm px-6 py-3 cursor-pointer"
                >
                  <span>Scope This System</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                {isUnlocked ? (
                  <a
                    href={`tel:${BRAND_INFO.phone}`}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-sm bg-[#10B981]/10 border border-[#10B981]/35 text-sm font-semibold text-[#10B981] hover:bg-[#10B981]/20 hover:text-white transition-colors"
                  >
                    <PhoneCall className="w-4 h-4 shrink-0" />
                    <span>Call Live AI Demo: {BRAND_INFO.phoneDisplay}</span>
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => openDemoModal(`service-hero-${service.id}`)}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-sm bg-[#10B981]/10 border border-[#10B981]/35 text-sm font-semibold text-[#10B981] hover:bg-[#10B981]/20 hover:text-white transition-colors cursor-pointer"
                  >
                    <PhoneCall className="w-4 h-4 shrink-0" />
                    <span>Unlock Live AI Demo Call</span>
                  </button>
                )}

                <Link
                  href="/services"
                  className="btn-institutional-secondary text-sm px-5 py-3 flex items-center gap-2"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back to All Services</span>
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Deep Dive Content Section */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Left Main Specifications (8 cols) */}
            <div className="lg:col-span-8 space-y-12">
              <div>
                <h2 className="text-2xl font-bold text-[#F3F4F6]">
                  Architectural Scope &amp; Deliverables
                </h2>
                <p className="mt-3 text-sm text-[#9CA3AF] leading-relaxed">
                  Our engineering teams deliver production-grade systems without proprietary lock-in.
                  Here is what is included in every deployment of this capability:
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
                  {service.benefits.map((benefit, idx) => (
                    <div key={idx} className="p-4 bg-[#14171D] border border-[#232730] rounded">
                      <div className="flex items-center gap-2 text-xs font-semibold text-[#10B981] mb-1.5">
                        <CheckCircle2 className="w-4 h-4 shrink-0" />
                        <span>Core Deliverable #{idx + 1}</span>
                      </div>
                      <p className="text-xs sm:text-sm text-[#D1D5DB] leading-relaxed">
                        {benefit}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Engineering Standards */}
              <div className="p-6 sm:p-8 bg-[#14171D] border border-[#232730] rounded-sm">
                <h3 className="text-lg font-bold text-[#F3F4F6] mb-4">
                  Engineering Standards &amp; SLA Commitment
                </h3>
                <div className="space-y-3 text-xs sm:text-sm text-[#9CA3AF]">
                  <div className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#34D399] shrink-0 mt-0.5" />
                    <span><strong>100% Client Code Ownership:</strong> Root GitHub/GitLab repository transferred to client admin with full documentation.</span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#34D399] shrink-0 mt-0.5" />
                    <span><strong>SOC2 &amp; HIPAA Baseline:</strong> Complete data isolation, TLS 1.3 transport, and AES-256 rest encryption.</span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#34D399] shrink-0 mt-0.5" />
                    <span><strong>Sub-Second Response Guarantee:</strong> Performance latency benchmarked in staging under load testing before launch.</span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#34D399] shrink-0 mt-0.5" />
                    <span><strong>30-Day Post-Launch Warranty:</strong> Dedicated senior engineer support and monitoring included.</span>
                  </div>
                </div>
              </div>

              {/* Technologies Used */}
              <div>
                <h3 className="text-lg font-bold text-[#F3F4F6] mb-3">
                  Underlying Technology Stack
                </h3>
                <div className="flex flex-wrap gap-2">
                  {service.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1.5 bg-[#14171D] border border-[#232730] text-xs text-[#F3F4F6] rounded"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Sticky Sidebar (4 cols) */}
            <div className="lg:col-span-4 space-y-6">
              <div className="p-6 bg-[#14171D] border border-[#232730] rounded-sm space-y-4">
                <div className="text-xs font-semibold text-[#6B7280] uppercase tracking-wider">
                  Typical Engagement Terms
                </div>

                <div className="border-b border-[#232730] pb-3">
                  <div className="text-xs text-[#9CA3AF]">Delivery Timeline</div>
                  <div className="text-base font-bold text-[#F3F4F6] mt-0.5">1 to 3 Weeks</div>
                </div>

                <div className="border-b border-[#232730] pb-3">
                  <div className="text-xs text-[#9CA3AF]">Repository Transfer</div>
                  <div className="text-base font-bold text-[#34D399] mt-0.5">100% Root Ownership</div>
                </div>

                <div className="border-b border-[#232730] pb-3">
                  <div className="text-xs text-[#9CA3AF]">Compliance Baseline</div>
                  <div className="text-base font-bold text-[#60A5FA] mt-0.5">HIPAA BAA &amp; SOC2</div>
                </div>

                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(true)}
                    className="w-full btn-institutional-primary text-xs py-3"
                  >
                    <span>Request Engineering Scope</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                  <div className="text-[11px] text-[#6B7280] text-center mt-2">
                    Direct call with a systems architect.
                  </div>
                </div>
              </div>

              <div className="p-6 bg-[#14171D] border border-[#232730] rounded-sm">
                <div className="text-xs font-semibold text-[#F3F4F6] mb-2">
                  Have Technical Questions?
                </div>
                <p className="text-xs text-[#9CA3AF] leading-relaxed mb-4">
                  Call our technical desk directly to discuss endpoints, database schemas, or
                  latency requirements.
                </p>
                {isUnlocked ? (
                  <a
                    href={`tel:${BRAND_INFO.phone}`}
                    className="text-xs font-semibold text-[#3B82F6] hover:underline block"
                  >
                    Direct: {BRAND_INFO.phoneDisplay}
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => openDemoModal(`service-sidebar-${service.id}`)}
                    className="text-xs font-semibold text-[#3B82F6] hover:underline block cursor-pointer"
                  >
                    Unlock Direct Demo Line →
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer onOpenConsultationModal={() => setIsModalOpen(true)} />

      <OperationalAuditModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        defaultTopic={service.title}
      />
    </div>
  );
}

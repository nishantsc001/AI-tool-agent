'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Navbar from '@/components/apex/Navbar';
import Footer from '@/components/apex/Footer';
import OperationalAuditModal from '@/components/apex/OperationalAuditModal';
import { SERVICES, BRAND_INFO } from '@/data/apexData';
import { useDemoAccess } from '@/components/apex/DemoAccessProvider';
import { ArrowRight, CheckCircle2, ArrowLeft, Check, ChevronRight, PhoneCall } from 'lucide-react';

interface ServiceDetailClientProps {
  slug: string;
}

export default function ServiceDetailClient({ slug }: ServiceDetailClientProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { isUnlocked, openDemoModal } = useDemoAccess();

  const service = SERVICES.find((s) => s.id === slug) || SERVICES[0];

  return (
    <div className="min-h-screen bg-transparent text-[#0F172A] flex flex-col font-sans selection:bg-[#2563EB] selection:text-white">
      <Navbar onOpenConsultationModal={() => setIsModalOpen(true)} />

      <main className="flex-1 pt-28 md:pt-36 pb-20">
        {/* Breadcrumb & Hero */}
        <div className="relative py-14 md:py-16 border-b border-slate-200/80 overflow-hidden">
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-2 text-xs text-[#64748B] mb-6">
              <Link href="/" className="hover:text-[#0F172A] transition-colors">Home</Link>
              <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
              <Link href="/services" className="hover:text-[#0F172A] transition-colors">Services</Link>
              <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
              <span className="text-[#0F172A] font-medium">{service.title}</span>
            </div>

            <div className="max-w-3xl p-7 sm:p-9 rounded-2xl bg-white/90 backdrop-blur-md border border-slate-200 shadow-sm">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-xs font-semibold text-[#2563EB] mb-4">
                <span>{service.category}</span>
              </div>
              <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#0F172A]">
                {service.title}
              </h1>
              <p className="mt-4 text-base sm:text-lg text-[#475569] leading-relaxed">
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
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-emerald-50 border border-emerald-300 text-sm font-semibold text-[#059669] hover:bg-emerald-100 transition-colors"
                  >
                    <PhoneCall className="w-4 h-4 shrink-0" />
                    <span>Call Live AI Demo: {BRAND_INFO.phoneDisplay}</span>
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => openDemoModal(`service-hero-${service.id}`)}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-emerald-50 border border-emerald-300 text-sm font-semibold text-[#059669] hover:bg-emerald-100 transition-colors cursor-pointer"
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
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-8 space-y-10">
              <div>
                <h2 className="text-2xl font-bold text-[#0F172A]">
                  Architectural Scope &amp; Deliverables
                </h2>
                <p className="mt-3 text-sm text-[#475569] leading-relaxed">
                  Our engineering teams deliver production-grade systems without proprietary lock-in.
                  Here is what is included in every deployment of this capability:
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
                  {service.benefits.map((benefit, idx) => (
                    <div key={idx} className="p-5 bg-white/90 backdrop-blur-md border border-slate-200 rounded-xl shadow-xs">
                      <div className="flex items-center gap-2 text-xs font-semibold text-[#059669] mb-1.5">
                        <CheckCircle2 className="w-4 h-4 shrink-0" />
                        <span>Core Deliverable #{idx + 1}</span>
                      </div>
                      <p className="text-xs sm:text-sm text-[#334155] leading-relaxed">
                        {benefit}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-6 sm:p-8 bg-white/90 backdrop-blur-md border border-slate-200 rounded-2xl shadow-xs">
                <h3 className="text-lg font-bold text-[#0F172A] mb-4">
                  Engineering Standards &amp; SLA Commitment
                </h3>
                <div className="space-y-3 text-xs sm:text-sm text-[#475569]">
                  <div className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#059669] shrink-0 mt-0.5" />
                    <span><strong className="text-[#0F172A]">100% Client Code Ownership:</strong> Root GitHub/GitLab repository transferred to client admin with full documentation.</span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#059669] shrink-0 mt-0.5" />
                    <span><strong className="text-[#0F172A]">SOC2 &amp; HIPAA Baseline:</strong> Complete data isolation, TLS 1.3 transport, and AES-256 rest encryption.</span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#059669] shrink-0 mt-0.5" />
                    <span><strong className="text-[#0F172A]">Sub-Second Response Guarantee:</strong> Performance latency benchmarked in staging under load testing before launch.</span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#059669] shrink-0 mt-0.5" />
                    <span><strong className="text-[#0F172A]">30-Day Post-Launch Warranty:</strong> Dedicated senior engineer support and monitoring included.</span>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-bold text-[#0F172A] mb-3">
                  Underlying Technology Stack
                </h3>
                <div className="flex flex-wrap gap-2">
                  {service.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1.5 bg-white/90 border border-slate-200 text-xs font-medium text-[#0F172A] rounded-lg"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-4 space-y-6">
              <div className="p-6 bg-white/92 backdrop-blur-md border border-slate-200 rounded-2xl shadow-sm space-y-4">
                <div className="text-xs font-semibold text-[#64748B] uppercase tracking-wider">
                  Typical Engagement Terms
                </div>

                <div className="border-b border-slate-200 pb-3">
                  <div className="text-xs text-[#64748B]">Delivery Timeline</div>
                  <div className="text-base font-bold text-[#0F172A] mt-0.5">1 to 3 Weeks</div>
                </div>

                <div className="border-b border-slate-200 pb-3">
                  <div className="text-xs text-[#64748B]">Repository Transfer</div>
                  <div className="text-base font-bold text-[#059669] mt-0.5">100% Root Ownership</div>
                </div>

                <div className="border-b border-slate-200 pb-3">
                  <div className="text-xs text-[#64748B]">Compliance Baseline</div>
                  <div className="text-base font-bold text-[#2563EB] mt-0.5">HIPAA BAA &amp; SOC2</div>
                </div>

                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(true)}
                    className="w-full btn-institutional-primary text-xs py-3 cursor-pointer"
                  >
                    <span>Request Engineering Scope</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                  <div className="text-[11px] text-[#64748B] text-center mt-2">
                    Direct call with a systems architect.
                  </div>
                </div>
              </div>

              <div className="p-6 bg-white/92 backdrop-blur-md border border-slate-200 rounded-2xl shadow-xs">
                <div className="text-xs font-semibold text-[#0F172A] mb-2">
                  Have Technical Questions?
                </div>
                <p className="text-xs text-[#475569] leading-relaxed mb-4">
                  Call our technical desk directly to discuss endpoints, database schemas, or
                  latency requirements.
                </p>
                {isUnlocked ? (
                  <a
                    href={`tel:${BRAND_INFO.phone}`}
                    className="text-xs font-semibold text-[#2563EB] hover:underline block"
                  >
                    Direct: {BRAND_INFO.phoneDisplay}
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => openDemoModal(`service-sidebar-${service.id}`)}
                    className="text-xs font-semibold text-[#2563EB] hover:underline block cursor-pointer"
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

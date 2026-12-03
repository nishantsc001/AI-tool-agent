'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Navbar from '@/components/apex/Navbar';
import Footer from '@/components/apex/Footer';
import OperationalAuditModal from '@/components/apex/OperationalAuditModal';
import { SERVICES } from '@/data/apexData';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

export default function ServicesPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedTopic, setSelectedTopic] = useState<string | undefined>(undefined);

  const handleOpenModal = (topic?: string) => {
    setSelectedTopic(topic);
    setIsModalOpen(true);
  };

  const serviceSlugs: Record<string, string> = {
    'web-platforms': 'web-platforms',
    'voice-telephony': 'voice-telephony',
    'crm-database': 'crm-database',
    'attribution-engineering': 'attribution-engineering',
  };

  return (
    <div className="min-h-screen bg-transparent text-[#0F172A] flex flex-col font-sans selection:bg-[#2563EB] selection:text-white">
      <Navbar onOpenConsultationModal={() => handleOpenModal()} />

      <main className="flex-1 pt-28 md:pt-36 pb-20">
        {/* Services Hero Banner */}
        <div className="relative py-14 md:py-20 border-b border-slate-200/80 overflow-hidden">
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl p-7 sm:p-9 rounded-2xl bg-white/88 backdrop-blur-md border border-slate-200 shadow-sm">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-xs font-semibold text-[#2563EB] mb-4">
                <span>Enterprise Engineering Capabilities</span>
              </div>
              <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#0F172A]">
                Digital Engineering Services &amp; Systems Architecture
              </h1>
              <p className="mt-4 text-base sm:text-lg text-[#475569] leading-relaxed">
                We build durable, high-impact digital systems for growing companies. From modern
                headless platforms to 24/7 AI voice telephony and CRM synchronization, every project
                is delivered with complete root code ownership and enterprise SLAs.
              </p>
            </div>
          </div>
        </div>

        {/* Detailed Services Grid */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <div className="space-y-12">
            {SERVICES.map((service, index) => {
              const isEven = index % 2 === 0;
              const slug = serviceSlugs[service.id] || 'web-platforms';

              return (
                <div
                  key={service.id}
                  id={service.id}
                  className={`bg-white/92 backdrop-blur-md border border-slate-200 rounded-2xl overflow-hidden flex flex-col shadow-sm ${
                    isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'
                  }`}
                >
                  <div className="lg:w-1/2 relative min-h-[260px] lg:min-h-full bg-slate-100">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={service.imageUrl}
                      alt={service.imageAlt}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-white/75 via-transparent to-transparent" />
                  </div>

                  <div className="lg:w-1/2 p-6 sm:p-10 flex flex-col justify-between">
                    <div>
                      <div className="text-xs font-semibold text-[#2563EB] uppercase tracking-wider">
                        {service.category}
                      </div>

                      <h2 className="text-2xl sm:text-3xl font-bold text-[#0F172A] mt-1.5">
                        {service.title}
                      </h2>

                      <p className="mt-3 text-sm sm:text-base text-[#475569] leading-relaxed">
                        {service.description}
                      </p>

                      <div className="mt-6 space-y-2.5">
                        <div className="text-xs font-semibold text-[#64748B] uppercase tracking-wider">
                          Key Capabilities &amp; Features:
                        </div>
                        {service.benefits.map((benefit, idx) => (
                          <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#334155]">
                            <CheckCircle2 className="w-4 h-4 text-[#059669] shrink-0 mt-0.5" />
                            <span>{benefit}</span>
                          </div>
                        ))}
                      </div>

                      <div className="mt-6 pt-4 border-t border-slate-100 flex flex-wrap gap-2">
                        {service.techStack.map((tech) => (
                          <span
                            key={tech}
                            className="px-2.5 py-1 bg-slate-100 border border-slate-200 text-xs text-[#475569] rounded-md"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-8 pt-6 border-t border-slate-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                      <div className="text-xs text-[#059669] font-semibold">
                        Typical Outcome: {service.typicalOutcome}
                      </div>

                      <div className="flex items-center gap-3">
                        <Link
                          href={`/services/${slug}`}
                          className="btn-institutional-secondary text-xs px-4 py-2"
                        >
                          Deep-Dive Specs
                        </Link>

                        <button
                          type="button"
                          onClick={() => handleOpenModal(service.title)}
                          className="btn-institutional-primary text-xs px-4 py-2 cursor-pointer"
                        >
                          <span>Inquire Now</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-16 p-8 sm:p-10 bg-white/92 backdrop-blur-md border border-slate-200 rounded-2xl shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <h3 className="text-2xl font-bold text-[#0F172A]">
                Need a tailored engineering architecture?
              </h3>
              <p className="text-sm text-[#475569] mt-1.5 max-w-2xl leading-relaxed">
                We evaluate your existing infrastructure, data models, and team workflows to design
                a custom build proposal with guaranteed fixed scope and root code ownership.
              </p>
            </div>

            <button
              type="button"
              onClick={() => handleOpenModal('Custom Architecture Scope')}
              className="btn-institutional-primary text-sm px-6 py-3 shrink-0 cursor-pointer"
            >
              <span>Schedule a Technical Review</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </main>

      <Footer onOpenConsultationModal={() => handleOpenModal()} />

      <OperationalAuditModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        defaultTopic={selectedTopic}
      />
    </div>
  );
}

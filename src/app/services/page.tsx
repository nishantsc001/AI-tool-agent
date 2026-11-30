'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Navbar from '@/components/apex/Navbar';
import Footer from '@/components/apex/Footer';
import OperationalAuditModal from '@/components/apex/OperationalAuditModal';
import { SERVICES, BRAND_INFO } from '@/data/apexData';
import { ArrowRight, CheckCircle2, ShieldCheck, Zap, Globe, PhoneCall, Database, TrendingUp } from 'lucide-react';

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
    <div className="min-h-screen bg-[#0D0F12] text-[#F3F4F6] flex flex-col font-sans selection:bg-[#2563EB] selection:text-white">
      <Navbar onOpenConsultationModal={() => handleOpenModal()} />

      <main className="flex-1 pt-36 md:pt-44 pb-20">
        {/* Services Page Hero Banner */}
        <div className="relative py-16 md:py-24 border-b border-[#232730] overflow-hidden bg-[#0D0F12]">
          <div className="absolute inset-0 z-0 pointer-events-none">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1800&q=80"
              alt="Apex & Core Systems Architecture"
              className="w-full h-full object-cover opacity-35"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0D0F12] via-[#0D0F12]/90 to-transparent" />
          </div>

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#14171D] border border-[#232730] text-xs font-medium text-[#3B82F6] mb-4">
                <span>Enterprise Engineering Capabilities</span>
              </div>
              <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#F3F4F6]">
                Digital Engineering Services &amp; Systems Architecture
              </h1>
              <p className="mt-4 text-base sm:text-lg text-[#D1D5DB] leading-relaxed">
                We build durable, high-impact digital systems for growing companies. From modern
                headless platforms to 24/7 AI voice telephony and CRM synchronization, every project
                is delivered with complete root code ownership and enterprise SLAs.
              </p>
            </div>
          </div>
        </div>

        {/* Detailed Services Grid */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="space-y-16">
            {SERVICES.map((service, index) => {
              const isEven = index % 2 === 0;
              const slug = serviceSlugs[service.id] || 'web-platforms';

              return (
                <div
                  key={service.id}
                  id={service.id}
                  className={`bg-[#14171D] border border-[#232730] rounded-sm overflow-hidden flex flex-col ${
                    isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'
                  }`}
                >
                  {/* Photo Column */}
                  <div className="lg:w-1/2 relative min-h-[280px] lg:min-h-full bg-[#101318]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={service.imageUrl}
                      alt={service.imageAlt}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-[#14171D]/90 via-transparent to-transparent" />
                  </div>

                  {/* Content Column */}
                  <div className="lg:w-1/2 p-6 sm:p-10 flex flex-col justify-between">
                    <div>
                      <div className="text-xs font-semibold text-[#3B82F6] uppercase tracking-wider">
                        {service.category}
                      </div>

                      <h2 className="text-2xl sm:text-3xl font-bold text-[#F3F4F6] mt-1.5">
                        {service.title}
                      </h2>

                      <p className="mt-3 text-sm sm:text-base text-[#9CA3AF] leading-relaxed">
                        {service.description}
                      </p>

                      <div className="mt-6 space-y-2.5">
                        <div className="text-xs font-semibold text-[#D1D5DB] uppercase tracking-wider">
                          Key Capabilities &amp; Features:
                        </div>
                        {service.benefits.map((benefit, idx) => (
                          <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#D1D5DB]">
                            <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" />
                            <span>{benefit}</span>
                          </div>
                        ))}
                      </div>

                      {/* Stack Tags */}
                      <div className="mt-6 pt-4 border-t border-[#1E232E] flex flex-wrap gap-2">
                        {service.techStack.map((tech) => (
                          <span
                            key={tech}
                            className="px-2.5 py-1 bg-[#101318] border border-[#232730] text-xs text-[#9CA3AF] rounded"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-8 pt-6 border-t border-[#1E232E] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                      <div className="text-xs text-[#34D399] font-medium">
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
                          className="btn-institutional-primary text-xs px-4 py-2"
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

          {/* Bottom Consultation Banner */}
          <div className="mt-20 p-8 sm:p-12 bg-[#14171D] border border-[#232730] rounded-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <h3 className="text-2xl font-bold text-[#F3F4F6]">
                Need a tailored engineering architecture?
              </h3>
              <p className="text-sm text-[#9CA3AF] mt-1.5 max-w-2xl leading-relaxed">
                We evaluate your existing infrastructure, data models, and team workflows to design
                a custom build proposal with guaranteed fixed scope and root code ownership.
              </p>
            </div>

            <button
              type="button"
              onClick={() => handleOpenModal('Custom Architecture Scope')}
              className="btn-institutional-primary text-sm px-6 py-3 shrink-0"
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

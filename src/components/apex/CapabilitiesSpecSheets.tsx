'use client';

import React from 'react';
import Link from 'next/link';
import { SERVICES } from '@/data/apexData';
import { ArrowRight, CheckCircle2, Globe, PhoneCall, Database, TrendingUp } from 'lucide-react';

interface CapabilitiesProps {
  onSelectService: (serviceTitle: string) => void;
}

export default function CapabilitiesSpecSheets({ onSelectService }: CapabilitiesProps) {
  const getIcon = (id: string) => {
    switch (id) {
      case 'web-platforms':
        return <Globe className="w-5 h-5 text-[#2563EB]" />;
      case 'voice-telephony':
        return <PhoneCall className="w-5 h-5 text-[#059669]" />;
      case 'crm-database':
        return <Database className="w-5 h-5 text-[#7C3AED]" />;
      default:
        return <TrendingUp className="w-5 h-5 text-[#D97706]" />;
    }
  };

  return (
    <section id="services" className="py-12 sm:py-16 md:py-20 border-b border-slate-200/80 bg-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl pb-8 sm:pb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-xs font-semibold text-[#2563EB] mb-3">
            <span>Core Engineering Services</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-[#0F172A]">
            Architected for reliability, speed, and real business impact.
          </h2>
          <p className="mt-3 text-base text-[#475569] leading-relaxed">
            We don’t build throwaway prototypes or lock you into proprietary black boxes. Every
            system is engineered on modern open stacks with clean documentation and complete code
            handover.
          </p>
        </div>

        {/* 4 Photographic Service Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {SERVICES.map((service) => (
            <div
              key={service.id}
              className="bg-white/90 backdrop-blur-md border border-slate-200/90 rounded-2xl overflow-hidden flex flex-col justify-between hover:border-blue-300 shadow-[0_8px_28px_-6px_rgba(15,23,42,0.06)] transition-all group"
            >
              <div>
                <div className="relative h-48 sm:h-56 w-full overflow-hidden bg-slate-100">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={service.imageUrl}
                    alt={service.imageAlt}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-white via-white/25 to-transparent" />

                  <div className="absolute top-4 left-4 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/92 backdrop-blur-md border border-slate-200 text-xs font-semibold text-[#0F172A] shadow-2xs">
                    {getIcon(service.id)}
                    <span>{service.category}</span>
                  </div>
                </div>

                <div className="p-6 sm:p-7">
                  <h3 className="text-xl font-bold text-[#0F172A]">
                    {service.title}
                  </h3>

                  <p className="mt-2.5 text-sm text-[#475569] leading-relaxed">
                    {service.description}
                  </p>

                  <div className="mt-5 space-y-2">
                    {service.benefits.map((benefit, idx) => (
                      <div key={idx} className="flex items-start gap-2.5 text-xs text-[#334155]">
                        <CheckCircle2 className="w-4 h-4 text-[#059669] shrink-0 mt-0.5" />
                        <span>{benefit}</span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-5 pt-4 border-t border-slate-100 flex flex-wrap gap-1.5">
                    {service.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-0.5 bg-slate-100 border border-slate-200 text-[11px] font-medium text-[#475569] rounded-md"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="p-6 sm:px-7 sm:pb-7 pt-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-t border-slate-100 mt-2">
                <div className="text-xs text-[#059669] font-semibold">
                  {service.typicalOutcome}
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <Link
                    href={`/services/${service.id}`}
                    className="text-xs font-medium text-[#64748B] hover:text-[#0F172A] transition-colors"
                  >
                    View Specs
                  </Link>
                  <span className="text-slate-300">•</span>
                  <button
                    type="button"
                    onClick={() => onSelectService(service.title)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2563EB] hover:text-[#1D4ED8] transition-colors cursor-pointer group-hover:translate-x-0.5"
                  >
                    <span>Inquire Now</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

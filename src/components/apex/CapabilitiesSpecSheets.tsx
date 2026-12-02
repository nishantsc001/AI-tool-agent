'use client';

import React from 'react';
import Link from 'next/link';
import { SERVICES, ServiceItem } from '@/data/apexData';
import { ArrowRight, CheckCircle2, Globe, PhoneCall, Database, TrendingUp, ExternalLink } from 'lucide-react';

interface CapabilitiesProps {
  onSelectService: (serviceTitle: string) => void;
}

export default function CapabilitiesSpecSheets({ onSelectService }: CapabilitiesProps) {
  const getIcon = (id: string) => {
    switch (id) {
      case 'web-platforms':
        return <Globe className="w-5 h-5 text-[#3B82F6]" />;
      case 'voice-telephony':
        return <PhoneCall className="w-5 h-5 text-[#10B981]" />;
      case 'crm-database':
        return <Database className="w-5 h-5 text-[#8B5CF6]" />;
      default:
        return <TrendingUp className="w-5 h-5 text-[#F59E0B]" />;
    }
  };

  return (
    <section id="services" className="py-12 sm:py-16 md:py-20 border-b border-[#344056] bg-[#161D2A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl pb-8 sm:pb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#20293A] border border-[#344056] text-xs font-medium text-[#60A5FA] mb-3">
            <span>Core Engineering Services</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-[#F3F4F6]">
            Architected for reliability, speed, and real business impact.
          </h2>
          <p className="mt-3 text-base text-[#C2CCD9] leading-relaxed">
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
              className="bg-[#20293A] border border-[#344056] rounded-sm overflow-hidden flex flex-col justify-between hover:border-[#384152] transition-colors group"
            >
              <div>
                {/* Real Photography Banner for each Service */}
                <div className="relative h-48 sm:h-56 w-full overflow-hidden bg-[#1A2231]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={service.imageUrl}
                    alt={service.imageAlt}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#20293A] via-[#20293A]/40 to-transparent" />
                  
                  {/* Category Pill on Image */}
                  <div className="absolute top-4 left-4 inline-flex items-center gap-2 px-2.5 py-1 rounded bg-[#161D2A]/80 backdrop-blur-md border border-[#344056] text-xs font-medium text-[#F3F4F6]">
                    {getIcon(service.id)}
                    <span>{service.category}</span>
                  </div>
                </div>

                {/* Content Area */}
                <div className="p-6 sm:p-7">
                  <h3 className="text-xl font-bold text-[#F3F4F6]">
                    {service.title}
                  </h3>

                  <p className="mt-2.5 text-sm text-[#C2CCD9] leading-relaxed">
                    {service.description}
                  </p>

                  {/* Bullet Benefits */}
                  <div className="mt-5 space-y-2">
                    {service.benefits.map((benefit, idx) => (
                      <div key={idx} className="flex items-start gap-2.5 text-xs text-[#D1D5DB]">
                        <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" />
                        <span>{benefit}</span>
                      </div>
                    ))}
                  </div>

                  {/* Technology Tags */}
                  <div className="mt-5 pt-4 border-t border-[#2D384D] flex flex-wrap gap-1.5">
                    {service.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 bg-[#1A2231] border border-[#344056] text-[11px] text-[#C2CCD9] rounded"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Card Footer / Action */}
              <div className="p-6 sm:px-7 sm:pb-7 pt-0 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-t border-[#2D384D]/60 mt-4">
                <div className="text-xs text-[#34D399] font-medium">
                  {service.typicalOutcome}
                </div>

                <div className="flex items-center gap-3">
                  <Link
                    href={`/services/${service.id}`}
                    className="text-xs font-medium text-[#C2CCD9] hover:text-white transition-colors"
                  >
                    View Specs
                  </Link>
                  <span className="text-[#333945]">•</span>
                  <button
                    type="button"
                    onClick={() => onSelectService(service.title)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F3F4F6] hover:text-[#3B82F6] transition-colors cursor-pointer group-hover:translate-x-0.5"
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

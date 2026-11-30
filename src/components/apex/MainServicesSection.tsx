'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, PhoneCall, Cpu, Database, Code2, ChevronRight } from 'lucide-react';
import { CORE_SERVICES } from '@/data/apexData';

export default function MainServicesSection() {
  const getIcon = (id: string) => {
    switch (id) {
      case 'ai-voice-agents':
        return <PhoneCall className="w-6 h-6 text-emerald-400" />;
      case 'business-automation':
        return <Cpu className="w-6 h-6 text-sky-400" />;
      case 'crm-integrations':
        return <Database className="w-6 h-6 text-indigo-400" />;
      case 'custom-software-development':
        return <Code2 className="w-6 h-6 text-amber-400" />;
      default:
        return <Cpu className="w-6 h-6 text-sky-400" />;
    }
  };

  return (
    <section id="services" className="py-20 md:py-28 bg-[#0B0F17] border-t border-white/5 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-14">
          <div className="text-xs font-mono font-semibold uppercase tracking-wider text-sky-400 mb-2">
            01 / Core Capabilities
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            What We Build
          </h2>
          <p className="mt-3 text-base sm:text-lg text-slate-400">
            Practical technology solutions designed around your business needs.
          </p>
        </div>

        {/* 4 Main Service Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {CORE_SERVICES.map((service, index) => (
            <Link
              key={service.id}
              href={service.href}
              className="p-6 rounded-xl bg-white/[0.02] hover:bg-white/[0.05] border border-white/5 hover:border-white/15 transition-all group flex flex-col justify-between"
            >
              <div>
                <div className="w-12 h-12 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center mb-5 group-hover:scale-105 transition-transform">
                  {getIcon(service.id)}
                </div>

                <div className="text-xs font-mono text-slate-500 mb-1">
                  0{index + 1}
                </div>

                <h3 className="text-lg font-semibold text-white group-hover:text-sky-400 transition-colors">
                  {service.title}
                </h3>

                <p className="mt-2.5 text-xs text-slate-400 leading-relaxed">
                  {service.shortDescription}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-white/5 flex items-center text-xs font-semibold text-sky-400 group-hover:text-sky-300">
                <span>Learn More</span>
                <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          ))}
        </div>

        {/* Explore All Services CTA */}
        <div className="mt-12 text-center">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-semibold text-slate-200 hover:text-white transition-all group"
          >
            <span>Explore All Services</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </section>
  );
}

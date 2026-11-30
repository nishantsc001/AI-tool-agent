'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, ChevronRight, Stethoscope, Sun, Building2 } from 'lucide-react';
import { INDUSTRIES_LIST } from '@/data/apexData';

export default function IndustriesServeSection() {
  const getIndustryIcon = (id: string) => {
    switch (id) {
      case 'healthcare-dental':
        return <Stethoscope className="w-5 h-5 text-emerald-400" />;
      case 'solar-home-services':
        return <Sun className="w-5 h-5 text-amber-400" />;
      case 'growing-enterprises':
        return <Building2 className="w-5 h-5 text-sky-400" />;
      default:
        return <Building2 className="w-5 h-5 text-sky-400" />;
    }
  };

  return (
    <section id="industries" className="py-20 md:py-28 bg-[#090D16] border-t border-white/5 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-14">
          <div className="text-xs font-mono font-semibold uppercase tracking-wider text-amber-400 mb-2">
            04 / Domain Expertise
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Technology for Every Business.
          </h2>
          <p className="mt-3 text-base sm:text-lg text-slate-400">
            Tailored engineering workflows solving high-friction operational challenges in key sectors.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {INDUSTRIES_LIST.map((ind) => (
            <Link
              key={ind.id}
              href={`/industries/${ind.slug}`}
              className="rounded-xl overflow-hidden bg-white/[0.02] hover:bg-white/[0.05] border border-white/5 hover:border-white/15 transition-all group flex flex-col justify-between"
            >
              <div>
                {/* Visual Header */}
                <div className="relative h-48 w-full overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={ind.imageUrl}
                    alt={ind.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-70 group-hover:opacity-85"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#090D16] via-[#090D16]/40 to-transparent" />
                  <div className="absolute top-4 left-4 p-2 rounded-lg bg-black/60 backdrop-blur-md border border-white/10">
                    {getIndustryIcon(ind.id)}
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-bold text-white group-hover:text-amber-400 transition-colors">
                    {ind.title}
                  </h3>
                  <div className="text-xs font-mono text-slate-400 mt-1 mb-3">
                    {ind.tagline}
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    {ind.shortDescription}
                  </p>
                </div>
              </div>

              <div className="p-6 pt-0">
                <div className="pt-4 border-t border-white/5 flex items-center justify-between text-xs font-semibold text-amber-400 group-hover:text-amber-300">
                  <span>Explore Industry Blueprint</span>
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

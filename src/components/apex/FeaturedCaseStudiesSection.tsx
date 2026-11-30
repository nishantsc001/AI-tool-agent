'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, ChevronRight, CheckCircle2 } from 'lucide-react';
import { CASE_STUDIES } from '@/data/apexData';

export default function FeaturedCaseStudiesSection() {
  const cases = CASE_STUDIES.slice(0, 3);

  return (
    <section id="case-studies" className="py-20 md:py-28 bg-[#0B0F17] border-t border-white/5 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-14">
          <div className="text-xs font-mono font-semibold uppercase tracking-wider text-sky-400 mb-2">
            05 / Systems Impact
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Engineering That Delivers Impact.
          </h2>
          <p className="mt-3 text-base sm:text-lg text-slate-400">
            Measurable results achieved through intelligent automation, low-latency telephony, and custom software systems.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {cases.map((cs) => (
            <div
              key={cs.id}
              className="p-6 rounded-xl bg-white/[0.02] border border-white/5 hover:border-white/10 transition-all flex flex-col justify-between"
            >
              <div>
                {/* Badge Labeling Demonstration Architecture vs Production */}
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[10px] font-mono tracking-wider uppercase px-2 py-0.5 rounded bg-white/5 border border-white/10 text-slate-300">
                    Demonstration Project
                  </span>
                  <span className="text-[11px] font-mono text-slate-500">
                    {cs.industry.split('&')[0]}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-white">
                  {cs.client}
                </h3>
                <p className="text-xs text-slate-400 font-mono mt-0.5 mb-4">
                  {cs.scale}
                </p>

                <div className="space-y-3 text-xs leading-relaxed">
                  <div>
                    <span className="text-rose-400 font-semibold font-mono text-[11px] block mb-0.5">
                      PROBLEM:
                    </span>
                    <p className="text-slate-400">
                      {cs.challenge}
                    </p>
                  </div>

                  <div>
                    <span className="text-sky-400 font-semibold font-mono text-[11px] block mb-0.5">
                      SOLUTION:
                    </span>
                    <p className="text-slate-300">
                      {cs.solution}
                    </p>
                  </div>
                </div>

                {/* Results Metrics */}
                <div className="mt-5 pt-4 border-t border-white/5 grid grid-cols-2 gap-2">
                  {cs.results.slice(0, 2).map((res) => (
                    <div key={res.label} className="p-2.5 rounded-lg bg-white/[0.02] border border-white/5">
                      <div className="text-[10px] text-slate-400 font-sans truncate">{res.label}</div>
                      <div className="text-sm font-bold text-white font-mono mt-0.5">{res.value}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-white/5">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-400 hover:text-sky-300 transition-colors"
                >
                  <span>Discuss Similar Project</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

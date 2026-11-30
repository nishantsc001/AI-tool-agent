'use client';

import React from 'react';
import { Layers, Bot, Network, ShieldCheck } from 'lucide-react';

export default function WhyApexCoreSection() {
  const differentiators = [
    {
      title: 'Custom Engineered Solutions',
      description: 'Bespoke systems designed around your proprietary business workflows rather than forced into rigid software templates.',
      icon: <Layers className="w-5 h-5 text-sky-400" />,
    },
    {
      title: 'Intelligent Automation',
      description: 'AI-driven voice and document automation running 24/7/365 to triage inquiries and eliminate repetitive staff tasks.',
      icon: <Bot className="w-5 h-5 text-emerald-400" />,
    },
    {
      title: 'Seamless Integrations',
      description: 'Bidirectional synchronization across your CRM, communication channels, internal databases, and ad platforms.',
      icon: <Network className="w-5 h-5 text-indigo-400" />,
    },
    {
      title: 'Scalable Architecture',
      description: 'Built on modern cloud primitives with 100% root code ownership, sub-500ms response times, and zero vendor lock-in.',
      icon: <ShieldCheck className="w-5 h-5 text-amber-400" />,
    },
  ];

  return (
    <section className="py-20 md:py-24 bg-[#090D16] border-t border-white/5 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-14">
          <div className="text-xs font-mono font-semibold uppercase tracking-wider text-emerald-400 mb-2">
            02 / Differentiators
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Technology Built Around Your Business.
          </h2>
          <p className="mt-3 text-base sm:text-lg text-slate-400">
            Engineered for reliability, long-term asset value, and measurable operational ROI.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {differentiators.map((diff, index) => (
            <div
              key={diff.title}
              className="p-6 rounded-xl bg-white/[0.02] border border-white/5 hover:border-white/10 transition-colors"
            >
              <div className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center mb-4">
                {diff.icon}
              </div>
              <h3 className="text-base font-semibold text-white">
                {diff.title}
              </h3>
              <p className="mt-2 text-xs text-slate-400 leading-relaxed font-normal">
                {diff.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

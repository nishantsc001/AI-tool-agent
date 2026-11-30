'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, Activity, Calculator, Phone, Bot, Sliders, Film, Sparkles, ExternalLink } from 'lucide-react';
import { AI_PRODUCTS } from '@/data/apexData';

export default function ToolsProductsSection() {
  const getProductIcon = (id: string) => {
    switch (id) {
      case 'audit-agent':
        return <Activity className="w-5 h-5 text-emerald-400" />;
      case 'roi-calculator':
        return <Calculator className="w-5 h-5 text-sky-400" />;
      case 'voice-simulator':
        return <Phone className="w-5 h-5 text-purple-400" />;
      case 'lead-triage':
        return <Bot className="w-5 h-5 text-amber-400" />;
      case 'telephony-dashboard':
        return <Sliders className="w-5 h-5 text-blue-400" />;
      case 'shorts-studio':
        return <Film className="w-5 h-5 text-rose-400" />;
      default:
        return <Sparkles className="w-5 h-5 text-sky-400" />;
    }
  };

  return (
    <section id="tools" className="py-20 md:py-28 bg-[#0B0F17] border-t border-white/5 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-14">
          <div className="text-xs font-mono font-semibold uppercase tracking-wider text-indigo-400 mb-2">
            03 / Working Software
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Powerful Tools. Smarter Operations.
          </h2>
          <p className="mt-3 text-base sm:text-lg text-slate-400">
            Interactive diagnostic agents, financial calculators, and autonomous workflow engines ready to run.
          </p>
        </div>

        {/* 6 Real Product Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {AI_PRODUCTS.map((product) => (
            <div
              key={product.id}
              className="p-6 rounded-xl bg-white/[0.02] hover:bg-white/[0.05] border border-white/5 hover:border-white/15 transition-all group flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center">
                    {getProductIcon(product.id)}
                  </div>
                  <span className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-full bg-white/5 border border-white/10 text-slate-300">
                    {product.badge}
                  </span>
                </div>

                <div className="text-[11px] font-mono text-slate-500 mb-1">
                  {product.category}
                </div>

                <h3 className="text-lg font-semibold text-white group-hover:text-emerald-400 transition-colors">
                  {product.name}
                </h3>

                <p className="mt-2.5 text-xs text-slate-400 leading-relaxed">
                  {product.shortDescription}
                </p>

                <div className="mt-4 p-3 rounded-lg bg-white/[0.02] border border-white/5 text-xs text-slate-300">
                  <span className="text-slate-400 font-semibold block text-[10px] uppercase font-mono tracking-wider mb-1">
                    Key Benefit:
                  </span>
                  {product.mainBenefit}
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-white/5">
                <Link
                  href={product.url}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-400 hover:text-emerald-300 transition-colors"
                >
                  <span>Explore Tool</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Explore All Tools CTA */}
        <div className="mt-12 text-center">
          <Link
            href="/tools"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-semibold text-slate-200 hover:text-white transition-all group"
          >
            <span>Explore All Tools &amp; Products</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </section>
  );
}

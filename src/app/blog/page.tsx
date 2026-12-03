'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Navbar from '@/components/apex/Navbar';
import Footer from '@/components/apex/Footer';
import OperationalAuditModal from '@/components/apex/OperationalAuditModal';
import { BLOG_ARTICLES } from '@/data/blogArticles';
import { Clock, ArrowRight, Sparkles, Activity } from 'lucide-react';

export default function BlogIndexPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-transparent text-[#0F172A] flex flex-col font-sans selection:bg-[#2563EB] selection:text-white">
      <Navbar onOpenConsultationModal={() => setIsModalOpen(true)} />

      <main className="flex-1 pt-28 sm:pt-36 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12 sm:mb-14 p-7 rounded-2xl bg-white/88 backdrop-blur-md border border-slate-200 shadow-sm">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-50 border border-sky-200 text-xs font-mono font-semibold text-[#0284C7] mb-3">
              <Sparkles className="w-3.5 h-3.5 text-[#0284C7]" />
              <span>APEX INTELLIGENCE JOURNAL</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#0F172A]">
              Systems Engineering &amp; Automation Blueprints
            </h1>
            <p className="mt-4 text-base text-[#475569] leading-relaxed">
              Actionable diagnostic guides, architectural analysis, and technical insights covering autonomous voice telephony,
              speed-to-lead pipelines, and enterprise conversion engineering.
            </p>
          </div>

          <div className="mb-14 p-6 sm:p-8 bg-gradient-to-r from-white/95 via-emerald-50/70 to-sky-50/75 backdrop-blur-md border border-emerald-200 rounded-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-sm">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#059669] uppercase tracking-wider mb-2">
                <Activity className="w-4 h-4 text-[#059669]" />
                <span>Free Interactive Tool</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-[#0F172A]">
                How fast is your website losing high-value customer inquiries?
              </h2>
              <p className="mt-2 text-xs sm:text-sm text-[#475569] leading-relaxed">
                Run our autonomous AI Business Audit Agent to crawl your website in real-time. Discover unlinked click-to-call buttons,
                slow form responses, missing security headers, and projected revenue lift.
              </p>
            </div>
            <Link
              href="/lab/audit"
              className="btn-institutional-primary text-xs px-5 py-3 font-bold flex items-center gap-2 whitespace-nowrap shrink-0"
            >
              <span>Run Free 60s Audit</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {BLOG_ARTICLES.map((article) => (
              <article
                key={article.slug}
                className="bg-white/92 backdrop-blur-md border border-slate-200 hover:border-blue-300 rounded-2xl overflow-hidden flex flex-col justify-between transition-all group shadow-sm"
              >
                <div>
                  <div className="relative h-48 sm:h-56 w-full overflow-hidden bg-slate-100">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={article.featuredImage}
                      alt={article.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-white via-white/25 to-transparent" />

                    <div className="absolute top-3.5 left-3.5 px-2.5 py-1 rounded-full bg-white/92 backdrop-blur-md border border-slate-200 text-[11px] font-mono font-semibold text-[#0284C7]">
                      {article.category}
                    </div>

                    <div className="absolute bottom-3 left-3.5 flex items-center gap-1.5 text-xs font-mono text-[#334155] bg-white/85 px-2 py-0.5 rounded">
                      <Clock className="w-3.5 h-3.5 text-[#64748B]" />
                      <span>{article.readTime}</span>
                    </div>
                  </div>

                  <div className="p-6">
                    <h3 className="text-xl font-bold text-[#0F172A] group-hover:text-[#2563EB] transition-colors leading-snug">
                      <Link href={`/blog/${article.slug}`}>{article.title}</Link>
                    </h3>
                    <p className="mt-3 text-xs sm:text-sm text-[#475569] leading-relaxed line-clamp-3">
                      {article.excerpt}
                    </p>

                    <div className="flex flex-wrap gap-1.5 mt-4 pt-3 border-t border-slate-100">
                      {article.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-0.5 rounded bg-slate-100 text-[#475569] text-[10px] font-mono border border-slate-200"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="p-6 pt-0">
                  <Link
                    href={`/blog/${article.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2563EB] hover:underline"
                  >
                    <span>Read Full Blueprint</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </main>

      <Footer onOpenConsultationModal={() => setIsModalOpen(true)} />

      <OperationalAuditModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        defaultTopic="Engineering Journal Consultation"
      />
    </div>
  );
}

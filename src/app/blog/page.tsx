'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Navbar from '@/components/apex/Navbar';
import Footer from '@/components/apex/Footer';
import OperationalAuditModal from '@/components/apex/OperationalAuditModal';
import { BLOG_ARTICLES } from '@/data/blogArticles';
import { BookOpen, Clock, ArrowRight, Tag, Sparkles, Activity } from 'lucide-react';

export default function BlogIndexPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#0D0F12] text-[#F3F4F6] flex flex-col font-sans selection:bg-[#2563EB] selection:text-white">
      <Navbar onOpenConsultationModal={() => setIsModalOpen(true)} />

      <main className="flex-1 pt-28 sm:pt-36 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="max-w-3xl mb-12 sm:mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#14171D] border border-blue-500/30 text-xs font-mono font-medium text-[#38BDF8] mb-3">
              <Sparkles className="w-3.5 h-3.5 text-[#38BDF8]" />
              <span>APEX INTELLIGENCE JOURNAL</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-white">
              Systems Engineering &amp; Automation Blueprints
            </h1>
            <p className="mt-4 text-base text-[#9CA3AF] leading-relaxed">
              Actionable diagnostic guides, architectural analysis, and technical insights covering autonomous voice telephony,
              speed-to-lead pipelines, and enterprise conversion engineering.
            </p>
          </div>

          {/* Featured Banner: Audit Agent CTA */}
          <div className="mb-14 p-6 sm:p-8 bg-gradient-to-r from-[#14171D] via-[#161C26] to-[#14171D] border border-emerald-500/30 rounded-lg flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-xl">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2 text-xs font-mono font-bold text-emerald-400 uppercase tracking-wider mb-2">
                <Activity className="w-4 h-4 text-emerald-400" />
                <span>Free Interactive Tool</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-white">
                How fast is your website losing high-value customer inquiries?
              </h2>
              <p className="mt-2 text-xs sm:text-sm text-[#9CA3AF] leading-relaxed">
                Run our autonomous AI Business Audit Agent to crawl your website in real-time. Discover unlinked click-to-call buttons,
                slow form responses, missing security headers, and projected revenue lift.
              </p>
            </div>
            <Link
              href="/lab/audit"
              className="btn-institutional-primary text-xs px-5 py-3 font-bold flex items-center gap-2 whitespace-nowrap shadow-lg shrink-0"
            >
              <span>Run Free 60s Audit</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Articles Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {BLOG_ARTICLES.map((article) => (
              <article
                key={article.slug}
                className="bg-[#14171D] border border-[#232730] hover:border-[#384152] rounded-lg overflow-hidden flex flex-col justify-between transition-all group shadow-md"
              >
                <div>
                  <div className="relative h-48 sm:h-56 w-full overflow-hidden bg-[#101318]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={article.featuredImage}
                      alt={article.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#14171D] via-[#14171D]/40 to-transparent" />
                    
                    <div className="absolute top-3.5 left-3.5 px-2.5 py-1 rounded bg-[#0D0F12]/85 backdrop-blur-md border border-[#232730] text-[11px] font-mono text-[#38BDF8]">
                      {article.category}
                    </div>

                    <div className="absolute bottom-3 left-3.5 flex items-center gap-1.5 text-xs font-mono text-[#9CA3AF]">
                      <Clock className="w-3.5 h-3.5 text-[#6B7280]" />
                      <span>{article.readTime}</span>
                    </div>
                  </div>

                  <div className="p-6">
                    <h3 className="text-xl font-bold text-white group-hover:text-[#38BDF8] transition-colors leading-snug">
                      <Link href={`/blog/${article.slug}`}>{article.title}</Link>
                    </h3>
                    <p className="mt-3 text-xs sm:text-sm text-[#9CA3AF] leading-relaxed line-clamp-3">
                      {article.excerpt}
                    </p>

                    <div className="flex flex-wrap gap-1.5 mt-4 pt-3 border-t border-[#1E232E]">
                      {article.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-0.5 rounded bg-[#101318] text-[#9CA3AF] text-[10px] font-mono border border-[#232730]"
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
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#38BDF8] hover:text-white transition-colors"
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

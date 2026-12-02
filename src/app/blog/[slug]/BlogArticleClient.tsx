'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Navbar from '@/components/apex/Navbar';
import Footer from '@/components/apex/Footer';
import OperationalAuditModal from '@/components/apex/OperationalAuditModal';
import { BlogArticle } from '@/data/blogArticles';
import { Clock, Calendar, ArrowLeft, ArrowRight, Activity } from 'lucide-react';

interface BlogArticleClientProps {
  article: BlogArticle;
}

export default function BlogArticleClient({ article }: BlogArticleClientProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#0D0F12] text-[#F3F4F6] flex flex-col font-sans selection:bg-[#2563EB] selection:text-white">
      <Navbar onOpenConsultationModal={() => setIsModalOpen(true)} />

      <main className="flex-1 pt-28 sm:pt-36 pb-24">
        <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-xs font-mono text-[#6B7280] mb-8">
            <Link href="/blog" className="hover:text-white transition-colors flex items-center gap-1">
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Articles</span>
            </Link>
            <span>/</span>
            <span className="text-[#9CA3AF] truncate">{article.category}</span>
          </div>

          {/* Article Header */}
          <header className="mb-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#14171D] border border-blue-500/30 text-xs font-mono text-[#38BDF8] mb-4">
              <span>{article.category}</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-white leading-tight">
              {article.title}
            </h1>

            <div className="flex flex-wrap items-center gap-6 mt-6 pt-6 border-t border-[#1E232E] text-xs font-mono text-[#9CA3AF]">
              <div className="flex items-center gap-2">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={article.author.avatar}
                  alt={article.author.name}
                  className="w-6 h-6 rounded-full object-cover"
                />
                <span className="text-white font-medium">{article.author.name}</span>
                <span className="text-[#6B7280]">({article.author.role})</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-[#6B7280]" />
                <span>{article.publishedAt}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-[#6B7280]" />
                <span>{article.readTime}</span>
              </div>
            </div>
          </header>

          {/* Featured Image */}
          <div className="relative h-64 sm:h-96 w-full rounded-lg overflow-hidden mb-12 border border-[#232730] shadow-2xl">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={article.featuredImage}
              alt={article.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0D0F12] via-transparent to-transparent opacity-60" />
          </div>

          {/* Article Body */}
          <div className="prose prose-invert max-w-none text-[#D1D5DB] leading-relaxed text-sm sm:text-base space-y-6">
            {article.content.split('\n\n').map((paragraph, index) => {
              const cleanText = paragraph.trim();
              if (!cleanText) return null;

              if (cleanText.startsWith('### ')) {
                return (
                  <h3 key={index} className="text-xl sm:text-2xl font-bold text-white mt-10 mb-4 pt-4 border-t border-[#1E232E]">
                    {cleanText.replace('### ', '')}
                  </h3>
                );
              }

              if (cleanText.startsWith('#### ')) {
                return (
                  <h4 key={index} className="text-lg font-bold text-[#F3F4F6] mt-6 mb-2">
                    {cleanText.replace('#### ', '')}
                  </h4>
                );
              }

              if (cleanText.startsWith('> ')) {
                return (
                  <blockquote key={index} className="p-4 bg-[#14171D] border-l-4 border-emerald-500 rounded-r text-sm text-[#F3F4F6] my-6">
                    {cleanText.replace('> ', '')}
                  </blockquote>
                );
              }

              if (cleanText.startsWith('```')) {
                const codeContent = cleanText.replace(/```[a-z]*\n?/g, '').trim();
                return (
                  <pre key={index} className="p-4 rounded bg-[#090B0E] border border-[#232730] font-mono text-xs text-emerald-400 overflow-x-auto my-6">
                    {codeContent}
                  </pre>
                );
              }

              return (
                <p key={index} className="leading-relaxed text-[#D1D5DB]">
                  {cleanText}
                </p>
              );
            })}
          </div>

          {/* Post-Article High-Impact Audit Agent CTA */}
          <div className="mt-14 p-8 bg-[#14171D] border border-emerald-500/30 rounded-lg shadow-xl">
            <div className="flex items-center gap-2 text-xs font-mono font-bold text-emerald-400 uppercase tracking-wider mb-2">
              <Activity className="w-4 h-4 text-emerald-400" />
              <span>Free Engineering Audit</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-bold text-white">
              Benchmark your business website with our AI Audit Agent
            </h3>
            <p className="mt-2 text-xs sm:text-sm text-[#9CA3AF] leading-relaxed max-w-2xl">
              Don’t guess where you are losing customer leads. Run our automated crawler to evaluate response speed,
              click-to-call mechanics, SEO fundamentals, and after-hours telephony readiness.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <Link
                href="/lab/audit"
                className="btn-institutional-primary text-xs px-5 py-3 font-bold flex items-center gap-2 shadow-md"
              >
                <span>Launch Free Audit Scanner</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/lab"
                className="btn-institutional-secondary text-xs px-4 py-3 font-mono flex items-center gap-1.5"
              >
                <span>Explore AI Solutions Lab</span>
              </Link>
            </div>
          </div>
        </article>
      </main>

      <Footer onOpenConsultationModal={() => setIsModalOpen(true)} />

      <OperationalAuditModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        defaultTopic={`Consultation: ${article.title}`}
      />
    </div>
  );
}

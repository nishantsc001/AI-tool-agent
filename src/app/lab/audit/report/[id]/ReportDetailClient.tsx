'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Navbar from '@/components/apex/Navbar';
import Footer from '@/components/apex/Footer';
import OperationalAuditModal from '@/components/apex/OperationalAuditModal';
import { BusinessAuditReport } from '@/lib/types/audit';
import {
  Globe,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  Download,
  Share2,
  RefreshCw,
  FileCheck,
  Zap,
  ArrowLeft
} from 'lucide-react';

interface ReportDetailClientProps {
  id: string;
}

export default function ReportDetailClient({ id }: ReportDetailClientProps) {
  const [report, setReport] = useState<BusinessAuditReport | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isCopied, setIsCopied] = useState(false);
  const [isConsultModalOpen, setIsConsultModalOpen] = useState(false);
  const [consultTopic, setConsultTopic] = useState('Audit Follow-Up');

  useEffect(() => {
    if (!id) return;

    async function fetchReport() {
      try {
        setLoading(true);
        const res = await fetch(`/api/lab/audit/report/${id}`);
        const data = await res.json();
        if (!res.ok || !data.success) {
          throw new Error(data.message || 'Report not found');
        }
        setReport(data.report);
      } catch (err: any) {
        setError(err?.message || 'Could not load report.');
      } finally {
        setLoading(false);
      }
    }

    fetchReport();
  }, [id]);

  const handleShare = () => {
    if (typeof window !== 'undefined') {
      navigator.clipboard.writeText(window.location.href);
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 3000);
    }
  };

  const handlePrint = () => {
    if (typeof window !== 'undefined') {
      window.print();
    }
  };

  return (
    <div className="min-h-screen bg-[#161D2A] text-[#F3F4F6] flex flex-col font-sans selection:bg-[#2563EB] selection:text-white">
      <Navbar onOpenConsultationModal={() => setIsConsultModalOpen(true)} />
      <main className="flex-1 pt-28 sm:pt-32 pb-16 md:pb-24">
        {loading ? (
          <div className="flex items-center justify-center py-32 text-xs font-mono text-[#C2CCD9]">
            <RefreshCw className="w-5 h-5 animate-spin text-[#38BDF8] mr-2" />
            <span>Retrieving cryptographically verified audit dossier...</span>
          </div>
        ) : error || !report ? (
          <div className="flex flex-col items-center justify-center py-32 text-center px-4">
            <AlertTriangle className="w-10 h-10 text-amber-400 mb-3" />
            <h1 className="text-xl font-bold text-white mb-2">Audit Dossier Unavailable</h1>
            <p className="text-xs text-[#C2CCD9] max-w-md mb-6">{error || 'Report not found.'}</p>
            <Link href="/lab/audit" className="btn-institutional-primary text-xs px-4 py-2 font-mono">
              ← Return to Audit Scanner
            </Link>
          </div>
        ) : (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Breadcrumb */}
            <div className="flex items-center gap-2 text-xs font-mono text-[#94A3B8] mb-6">
              <Link href="/lab/audit" className="hover:text-white transition-colors flex items-center gap-1">
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Back to Scanner</span>
              </Link>
              <span>/</span>
              <span className="text-[#C2CCD9] truncate">Dossier: {report.domain}</span>
            </div>

            {/* Dossier Header */}
            <div className="p-6 bg-[#20293A] border border-[#344056] rounded-lg flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 shadow-xl mb-8">
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <span className="px-2.5 py-1 rounded font-mono text-sm font-bold border bg-emerald-500/15 text-emerald-400 border-emerald-500/30">
                    GRADE {report.scorecard.grade} ({report.scorecard.overallScore}/100)
                  </span>
                  <span className="px-2 py-0.5 rounded text-[11px] font-mono font-bold uppercase bg-blue-500/15 text-blue-400 border border-blue-500/30">
                    {report.mode === 'live' ? 'Verified Live Inspection' : 'Verified Case Dossier'}
                  </span>
                  <span className="text-xs font-mono text-[#94A3B8]">
                    Scanned: {new Date(report.scannedAt).toLocaleDateString()}
                  </span>
                </div>

                <h1 className="text-2xl sm:text-4xl font-bold text-white flex items-center gap-3">
                  <span>{report.businessName}</span>
                  <span className="text-xs font-mono font-normal text-[#C2CCD9] px-2 py-1 rounded bg-[#1A2231] border border-[#344056]">
                    {report.detectedIndustry}
                  </span>
                </h1>

                <div className="mt-1 flex items-center gap-2 text-xs font-mono text-[#38BDF8]">
                  <Globe className="w-3.5 h-3.5" />
                  <a href={report.targetUrl} target="_blank" rel="noopener noreferrer" className="hover:underline">
                    {report.targetUrl}
                  </a>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={handlePrint}
                  className="btn-institutional-secondary text-xs px-3.5 py-2 font-mono flex items-center gap-1.5"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Export PDF</span>
                </button>

                <button
                  type="button"
                  onClick={handleShare}
                  className="btn-institutional-secondary text-xs px-3.5 py-2 font-mono flex items-center gap-1.5"
                >
                  <Share2 className="w-3.5 h-3.5" />
                  <span>{isCopied ? 'Copied!' : 'Share'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setConsultTopic(`Audit Implementation: ${report.businessName}`);
                    setIsConsultModalOpen(true);
                  }}
                  className="btn-institutional-primary text-xs px-4 py-2 font-bold flex items-center gap-1.5 shadow-md"
                >
                  <span>Request Scope</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Scorecard Breakdown */}
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 mb-8">
              <div className="p-4 bg-[#20293A] border border-[#344056] rounded-lg">
                <div className="text-[11px] font-mono text-[#C2CCD9] uppercase">Lead Capture</div>
                <div className="text-2xl font-mono font-bold text-white mt-1">
                  {report.scorecard.conversionScore}
                  <span className="text-xs text-[#94A3B8]">/100</span>
                </div>
              </div>
              <div className="p-4 bg-[#20293A] border border-[#344056] rounded-lg">
                <div className="text-[11px] font-mono text-[#C2CCD9] uppercase">Speed & Tech</div>
                <div className="text-2xl font-mono font-bold text-white mt-1">
                  {report.scorecard.performanceScore}
                  <span className="text-xs text-[#94A3B8]">/100</span>
                </div>
              </div>
              <div className="p-4 bg-[#20293A] border border-[#344056] rounded-lg">
                <div className="text-[11px] font-mono text-[#C2CCD9] uppercase">SEO & Reach</div>
                <div className="text-2xl font-mono font-bold text-white mt-1">
                  {report.scorecard.seoScore}
                  <span className="text-xs text-[#94A3B8]">/100</span>
                </div>
              </div>
              <div className="p-4 bg-[#20293A] border border-[#344056] rounded-lg">
                <div className="text-[11px] font-mono text-[#C2CCD9] uppercase">Security & Trust</div>
                <div className="text-2xl font-mono font-bold text-white mt-1">
                  {report.scorecard.securityScore}
                  <span className="text-xs text-[#94A3B8]">/100</span>
                </div>
              </div>
              <div className="p-4 bg-[#20293A] border border-[#344056] rounded-lg col-span-2 sm:col-span-1">
                <div className="text-[11px] font-mono text-[#C2CCD9] uppercase">AI Automation</div>
                <div className="text-2xl font-mono font-bold text-[#38BDF8] mt-1">
                  {report.scorecard.automationScore}
                  <span className="text-xs text-[#94A3B8]">/100</span>
                </div>
              </div>
            </div>

            {/* Executive Summary */}
            <div className="p-6 bg-[#20293A] border border-[#344056] rounded-lg mb-8">
              <div className="flex items-center gap-2 text-xs font-mono uppercase font-bold text-emerald-400 mb-2">
                <FileCheck className="w-4 h-4" />
                <span>Executive Diagnostic Summary</span>
              </div>
              <p className="text-sm text-[#D1D5DB] leading-relaxed">
                {report.executiveSummary}
              </p>
            </div>

            {/* Recommendations List */}
            <div className="space-y-4 mb-8">
              <h3 className="text-xl font-bold text-white">Recommended Implementations</h3>
              {report.recommendations.map((rec) => (
                <div key={rec.id} className="p-6 bg-[#20293A] border border-[#344056] rounded-lg">
                  <div className="flex items-center justify-between pb-3 border-b border-[#344056]">
                    <span className="text-sm font-bold text-white">{rec.title}</span>
                    <span className="text-xs font-mono text-emerald-400 font-bold">
                      +{rec.estimatedRevenueLiftPercent}% Rev Lift
                    </span>
                  </div>
                  <p className="mt-3 text-xs text-[#C2CCD9] leading-relaxed">{rec.description}</p>
                  <div className="mt-4 pt-3 border-t border-[#2D384D] flex justify-between items-center text-xs font-mono">
                    <span className="text-[#94A3B8]">Est. Hours Saved: ~{rec.estimatedHoursSavedPerMonth}h/mo</span>
                    <Link href={`/services/${rec.apexServiceSlug}`} className="text-[#38BDF8] hover:underline">
                      View Service Blueprint →
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
      <Footer onOpenConsultationModal={() => setIsConsultModalOpen(true)} />

      <OperationalAuditModal
        isOpen={isConsultModalOpen}
        onClose={() => setIsConsultModalOpen(false)}
        defaultTopic={consultTopic}
      />
    </div>
  );
}

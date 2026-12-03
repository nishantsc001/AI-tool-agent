'use client';

import React, { useState, useEffect, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import Navbar from '@/components/apex/Navbar';
import Footer from '@/components/apex/Footer';
import OperationalAuditModal from '@/components/apex/OperationalAuditModal';
import { BusinessAuditReport, AuditFinding, AuditRecommendation } from '@/lib/types/audit';
import { trackEvent } from '@/lib/analytics';
import {
  Globe,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  Clock,
  Zap,
  TrendingUp,
  Download,
  Share2,
  PhoneCall,
  Database,
  ExternalLink,
  ChevronDown,
  ChevronUp,
  Building,
  RefreshCw,
  Sliders,
  Check,
  Cpu,
  Layers,
  HelpCircle,
  FileCheck
} from 'lucide-react';

const DEMO_PRESETS = [
  {
    id: 'demo-dental',
    name: 'Apex Specialty Dental',
    domain: 'apexdentalclinic.com',
    industry: 'Healthcare & Clinical Surgery',
    highlight: 'After-hours voicemail drop-off & clinical calendar sync',
    grade: 'C (68/100)',
    badgeColor: 'text-amber-400 bg-amber-500/10 border-amber-500/25',
  },
  {
    id: 'demo-solar',
    name: 'SunPeak Commercial Infrastructure',
    domain: 'sunpeakcommercialsolar.com',
    industry: 'Commercial Solar EPC',
    highlight: 'Speed-to-lead response delay & automated CRM pipeline',
    grade: 'B (74/100)',
    badgeColor: 'text-blue-400 bg-blue-500/10 border-blue-500/25',
  },
  {
    id: 'demo-finance',
    name: 'HarborPoint Asset Management',
    domain: 'harborpointasset.com',
    industry: 'Private Equity & Wealth',
    highlight: 'Accredited investor onboarding & identity verification',
    grade: 'B (81/100)',
    badgeColor: 'text-blue-400 bg-blue-500/10 border-blue-500/25',
  },
  {
    id: 'demo-saas',
    name: 'CloudScale DevOps Platform',
    domain: 'cloudscaleautomation.io',
    industry: 'Technology & B2B SaaS',
    highlight: 'Meta CAPI server-side attribution & churn forecasting',
    grade: 'A (84/100)',
    badgeColor: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/25',
  },
];

function AuditScannerContent() {
  const searchParams = useSearchParams();
  const initialPreset = searchParams.get('preset');
  const initialId = searchParams.get('id');

  const [urlInput, setUrlInput] = useState('');
  const [mode, setMode] = useState<'live' | 'demo'>('live');
  const [selectedPresetId, setSelectedPresetId] = useState<string>('demo-dental');
  const [isScanning, setIsScanning] = useState(false);
  const [scanStepIndex, setScanStepIndex] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [report, setReport] = useState<BusinessAuditReport | null>(null);
  const [isCopied, setIsCopied] = useState(false);
  const [activeTab, setActiveTab] = useState<'all' | 'verified' | 'hypotheses' | 'recommendations'>('all');
  const [showMethodology, setShowMethodology] = useState(false);

  // Consultation drawer
  const [isConsultModalOpen, setIsConsultModalOpen] = useState(false);
  const [consultationTopic, setConsultationTopic] = useState('AI Business Audit Implementation');

  const SCAN_STEPS = [
    'Validating target URL syntax & executing SSRF security verification...',
    'Performing sub-8s safe crawl & inspecting DOM elements, metadata, and forms...',
    'Calculating transparent 100-point operational scorecard across 5 pillars...',
    'AI synthesizing evidence-based recommendations & implementation roadmap...',
  ];

  // Auto-load preset if provided in query param
  useEffect(() => {
    if (initialPreset) {
      setMode('demo');
      setSelectedPresetId(initialPreset);
      loadReport('demo', undefined, initialPreset);
    } else if (initialId) {
      loadReportById(initialId);
    }
  }, [initialPreset, initialId]);

  const loadReportById = async (id: string) => {
    try {
      setIsScanning(true);
      const res = await fetch(`/api/lab/audit/report/${id}`);
      const data = await res.json();
      if (data.success && data.report) {
        setReport(data.report);
      }
    } catch {
      // Fallback
    } finally {
      setIsScanning(false);
    }
  };

  const loadReport = async (runMode: 'live' | 'demo', urlToScan?: string, presetId?: string) => {
    setError(null);
    setIsScanning(true);
    setScanStepIndex(0);

    const stepInterval = setInterval(() => {
      setScanStepIndex((prev) => (prev < SCAN_STEPS.length - 1 ? prev + 1 : prev));
    }, 900);

    try {
      trackEvent('audit_scan_started', {
        mode: runMode,
        preset: runMode === 'demo' ? (presetId || selectedPresetId) : 'live',
      });
      const payload = {
        url: urlToScan || (runMode === 'demo' ? 'https://apexdentalclinic.com' : urlInput),
        mode: runMode,
        demoPresetId: runMode === 'demo' ? (presetId || selectedPresetId) : undefined,
      };

      const response = await fetch('/api/lab/audit/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || result.error || 'Failed to complete website audit.');
      }

      setReport(result.report);
    } catch (err: any) {
      setError(err?.message || 'An error occurred while inspecting the target website.');
    } finally {
      clearInterval(stepInterval);
      setIsScanning(false);
    }
  };

  const handleStartScan = (e: React.FormEvent) => {
    e.preventDefault();
    if (mode === 'live' && !urlInput.trim()) {
      setError('Please enter a valid website URL (e.g. acme-clinic.com).');
      return;
    }
    loadReport(mode, urlInput, selectedPresetId);
  };

  const handleSelectPreset = (presetId: string) => {
    setSelectedPresetId(presetId);
    setMode('demo');
    loadReport('demo', undefined, presetId);
  };

  const handleShare = () => {
    if (!report) return;
    const shareUrl = `${window.location.origin}/lab/audit?id=${report.id}`;
    navigator.clipboard.writeText(shareUrl);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 3000);
  };

  const handlePrint = () => {
    window.print();
  };

  const getStatusIcon = (status: 'pass' | 'warning' | 'fail') => {
    switch (status) {
      case 'pass':
        return <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />;
      case 'warning':
        return <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />;
      case 'fail':
        return <XCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />;
    }
  };

  const getGradeBadge = (grade: string) => {
    let color = 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30';
    if (grade === 'B') color = 'bg-blue-500/15 text-blue-400 border-blue-500/30';
    if (grade === 'C') color = 'bg-amber-500/15 text-amber-400 border-amber-500/30';
    if (grade === 'D' || grade === 'F') color = 'bg-rose-500/15 text-rose-400 border-rose-500/30';
    return (
      <span className={`px-2.5 py-1 rounded font-mono text-sm font-bold border ${color}`}>
        GRADE {grade}
      </span>
    );
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Breadcrumb & Navigation */}
      <div className="flex items-center gap-2 text-xs font-mono text-[#6B7280] mb-4">
        <Link href="/" className="hover:text-white transition-colors">Home</Link>
        <span>/</span>
        <Link href="/lab" className="hover:text-[#38BDF8] transition-colors">AI Solutions Lab</Link>
        <span>/</span>
        <span className="text-[#9CA3AF]">AI Business Audit Agent</span>
      </div>

      {/* Main Scanner Hero Banner */}
      <div className="border-b border-[#232730] pb-8 sm:pb-10">
        <div className="flex flex-wrap items-center gap-2 mb-3">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-xs font-mono font-medium text-emerald-400">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span>AUTONOMOUS ENGINE • PHASE 3 MVP</span>
          </span>
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded bg-[#14171D] border border-[#232730] text-xs font-mono text-[#9CA3AF]">
            SSRF Guard Active
          </span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#F3F4F6] leading-tight">
          Apex Intelligence — AI Business Audit Agent
        </h1>

        <p className="mt-3 text-sm sm:text-base text-[#9CA3AF] max-w-3xl leading-relaxed">
          Perform a non-invasive, evidence-based diagnostic of any commercial web address. The engine
          inspects page latency, appointment booking friction, mobile viewport responsiveness, and
          security headers to engineer an actionable ROI improvement roadmap.
        </p>

        {/* Audit Mode Selector & Form */}
        <div className="mt-8 p-6 bg-[#14171D] border border-[#232730] rounded-lg shadow-xl">
          {/* Operating Mode Tabs */}
          <div className="flex flex-wrap items-center gap-2 pb-5 border-b border-[#1E232E]">
            <button
              type="button"
              onClick={() => { setMode('live'); setError(null); }}
              className={`px-4 py-2 rounded text-xs font-mono font-semibold transition-all ${
                mode === 'live'
                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 shadow-sm'
                  : 'bg-[#101318] text-[#9CA3AF] hover:text-white border border-[#232730]'
              }`}
            >
              1. Live Website Scan (Real Domain Crawl)
            </button>
            <button
              type="button"
              onClick={() => { setMode('demo'); setError(null); }}
              className={`px-4 py-2 rounded text-xs font-mono font-semibold transition-all ${
                mode === 'demo'
                  ? 'bg-[#2563EB]/20 text-[#60A5FA] border border-[#2563EB]/40 shadow-sm'
                  : 'bg-[#101318] text-[#9CA3AF] hover:text-white border border-[#232730]'
              }`}
            >
              2. Instant Demo Presets (Zero-Cost Dossiers)
            </button>
          </div>

          {/* Form Content */}
          <form onSubmit={handleStartScan} className="mt-5">
            {mode === 'live' ? (
              <div>
                <label htmlFor="url-input" className="block text-xs font-mono font-medium text-[#D1D5DB] uppercase mb-2">
                  Enter Public Business Web Address:
                </label>
                <div className="flex flex-col sm:flex-row gap-3">
                  <div className="relative flex-1">
                    <Globe className="w-4 h-4 text-[#6B7280] absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      id="url-input"
                      type="text"
                      placeholder="e.g. acme-clinic.com, sunpeaksolar.com"
                      value={urlInput}
                      onChange={(e) => setUrlInput(e.target.value)}
                      disabled={isScanning}
                      className="w-full pl-10 pr-4 py-3 bg-[#0A0D12] border border-[#232730] rounded focus:outline-none focus:border-[#38BDF8] text-sm text-[#F3F4F6] font-mono placeholder:text-[#4B5563]"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={isScanning}
                    className="btn-institutional-primary text-xs px-6 py-3 font-bold flex items-center justify-center gap-2 shrink-0 disabled:opacity-50 cursor-pointer"
                  >
                    {isScanning ? (
                      <>
                        <RefreshCw className="w-4 h-4 animate-spin" />
                        <span>Analyzing Domain...</span>
                      </>
                    ) : (
                      <>
                        <Zap className="w-4 h-4 text-emerald-400" />
                        <span>Execute Live Audit</span>
                      </>
                    )}
                  </button>
                </div>
                <div className="mt-2 text-[11px] font-mono text-[#6B7280] flex items-center gap-2">
                  <span>Protected by SSRF firewall</span>
                  <span>•</span>
                  <span>8s timeout guard</span>
                  <span>•</span>
                  <span>Zero internal data modification</span>
                </div>
              </div>
            ) : (
              <div>
                <label className="block text-xs font-mono font-medium text-[#D1D5DB] uppercase mb-2">
                  Select a Verified Industry Case Dossier:
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                  {DEMO_PRESETS.map((preset) => {
                    const isSelected = selectedPresetId === preset.id;
                    return (
                      <button
                        key={preset.id}
                        type="button"
                        onClick={() => handleSelectPreset(preset.id)}
                        className={`p-3.5 rounded text-left border transition-all ${
                          isSelected
                            ? 'bg-[#101318] border-emerald-500/50 shadow-md ring-1 ring-emerald-500/30'
                            : 'bg-[#0A0D12] border-[#232730] hover:border-[#384152]'
                        }`}
                      >
                        <div className="flex items-center justify-between text-xs font-mono font-bold text-white mb-1">
                          <span className="truncate">{preset.name}</span>
                          <span className={`text-[10px] px-1.5 py-0.2 rounded border ${preset.badgeColor}`}>
                            {preset.grade}
                          </span>
                        </div>
                        <div className="text-[11px] font-mono text-[#38BDF8] mb-1.5">
                          {preset.domain}
                        </div>
                        <p className="text-[11px] text-[#9CA3AF] line-clamp-2">
                          {preset.highlight}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </form>

          {/* Animated Scanning Progress Indicator */}
          {isScanning && (
            <div className="mt-6 p-4 bg-[#0A0D12] border border-[#232730] rounded">
              <div className="flex items-center justify-between text-xs font-mono mb-2">
                <span className="text-[#38BDF8] flex items-center gap-2">
                  <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                  <span>{SCAN_STEPS[scanStepIndex]}</span>
                </span>
                <span className="text-[#6B7280]">Stage {scanStepIndex + 1} of 4</span>
              </div>
              <div className="w-full h-1.5 bg-[#1E232E] rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-emerald-500 via-blue-500 to-cyan-400 transition-all duration-500"
                  style={{ width: `${((scanStepIndex + 1) / SCAN_STEPS.length) * 100}%` }}
                />
              </div>
            </div>
          )}

          {/* Error Message */}
          {error && (
            <div className="mt-4 p-3.5 bg-rose-500/10 border border-rose-500/30 rounded flex items-center gap-2 text-xs text-rose-300 font-mono">
              <AlertTriangle className="w-4 h-4 shrink-0 text-rose-400" />
              <span>{error}</span>
            </div>
          )}
        </div>
      </div>

      {/* Generated Audit Dossier View */}
      {report && (
        <div id="audit-dossier" className="mt-10 space-y-8">
          {/* Dossier Top Bar */}
          <div className="p-6 bg-[#14171D] border border-[#232730] rounded-lg flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 shadow-xl">
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-2">
                {getGradeBadge(report.scorecard.grade)}
                <span className={`px-2 py-0.5 rounded text-[11px] font-mono font-bold uppercase ${
                  report.mode === 'live'
                    ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30'
                    : 'bg-blue-500/15 text-blue-400 border border-blue-500/30'
                }`}>
                  {report.mode === 'live' ? 'Verified Live Inspection' : 'Verified Case Dossier'}
                </span>
                <span className="text-xs font-mono text-[#6B7280]">
                  Scanned: {new Date(report.scannedAt).toLocaleTimeString()} • ID: {report.id}
                </span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-bold text-white flex items-center gap-3">
                <span>{report.businessName}</span>
                <span className="text-xs font-mono font-normal text-[#9CA3AF] px-2 py-1 rounded bg-[#101318] border border-[#232730]">
                  {report.detectedIndustry}
                </span>
              </h2>

              <div className="mt-1 flex items-center gap-2 text-xs font-mono text-[#38BDF8]">
                <Globe className="w-3.5 h-3.5" />
                <a href={report.targetUrl} target="_blank" rel="noopener noreferrer" className="hover:underline">
                  {report.targetUrl}
                </a>
              </div>
            </div>

            {/* Actions: Download PDF, Share, Retest */}
            <div className="flex flex-wrap items-center gap-2.5 w-full lg:w-auto">
              <button
                type="button"
                onClick={handlePrint}
                className="btn-institutional-secondary text-xs px-3.5 py-2 font-mono flex items-center gap-1.5"
                title="Print or Save as PDF"
              >
                <Download className="w-3.5 h-3.5 text-[#9CA3AF]" />
                <span>Export PDF</span>
              </button>

              <button
                type="button"
                onClick={handleShare}
                className="btn-institutional-secondary text-xs px-3.5 py-2 font-mono flex items-center gap-1.5"
                title="Copy share link to clipboard"
              >
                <Share2 className="w-3.5 h-3.5 text-[#9CA3AF]" />
                <span>{isCopied ? 'Link Copied!' : 'Share Dossier'}</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setConsultationTopic(`Audit Consultation: ${report.businessName} (${report.domain})`);
                  setIsConsultModalOpen(true);
                }}
                className="btn-institutional-primary text-xs px-4 py-2 font-bold flex items-center gap-1.5 shadow-md"
              >
                <span>Request Scope</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Executive Summary & Scorecard Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Left 4 cols: Operational Scorecard */}
            <div className="lg:col-span-4 bg-[#14171D] border border-[#232730] rounded-lg p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between pb-3 border-b border-[#232730]">
                  <span className="text-xs font-mono uppercase font-bold text-[#9CA3AF]">
                    Operational Scorecard
                  </span>
                  <button
                    type="button"
                    onClick={() => setShowMethodology(!showMethodology)}
                    className="text-[11px] font-mono text-[#38BDF8] hover:underline flex items-center gap-1"
                  >
                    <HelpCircle className="w-3 h-3" />
                    <span>Methodology</span>
                  </button>
                </div>

                {/* Big Overall Gauge */}
                <div className="my-6 text-center">
                  <div className="text-5xl font-black font-mono tracking-tight text-white">
                    {report.scorecard.overallScore}
                    <span className="text-lg text-[#6B7280]">/100</span>
                  </div>
                  <div className="text-xs font-mono text-[#9CA3AF] mt-1">
                    Composite Operational Index ({report.scorecard.grade})
                  </div>
                </div>

                {/* 5 Pillar Bars */}
                <div className="space-y-3.5">
                  <div>
                    <div className="flex justify-between text-xs font-mono text-[#D1D5DB] mb-1">
                      <span>Performance &amp; Speed (20%)</span>
                      <span className="font-bold">{report.scorecard.performanceScore}/100</span>
                    </div>
                    <div className="w-full h-1.5 bg-[#101318] rounded-full overflow-hidden">
                      <div className="h-full bg-blue-500 rounded-full" style={{ width: `${report.scorecard.performanceScore}%` }} />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-xs font-mono text-[#D1D5DB] mb-1">
                      <span>Conversion Architecture (25%)</span>
                      <span className="font-bold">{report.scorecard.conversionScore}/100</span>
                    </div>
                    <div className="w-full h-1.5 bg-[#101318] rounded-full overflow-hidden">
                      <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${report.scorecard.conversionScore}%` }} />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-xs font-mono text-[#D1D5DB] mb-1">
                      <span>Automation Readiness (25%)</span>
                      <span className="font-bold">{report.scorecard.automationScore}/100</span>
                    </div>
                    <div className="w-full h-1.5 bg-[#101318] rounded-full overflow-hidden">
                      <div className="h-full bg-purple-500 rounded-full" style={{ width: `${report.scorecard.automationScore}%` }} />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-xs font-mono text-[#D1D5DB] mb-1">
                      <span>SEO &amp; Findability (15%)</span>
                      <span className="font-bold">{report.scorecard.seoScore}/100</span>
                    </div>
                    <div className="w-full h-1.5 bg-[#101318] rounded-full overflow-hidden">
                      <div className="h-full bg-amber-500 rounded-full" style={{ width: `${report.scorecard.seoScore}%` }} />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-xs font-mono text-[#D1D5DB] mb-1">
                      <span>Security Posture (15%)</span>
                      <span className="font-bold">{report.scorecard.securityScore}/100</span>
                    </div>
                    <div className="w-full h-1.5 bg-[#101318] rounded-full overflow-hidden">
                      <div className="h-full bg-cyan-400 rounded-full" style={{ width: `${report.scorecard.securityScore}%` }} />
                    </div>
                  </div>
                </div>
              </div>

              {/* Crawl Diagnostics */}
              <div className="mt-6 pt-4 border-t border-[#1E232E] text-[11px] font-mono text-[#6B7280] space-y-1">
                <div>Latency: {report.metrics.crawlLatencyMs}ms</div>
                <div>DOM Elements: {report.metrics.domElementsScanned}</div>
                <div>Provider: {report.aiProviderUsed}</div>
                <div>Integrity: {report.auditHash}</div>
              </div>
            </div>

            {/* Right 8 cols: Executive Summary & Detected Tech Stack */}
            <div className="lg:col-span-8 space-y-6">
              {/* Executive Summary Card */}
              <div className="p-6 bg-[#14171D] border border-[#232730] rounded-lg">
                <div className="flex items-center gap-2 text-xs font-mono uppercase font-bold text-emerald-400 mb-2">
                  <FileCheck className="w-4 h-4" />
                  <span>Executive Diagnostic Summary</span>
                </div>
                <p className="text-sm text-[#D1D5DB] leading-relaxed">
                  {report.executiveSummary}
                </p>

                {/* Detected Tech Stack Tags */}
                <div className="mt-5 pt-4 border-t border-[#1E232E]">
                  <span className="text-xs font-mono text-[#6B7280] block mb-2 uppercase">
                    Detected Production Stack:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {report.detectedTechStack.map((tech, i) => (
                      <span key={i} className="px-2 py-0.5 rounded bg-[#101318] border border-[#232730] text-[11px] font-mono text-[#D1D5DB]">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Evidence-Based Methodology Explainer Drawer */}
              {showMethodology && (
                <div className="p-5 bg-[#101318] border border-cyan-500/30 rounded-lg text-xs font-mono text-[#9CA3AF] space-y-2">
                  <div className="font-bold text-white uppercase text-[11px]">
                    Transparent Scoring Methodology &amp; Strict Evidence Rules:
                  </div>
                  <p>
                    1. <strong className="text-white">Verified Findings:</strong> Derived strictly from directly observable HTTP response headers, DOM elements, and network timing. We never invent backend metrics.
                  </p>
                  <p>
                    2. <strong className="text-white">AI Hypotheses:</strong> Clearly labeled estimations (e.g. after-hours voicemail loss rate) derived from standardized published industry benchmarks (e.g. Harvard Business Review speed-to-lead studies).
                  </p>
                </div>
              )}

              {/* Navigation Tabs for Findings */}
              <div className="flex items-center gap-2 border-b border-[#232730] pb-2 text-xs font-mono">
                <button
                  type="button"
                  onClick={() => setActiveTab('all')}
                  className={`px-3 py-1.5 rounded transition-colors ${
                    activeTab === 'all'
                      ? 'bg-[#1E232E] text-white font-bold'
                      : 'text-[#9CA3AF] hover:text-white'
                  }`}
                >
                  All Insights ({report.verifiedFindings.length + report.hypotheses.length})
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('verified')}
                  className={`px-3 py-1.5 rounded transition-colors flex items-center gap-1.5 ${
                    activeTab === 'verified'
                      ? 'bg-emerald-500/20 text-emerald-300 font-bold'
                      : 'text-[#9CA3AF] hover:text-white'
                  }`}
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  <span>Verified DOM Evidence ({report.verifiedFindings.length})</span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('hypotheses')}
                  className={`px-3 py-1.5 rounded transition-colors flex items-center gap-1.5 ${
                    activeTab === 'hypotheses'
                      ? 'bg-amber-500/20 text-amber-300 font-bold'
                      : 'text-[#9CA3AF] hover:text-white'
                  }`}
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                  <span>AI Hypotheses ({report.hypotheses.length})</span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('recommendations')}
                  className={`px-3 py-1.5 rounded transition-colors flex items-center gap-1.5 ${
                    activeTab === 'recommendations'
                      ? 'bg-blue-500/20 text-blue-300 font-bold'
                      : 'text-[#9CA3AF] hover:text-white'
                  }`}
                >
                  <Zap className="w-3 h-3 text-[#38BDF8]" />
                  <span>Recommendations ({report.recommendations.length})</span>
                </button>
              </div>

              {/* Findings List */}
              <div className="space-y-3">
                {/* Verified Findings */}
                {(activeTab === 'all' || activeTab === 'verified') &&
                  report.verifiedFindings.map((finding) => (
                    <div
                      key={finding.id}
                      className="p-4 bg-[#14171D] border border-[#232730] rounded flex items-start gap-3.5 hover:border-[#384152] transition-colors"
                    >
                      {getStatusIcon(finding.status)}
                      <div className="flex-1">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <h4 className="text-sm font-bold text-[#F3F4F6]">
                            {finding.title}
                          </h4>
                          <span className="px-2 py-0.5 rounded text-[10px] font-mono uppercase bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                            Verified DOM Observation
                          </span>
                        </div>
                        <p className="text-xs text-[#9CA3AF] mt-1 leading-relaxed">
                          {finding.description}
                        </p>
                        <div className="mt-2 text-[11px] font-mono text-[#6B7280]">
                          <strong className="text-[#9CA3AF]">Evidence:</strong> {finding.evidence}
                        </div>
                      </div>
                    </div>
                  ))}

                {/* Hypotheses */}
                {(activeTab === 'all' || activeTab === 'hypotheses') &&
                  report.hypotheses.map((hypo) => (
                    <div
                      key={hypo.id}
                      className="p-4 bg-[#14171D] border border-amber-500/25 rounded flex items-start gap-3.5 hover:border-amber-500/40 transition-colors"
                    >
                      <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                      <div className="flex-1">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <h4 className="text-sm font-bold text-white">
                            {hypo.title}
                          </h4>
                          <span className="px-2 py-0.5 rounded text-[10px] font-mono uppercase bg-amber-500/15 text-amber-400 border border-amber-500/30">
                            AI Hypothesis (Unverified Assumption)
                          </span>
                        </div>
                        <p className="text-xs text-[#D1D5DB] mt-1 leading-relaxed">
                          {hypo.description}
                        </p>
                        <div className="mt-2 text-[11px] font-mono text-[#9CA3AF]">
                          <strong className="text-[#F59E0B]">Basis:</strong> {hypo.evidence}
                        </div>
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          </div>

          {/* Actionable Recommendations & Implementation Roadmap */}
          <div className="mt-12 pt-8 border-t border-[#232730]">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
              <div>
                <span className="text-xs font-mono uppercase font-bold text-[#38BDF8] tracking-wider block mb-1">
                  Engineered Recommendations
                </span>
                <h3 className="text-2xl font-bold text-white">
                  Actionable Operational Implementation Roadmap
                </h3>
                <p className="text-xs text-[#9CA3AF] mt-1">
                  Every recommendation is grounded in verified audit evidence and mapped directly to Apex &amp; Core engineering services.
                </p>
              </div>

              <div className="text-xs font-mono text-[#6B7280]">
                {report.recommendations.length} Prioritized Deployments
              </div>
            </div>

            <div className="space-y-4">
              {report.recommendations.map((rec) => {
                let badgeClass = 'bg-rose-500/15 text-rose-400 border-rose-500/30';
                if (rec.priority === 'high') badgeClass = 'bg-amber-500/15 text-amber-400 border-amber-500/30';
                if (rec.priority === 'medium') badgeClass = 'bg-blue-500/15 text-blue-400 border-blue-500/30';

                return (
                  <div
                    key={rec.id}
                    className="p-6 bg-[#14171D] border border-[#232730] hover:border-[#384152] rounded-lg transition-all group"
                  >
                    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-[#232730]">
                      <div>
                        <div className="flex items-center gap-2 mb-1.5">
                          <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase border ${badgeClass}`}>
                            {rec.priority} Priority
                          </span>
                          <span className="text-xs font-mono text-[#6B7280]">
                            Roadmap: ~{rec.implementationRoadmapDays} Days Deployment
                          </span>
                        </div>
                        <h4 className="text-lg font-bold text-white group-hover:text-[#38BDF8] transition-colors">
                          {rec.title}
                        </h4>
                      </div>

                      {/* Estimated Impact Pills */}
                      <div className="flex items-center gap-3 shrink-0">
                        <div className="px-3 py-1.5 rounded bg-[#101318] border border-[#232730] text-center">
                          <div className="text-xs text-[#9CA3AF] font-mono">Hours Saved</div>
                          <div className="text-sm font-bold text-emerald-400 font-mono">
                            ~{rec.estimatedHoursSavedPerMonth}h/mo
                          </div>
                        </div>
                        <div className="px-3 py-1.5 rounded bg-[#101318] border border-[#232730] text-center">
                          <div className="text-xs text-[#9CA3AF] font-mono">Revenue Lift</div>
                          <div className="text-sm font-bold text-[#38BDF8] font-mono">
                            +{rec.estimatedRevenueLiftPercent}%
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="mt-4 text-xs text-[#D1D5DB] leading-relaxed">
                      {rec.description}
                    </div>

                    {/* Technical Stack & Assumptions */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4 pt-4 border-t border-[#1E232E]">
                      <div>
                        <span className="text-[11px] font-mono uppercase text-[#6B7280] block mb-1.5">
                          Suggested Technical Stack:
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {rec.technicalStack.map((tech, idx) => (
                            <span key={idx} className="px-2 py-0.5 rounded bg-[#101318] border border-[#232730] text-[11px] font-mono text-[#D1D5DB]">
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div>
                        <span className="text-[11px] font-mono uppercase text-[#6B7280] block mb-1.5">
                          Calculated Assumption Baseline:
                        </span>
                        <p className="text-[11px] font-mono text-[#9CA3AF]">
                          {rec.assumptions}
                        </p>
                      </div>
                    </div>

                    {/* Action Handoff */}
                    <div className="mt-5 pt-4 border-t border-[#1E232E] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                      <div className="text-xs font-mono text-[#9CA3AF]">
                        Matching Apex Service: <span className="text-white font-semibold">{rec.apexServiceName}</span>
                      </div>

                      <div className="flex items-center gap-2">
                        <Link
                          href={`/services/${rec.apexServiceSlug}`}
                          className="btn-institutional-secondary text-xs px-3.5 py-1.5 font-mono"
                        >
                          View Service Spec →
                        </Link>
                        <button
                          type="button"
                          onClick={() => {
                            setConsultationTopic(`Implement: ${rec.title} for ${report.domain}`);
                            setIsConsultModalOpen(true);
                          }}
                          className="btn-institutional-primary text-xs px-3.5 py-1.5 font-bold flex items-center gap-1"
                        >
                          <span>Request Engineering Scope</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Consultation Lead Box */}
          <div className="mt-12 p-8 bg-gradient-to-r from-[#14171D] via-[#101318] to-[#14171D] border border-cyan-500/30 rounded-lg flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="max-w-2xl">
              <span className="text-xs font-mono uppercase font-bold text-cyan-400 mb-1 block">
                Direct Engineering Handoff
              </span>
              <h3 className="text-2xl font-bold text-white">
                Turn this diagnostic into deployed software.
              </h3>
              <p className="text-xs sm:text-sm text-[#9CA3AF] mt-2 leading-relaxed">
                Apex &amp; Core engineers build and deliver the exact integrations recommended in this
                audit. Schedule a technical scope call to review root architecture and sprint timelines.
              </p>
            </div>

            <button
              type="button"
              onClick={() => {
                setConsultationTopic(`Audit Consultation: ${report.businessName} (${report.domain})`);
                setIsConsultModalOpen(true);
              }}
              className="btn-institutional-primary text-xs px-5 py-3 font-bold shrink-0 flex items-center gap-2 shadow-lg"
            >
              <span>Schedule Architecture Review</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Consultation Scheduling Modal */}
      <OperationalAuditModal
        isOpen={isConsultModalOpen}
        onClose={() => setIsConsultModalOpen(false)}
        defaultTopic={consultationTopic}
      />
    </div>
  );
}

export default function AuditScannerPage() {
  return (
    <div className="min-h-screen bg-[#0D0F12] text-[#F3F4F6] flex flex-col font-sans selection:bg-[#2563EB] selection:text-white">
      <Navbar onOpenConsultationModal={() => {}} />
      <main className="flex-1 pt-28 sm:pt-32 pb-16 md:pb-24">
        <Suspense fallback={<div className="text-center py-20 text-xs font-mono text-[#9CA3AF]">Loading Audit Scanner...</div>}>
          <AuditScannerContent />
        </Suspense>
      </main>
      <Footer onOpenConsultationModal={() => {}} />
    </div>
  );
}

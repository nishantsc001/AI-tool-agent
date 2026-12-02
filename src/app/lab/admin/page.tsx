'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Navbar from '@/components/apex/Navbar';
import Footer from '@/components/apex/Footer';
import {
  ShieldCheck,
  Lock,
  Key,
  Database,
  Activity,
  Zap,
  Clock,
  AlertTriangle,
  RefreshCw,
  ExternalLink,
  Users,
  Cpu,
  Layers,
  CheckCircle2,
  Sliders,
  DollarSign,
  FileText
} from 'lucide-react';

interface AdminMetrics {
  totalAudits: number;
  liveAudits: number;
  demoAudits: number;
  failedScans: number;
  consultationInquiries: number;
  estimatedTokensConsumed: number;
  estimatedCostUsd: number;
  activeRateLimitRules: {
    ipLimit: string;
    domainCooldown: string;
  };
}

interface AdminReportSummary {
  id: string;
  targetUrl: string;
  domain: string;
  scannedAt: string;
  mode: 'live' | 'demo';
  businessName: string;
  industry: string;
  overallScore: number;
  grade: string;
  recommendationsCount: number;
  aiProvider: string;
}

interface AdminConsultation {
  auditId: string;
  domain: string;
  name: string;
  email: string;
  phone?: string;
  company?: string;
  primaryRecommendationId?: string;
  message?: string;
}

interface UnifiedLeadItem {
  id: string;
  name: string;
  email: string;
  company: string;
  phone?: string;
  source: string;
  notes: string;
  createdAt: string;
}

interface PersistenceInfo {
  persistent: boolean;
  provider: 'supabase' | 'google-sheets' | 'memory-only';
  emailAlerts: boolean;
}

export default function LabAdminPage() {
  const [adminKey, setAdminKey] = useState('');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  // Admin Data
  const [metrics, setMetrics] = useState<AdminMetrics | null>(null);
  const [reports, setReports] = useState<AdminReportSummary[]>([]);
  const [consultations, setConsultations] = useState<AdminConsultation[]>([]);
  const [leads, setLeads] = useState<UnifiedLeadItem[]>([]);
  const [persistence, setPersistence] = useState<PersistenceInfo | null>(null);
  const [activeTab, setActiveTab] = useState<'reports' | 'leads' | 'config' | 'security'>('leads');

  // Check saved session on load
  useEffect(() => {
    const saved = sessionStorage.getItem('apex_admin_token');
    if (saved) {
      setAdminKey(saved);
      fetchAdminData(saved);
    }
  }, []);

  const fetchAdminData = async (key: string) => {
    setIsLoading(true);
    setAuthError(null);

    try {
      const res = await fetch(`/api/lab/admin?key=${encodeURIComponent(key)}`);
      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.message || 'Invalid administrator key');
      }

      setMetrics(data.metrics);
      setReports(data.reports || []);
      setConsultations(data.consultations || []);
      setLeads(data.leads || []);
      setPersistence(data.persistence || null);
      setIsAuthenticated(true);
      sessionStorage.setItem('apex_admin_token', key);
    } catch (err: any) {
      setIsAuthenticated(false);
      setAuthError(err?.message || 'Authentication failed. Please verify credentials.');
      sessionStorage.removeItem('apex_admin_token');
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!adminKey.trim()) return;
    fetchAdminData(adminKey.trim());
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setAdminKey('');
    sessionStorage.removeItem('apex_admin_token');
  };

  return (
    <div className="min-h-screen bg-[#0D0F12] text-[#F3F4F6] flex flex-col font-sans selection:bg-[#2563EB] selection:text-white">
      <Navbar onOpenConsultationModal={() => {}} />

      <main className="flex-1 pt-28 sm:pt-32 pb-16 md:pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#232730] mb-8">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded bg-[#14171D] border border-[#232730] text-xs font-mono text-[#38BDF8]">
                  <Lock className="w-3 h-3 text-[#38BDF8]" />
                  <span>PROTECTED OPERATIONS DASHBOARD</span>
                </span>
                <span className="text-xs font-mono text-[#6B7280]">v2.4 Telemetry</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-bold text-white">
                AI Solutions Lab — Operations &amp; Audit Admin
              </h1>
            </div>

            {isAuthenticated && (
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => fetchAdminData(adminKey)}
                  className="btn-institutional-secondary text-xs px-3 py-1.5 font-mono flex items-center gap-1.5"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin' : ''}`} />
                  <span>Refresh Telemetry</span>
                </button>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="px-3 py-1.5 rounded bg-rose-500/10 hover:bg-rose-500/20 text-rose-300 border border-rose-500/30 text-xs font-mono transition-colors"
                >
                  Sign Out
                </button>
              </div>
            )}
          </div>

          {!isAuthenticated ? (
            /* Login Gate */
            <div className="max-w-md mx-auto p-8 bg-[#14171D] border border-[#232730] rounded-lg shadow-2xl my-12">
              <div className="text-center mb-6">
                <div className="w-12 h-12 rounded-full bg-[#101318] border border-[#232730] flex items-center justify-center mx-auto mb-3">
                  <Key className="w-5 h-5 text-emerald-400" />
                </div>
                <h2 className="text-lg font-bold text-white">Administrator Access Required</h2>
                <p className="text-xs text-[#9CA3AF] mt-1">
                  Enter your assigned APEX_ADMIN_KEY to manage audit jobs, telemetry logs, and customer leads.
                </p>
              </div>

              <form onSubmit={handleLogin} className="space-y-4">
                <div>
                  <label htmlFor="admin-key" className="block text-xs font-mono uppercase text-[#D1D5DB] mb-1.5">
                    Security Key:
                  </label>
                  <input
                    id="admin-key"
                    type="password"
                    placeholder="Enter APEX_ADMIN_KEY..."
                    value={adminKey}
                    onChange={(e) => setAdminKey(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-[#0A0D12] border border-[#232730] rounded focus:outline-none focus:border-[#38BDF8] text-sm text-white font-mono"
                  />
                  <div className="text-[10px] font-mono text-[#6B7280] mt-1.5">
                    Default demo key: <code className="text-emerald-400">apex-lab-secret-2026</code>
                  </div>
                </div>

                {authError && (
                  <div className="p-3 bg-rose-500/10 border border-rose-500/30 rounded text-xs text-rose-300 font-mono">
                    {authError}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full btn-institutional-primary text-xs py-2.5 font-bold flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                >
                  {isLoading ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin" />
                      <span>Verifying Token...</span>
                    </>
                  ) : (
                    <>
                      <ShieldCheck className="w-4 h-4" />
                      <span>Authenticate Access</span>
                    </>
                  )}
                </button>
              </form>
            </div>
          ) : (
            /* Authenticated Operations Console */
            <div className="space-y-8">
              {/* High-Level KPI Strip */}
              {metrics && (
                <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
                  <div className="p-4 bg-[#14171D] border border-[#232730] rounded">
                    <div className="text-xs font-mono text-[#9CA3AF]">Total Audits</div>
                    <div className="text-2xl font-bold font-mono text-white mt-1">
                      {metrics.totalAudits}
                    </div>
                    <div className="text-[10px] font-mono text-[#6B7280] mt-1">
                      {metrics.liveAudits} Live • {metrics.demoAudits} Presets
                    </div>
                  </div>

                  <div className="p-4 bg-[#14171D] border border-[#232730] rounded">
                    <div className="text-xs font-mono text-[#9CA3AF]">Failed Jobs</div>
                    <div className="text-2xl font-bold font-mono text-rose-400 mt-1">
                      {metrics.failedScans}
                    </div>
                    <div className="text-[10px] font-mono text-[#6B7280] mt-1">
                      Timeouts / Unreachable
                    </div>
                  </div>

                  <div className="p-4 bg-[#14171D] border border-[#232730] rounded">
                    <div className="text-xs font-mono text-[#9CA3AF]">Consultation Leads</div>
                    <div className="text-2xl font-bold font-mono text-emerald-400 mt-1">
                      {metrics.consultationInquiries}
                    </div>
                    <div className="text-[10px] font-mono text-[#6B7280] mt-1">
                      Enqueued Inquiries
                    </div>
                  </div>

                  <div className="p-4 bg-[#14171D] border border-[#232730] rounded">
                    <div className="text-xs font-mono text-[#9CA3AF]">Tokens Consumed</div>
                    <div className="text-2xl font-bold font-mono text-[#38BDF8] mt-1">
                      {(metrics.estimatedTokensConsumed / 1000).toFixed(1)}k
                    </div>
                    <div className="text-[10px] font-mono text-[#6B7280] mt-1">
                      Est. Cost: ${metrics.estimatedCostUsd}
                    </div>
                  </div>

                  <div className="p-4 bg-[#14171D] border border-[#232730] rounded">
                    <div className="text-xs font-mono text-[#9CA3AF]">Rate Limits</div>
                    <div className="text-xs font-bold font-mono text-[#D1D5DB] mt-2">
                      IP: {metrics.activeRateLimitRules.ipLimit}
                    </div>
                    <div className="text-[10px] font-mono text-[#6B7280] mt-0.5">
                      Cooldown: {metrics.activeRateLimitRules.domainCooldown}
                    </div>
                  </div>
                </div>
              )}

              {/* Navigation Tabs */}
              <div className="flex items-center gap-2 border-b border-[#232730] pb-3 text-xs font-mono">
                <button
                  type="button"
                  onClick={() => setActiveTab('reports')}
                  className={`px-3 py-1.5 rounded transition-colors ${
                    activeTab === 'reports'
                      ? 'bg-emerald-500/20 text-emerald-300 font-bold'
                      : 'text-[#9CA3AF] hover:text-white'
                  }`}
                >
                  Audit Reports Ledger ({reports.length})
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('leads')}
                  className={`px-3 py-1.5 rounded transition-colors ${
                    activeTab === 'leads'
                      ? 'bg-blue-500/20 text-blue-300 font-bold'
                      : 'text-[#9CA3AF] hover:text-white'
                  }`}
                >
                  All Website Leads ({leads.length || consultations.length})
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('config')}
                  className={`px-3 py-1.5 rounded transition-colors ${
                    activeTab === 'config'
                      ? 'bg-purple-500/20 text-purple-300 font-bold'
                      : 'text-[#9CA3AF] hover:text-white'
                  }`}
                >
                  AI Provider &amp; Model Config
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('security')}
                  className={`px-3 py-1.5 rounded transition-colors ${
                    activeTab === 'security'
                      ? 'bg-cyan-500/20 text-cyan-300 font-bold'
                      : 'text-[#9CA3AF] hover:text-white'
                  }`}
                >
                  SSRF &amp; Security Firewall
                </button>
              </div>

              {/* Tab 1: Audit Reports */}
              {activeTab === 'reports' && (
                <div className="bg-[#14171D] border border-[#232730] rounded-lg overflow-hidden">
                  <div className="p-4 border-b border-[#232730] flex items-center justify-between">
                    <span className="text-xs font-mono uppercase font-bold text-white">
                      Generated Audit Records
                    </span>
                    <span className="text-xs font-mono text-[#6B7280]">
                      Showing {reports.length} records
                    </span>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs font-mono">
                      <thead className="bg-[#101318] text-[#9CA3AF] uppercase text-[10px] border-b border-[#232730]">
                        <tr>
                          <th className="p-3">Domain</th>
                          <th className="p-3">Industry</th>
                          <th className="p-3">Score &amp; Grade</th>
                          <th className="p-3">Mode</th>
                          <th className="p-3">AI Provider</th>
                          <th className="p-3">Timestamp</th>
                          <th className="p-3 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#1E232E]">
                        {reports.map((r) => (
                          <tr key={r.id} className="hover:bg-[#1A1F29] transition-colors">
                            <td className="p-3 font-semibold text-white">
                              <div>{r.domain}</div>
                              <div className="text-[10px] text-[#6B7280]">{r.id}</div>
                            </td>
                            <td className="p-3 text-[#9CA3AF]">{r.industry}</td>
                            <td className="p-3">
                              <span className="font-bold text-white">{r.overallScore}/100</span>
                              <span className="ml-1 text-[10px] text-emerald-400">({r.grade})</span>
                            </td>
                            <td className="p-3">
                              <span className={`px-1.5 py-0.5 rounded text-[9px] uppercase font-bold ${
                                r.mode === 'live'
                                  ? 'bg-emerald-500/20 text-emerald-300'
                                  : 'bg-blue-500/20 text-blue-300'
                              }`}>
                                {r.mode}
                              </span>
                            </td>
                            <td className="p-3 text-[#6B7280] truncate max-w-[140px]">{r.aiProvider}</td>
                            <td className="p-3 text-[#6B7280]">{new Date(r.scannedAt).toLocaleTimeString()}</td>
                            <td className="p-3 text-right">
                              <Link
                                href={`/lab/audit/report/${r.id}`}
                                className="text-[#38BDF8] hover:underline inline-flex items-center gap-1"
                              >
                                <span>Inspect</span>
                                <ExternalLink className="w-3 h-3" />
                              </Link>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* Tab 2: Leads & Consultations */}
              {activeTab === 'leads' && (
                <div className="bg-[#14171D] border border-[#232730] rounded-lg overflow-hidden">
                  <div className="p-4 border-b border-[#232730] flex flex-wrap items-center justify-between gap-3">
                    <span className="text-xs font-mono uppercase font-bold text-white">
                      All Website Submissions &amp; Demo Unlocks
                    </span>
                    <span
                      className={`px-2.5 py-1 rounded text-[11px] font-mono border ${
                        persistence?.persistent
                          ? 'bg-emerald-500/15 border-emerald-500/35 text-emerald-300'
                          : 'bg-amber-500/15 border-amber-500/35 text-amber-300'
                      }`}
                    >
                      {persistence?.provider === 'supabase'
                        ? 'Storage: Supabase PostgreSQL (Permanent)'
                        : persistence?.provider === 'google-sheets'
                        ? 'Storage: Google Sheets + Gmail (Permanent)'
                        : 'Storage: Temporary Memory (Add LEADS_SCRIPT_URL or SUPABASE_URL in Vercel)'}
                    </span>
                  </div>

                  {leads.length === 0 && consultations.length === 0 ? (
                    <div className="p-12 text-center text-xs font-mono text-[#6B7280]">
                      No submissions captured yet. Demo phone unlocks, chat inquiries, consultation modals, and contact form leads will appear here.
                    </div>
                  ) : (
                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-xs font-mono">
                        <thead className="bg-[#101318] text-[#9CA3AF] uppercase text-[10px] border-b border-[#232730]">
                          <tr>
                            <th className="p-3">Lead Contact</th>
                            <th className="p-3">Company</th>
                            <th className="p-3">Source Form</th>
                            <th className="p-3">Details / Notes</th>
                            <th className="p-3 text-right">Time</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[#1E232E]">
                          {leads.map((lead) => (
                            <tr key={lead.id} className="hover:bg-[#1A1F29] transition-colors">
                              <td className="p-3 font-semibold text-white">
                                <div>{lead.name}</div>
                                <div className="text-[11px] text-[#38BDF8]">{lead.email}</div>
                                {lead.phone && <div className="text-[10px] text-[#6B7280]">{lead.phone}</div>}
                              </td>
                              <td className="p-3 text-[#D1D5DB]">{lead.company || 'Direct Inquiry'}</td>
                              <td className="p-3">
                                <span className="px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-300 text-[10px] font-semibold">
                                  {lead.source}
                                </span>
                              </td>
                              <td className="p-3 text-[#9CA3AF] max-w-xs truncate" title={lead.notes}>
                                {lead.notes}
                              </td>
                              <td className="p-3 text-right text-[#6B7280] whitespace-nowrap">
                                {new Date(lead.createdAt).toLocaleString()}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              )}

              {/* Tab 3: AI Configuration */}
              {activeTab === 'config' && (
                <div className="p-6 bg-[#14171D] border border-[#232730] rounded-lg space-y-6">
                  <div>
                    <h3 className="text-sm font-bold text-white font-mono uppercase mb-1">
                      Provider-Independent AI Orchestration
                    </h3>
                    <p className="text-xs text-[#9CA3AF]">
                      Configure model endpoints, temperature thresholds, and fallback rules across providers.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="p-4 bg-[#101318] border border-emerald-500/30 rounded">
                      <div className="flex items-center justify-between text-xs font-mono text-emerald-400 font-bold mb-2">
                        <span>Google Gemini API</span>
                        <span className="px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 text-[10px]">ACTIVE / READY</span>
                      </div>
                      <p className="text-xs text-[#9CA3AF] leading-relaxed">
                        Utilizes <code>gemini-1.5-flash</code> with structured JSON output and low-latency synthesis.
                      </p>
                    </div>

                    <div className="p-4 bg-[#101318] border border-[#232730] rounded">
                      <div className="flex items-center justify-between text-xs font-mono text-white font-bold mb-2">
                        <span>OpenAI API</span>
                        <span className="px-1.5 py-0.5 rounded bg-[#1E232E] text-[#9CA3AF] text-[10px]">STANDBY</span>
                      </div>
                      <p className="text-xs text-[#9CA3AF] leading-relaxed">
                        Configured for <code>gpt-4o-mini</code> with strict response format schema enforcement.
                      </p>
                    </div>

                    <div className="p-4 bg-[#101318] border border-blue-500/30 rounded">
                      <div className="flex items-center justify-between text-xs font-mono text-blue-400 font-bold mb-2">
                        <span>Apex Rule Engine</span>
                        <span className="px-1.5 py-0.5 rounded bg-blue-500/20 text-blue-300 text-[10px]">ZERO-COST FALLBACK</span>
                      </div>
                      <p className="text-xs text-[#9CA3AF] leading-relaxed">
                        Guarantees 100% uptime and offline demo operation using deterministic heuristic analysis.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* Tab 4: Security Posture */}
              {activeTab === 'security' && (
                <div className="p-6 bg-[#14171D] border border-[#232730] rounded-lg space-y-4">
                  <div className="flex items-center gap-2 text-xs font-mono uppercase font-bold text-emerald-400">
                    <ShieldCheck className="w-4 h-4" />
                    <span>SSRF &amp; Infrastructure Security Enforcement</span>
                  </div>

                  <div className="space-y-2 text-xs font-mono text-[#D1D5DB]">
                    <div className="p-3 bg-[#101318] border border-[#232730] rounded flex items-center justify-between">
                      <span>RFC 1918 Private IP Filter (10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16)</span>
                      <span className="text-emerald-400 font-bold">ENFORCED</span>
                    </div>
                    <div className="p-3 bg-[#101318] border border-[#232730] rounded flex items-center justify-between">
                      <span>Loopback &amp; Localhost Block (127.0.0.0/8, ::1, 0.0.0.0)</span>
                      <span className="text-emerald-400 font-bold">ENFORCED</span>
                    </div>
                    <div className="p-3 bg-[#101318] border border-[#232730] rounded flex items-center justify-between">
                      <span>Cloud Metadata Isolation (169.254.169.254 / metadata.google.internal)</span>
                      <span className="text-emerald-400 font-bold">BLOCKED</span>
                    </div>
                    <div className="p-3 bg-[#101318] border border-[#232730] rounded flex items-center justify-between">
                      <span>Maximum Crawl Timeout Ceiling</span>
                      <span className="text-white font-bold">8.0 Seconds</span>
                    </div>
                    <div className="p-3 bg-[#101318] border border-[#232730] rounded flex items-center justify-between">
                      <span>Maximum HTML Payload Size Ingest</span>
                      <span className="text-white font-bold">2.5 Megabytes</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </main>

      <Footer onOpenConsultationModal={() => {}} />
    </div>
  );
}
